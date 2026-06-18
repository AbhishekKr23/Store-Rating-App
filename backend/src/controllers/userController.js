const prisma = require("../prisma/client");

const getStores = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { name, address, sortBy, order, page = 1, limit = 10 } = req.query;

    const where = {
      AND: [
        name ? { name: { contains: name } } : {},
        address ? { address: { contains: address } } : {},
      ],
    };

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const stores = await prisma.store.findMany({
      where,
      include: { ratings: true },
      skip,
      take,
    });

    let result = stores.map((store) => {
      const avgRating =
        store.ratings.length > 0
          ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
          : 0;

      const myRating = store.ratings.find((r) => r.userId === userId);

      return {
        storeId: store.id,
        storeName: store.name,
        address: store.address,
        overallRating: Number(avgRating.toFixed(1)),
        myRating: myRating ? myRating.rating : null,
      };
    });

    if (sortBy === "overallRating" || sortBy === "rating") {
      result = result.sort((a, b) => (order === "desc" ? b.overallRating - a.overallRating : a.overallRating - b.overallRating));
    } else if (sortBy) {
      result = result.sort((a, b) => {
        const fieldA = (a[sortBy] || "").toString().toLowerCase();
        const fieldB = (b[sortBy] || "").toString().toLowerCase();
        if (fieldA < fieldB) return order === "desc" ? 1 : -1;
        if (fieldA > fieldB) return order === "desc" ? -1 : 1;
        return 0;
      });
    }

    res.json({ page: Number(page), limit: Number(limit), data: result });
  } catch (error) {
    next(error);
  }
};

const submitRating = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const existing = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
    });

    if (existing) {
      return res.status(400).json({ message: "Rating already submitted" });
    }

    const newRating = await prisma.rating.create({
      data: {
        userId,
        storeId,
        rating,
      },
    });

    res.status(201).json(newRating);
  } catch (error) {
    next(error);
  }
};

const updateRating = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const existing = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
    });

    if (!existing) {
      return res.status(404).json({ message: "Rating not found" });
    }

    const updated = await prisma.rating.update({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
      data: {
        rating,
      },
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStores,
  submitRating,
    updateRating
};
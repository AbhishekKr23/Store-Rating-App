const prisma = require("../prisma/client");

const dashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id;

    const store = await prisma.store.findFirst({
      where: {
        ownerId,
      },
      include: {
        ratings: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    const averageRating =
      store.ratings.length > 0
        ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
        : 0;

    const users = store.ratings.map((r) => ({
      id: r.user.id,
      name: r.user.name,
      email: r.user.email,
      rating: r.rating,
    }));

    res.json({
      storeName: store.name,
      averageRating: Number(averageRating.toFixed(1)),
      users,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  dashboard
};
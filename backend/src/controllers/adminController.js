const prisma = require("../prisma/client");
const bcrypt = require("bcrypt");
const { validateUser } = require("../utils/validation");

const dashboard = async (req, res, next) => {
  try {
    const totalUsers = await prisma.user.count();

    const totalStores = await prisma.store.count();

    const totalRatings = await prisma.rating.count();

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const {
      name,
      email,
      address,
      password,
      role,
    } = req.body;

    // Validation
    const error = validateUser({
      name,
      email,
      address,
      password,
    });

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const allowedRoles = ["ADMIN", "USER", "OWNER"];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Role must be ADMIN, USER, or OWNER",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        address,
        password: hashedPassword,
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
      },
    });

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

const createStore = async (req, res, next) => {
  try {
    const { name, email, address, ownerId } = req.body;

    const owner = await prisma.user.findUnique({
      where: {
        id: ownerId,
      },
    });

    if (!owner) {
      return res.status(404).json({
        message: "Owner not found",
      });
    }

    if (owner.role !== "OWNER") {
      return res.status(400).json({
        message: "Selected user is not a Store Owner",
      });
    }

    const store = await prisma.store.create({
      data: {
        name,
        email,
        address,
        ownerId,
      },
    });

    res.status(201).json(store);
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const { name, email, address, role, roles, sortBy, order } = req.query;

    const roleFilter = role
      ? role
      : roles
        ? { in: roles.split(",") }
        : { in: ["USER", "ADMIN"] };

    const users = await prisma.user.findMany({
      where: {
        name: name ? { contains: name } : undefined,
        email: email ? { contains: email } : undefined,
        address: address ? { contains: address } : undefined,
        role: roleFilter,
      },

      orderBy: sortBy
        ? {
            [sortBy]: order === "desc" ? "desc" : "asc",
          }
        : undefined,

      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
      },
    });

    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getStores = async (req, res, next) => {
  try {
    const { name, email, address, sortBy, order, page = 1, limit = 10 } = req.query;

    const where = {
      AND: [
        name ? { name: { contains: name } } : {},
        email ? { email: { contains: email } } : {},
        address ? { address: { contains: address } } : {},
      ],
    };

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    // Fetch stores with ratings
    const stores = await prisma.store.findMany({
      where,
      include: {
        ratings: true,
      },
      skip,
      take,
    });

    let result = stores.map((store) => {
      const avgRating =
        store.ratings.length > 0
          ?
            store.ratings.reduce((sum, r) => sum + r.rating, 0) /
            store.ratings.length
          : 0;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        rating: Number(avgRating.toFixed(1)),
      };
    });

    // Sorting by rating handled in JS if requested
    if (sortBy === "rating") {
      result = result.sort((a, b) => {
        return order === "desc" ? b.rating - a.rating : a.rating - b.rating;
      });
    } else if (sortBy) {
      result = result.sort((a, b) => {
        const fieldA = (a[sortBy] || "").toString().toLowerCase();
        const fieldB = (b[sortBy] || "").toString().toLowerCase();
        if (fieldA < fieldB) return order === "desc" ? 1 : -1;
        if (fieldA > fieldB) return order === "desc" ? -1 : 1;
        return 0;
      });
    }

    res.json({
      page: Number(page),
      limit: Number(limit),
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // If owner, include store rating information
    if (user.role === "OWNER") {
      const store = await prisma.store.findFirst({
        where: { ownerId: user.id },
        include: { ratings: true },
      });

      if (store) {
        const avgRating =
          store.ratings.length > 0
            ?
              store.ratings.reduce((s, r) => s + r.rating, 0) /
              store.ratings.length
            : 0;

        user.rating = Number(avgRating.toFixed(1));
        user.store = {
          id: store.id,
          name: store.name,
          address: store.address,
          averageRating: Number(avgRating.toFixed(1)),
          totalRatings: store.ratings.length,
        };
      } else {
        user.rating = null;
      }
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

const getStoreOwners = async (req, res, next) => {
  try {
    const owners = await prisma.user.findMany({
      where: {
        role: "OWNER",
        store: null,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: { name: "asc" },
    });

    res.json(owners);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  dashboard,
  createUser,
  createStore,
  getUsers,
  getStores,
  getUserById,
  getStoreOwners,
};
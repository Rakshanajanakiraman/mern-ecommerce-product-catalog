import User from "../models/User.js";

// @desc  Get all users (admin)
// @route GET /api/users
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc  Update user profile / role
// @route PUT /api/users/:id
export const updateUser = async (req, res, next) => {
  try {
    if (req.user.role !== "admin" && req.user._id.toString() !== req.params.id) {
      res.status(403);
      throw new Error("Not authorized to update this user");
    }

    const updates = { ...req.body };
    if (req.user.role !== "admin") delete updates.role;

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

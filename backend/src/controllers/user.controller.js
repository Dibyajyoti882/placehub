import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../services/user.service.js";

// @desc   Get all users
// @route  GET /api/v1/users
// @access Private/Admin
export const getUsers = asyncHandler(async (req, res) => {
  const users = await getAllUsers();
  res.status(200).json(new ApiResponse(200, "Users fetched", users));
});

// @desc   Get single user
// @route  GET /api/v1/users/:id
// @access Private
export const getUser = asyncHandler(async (req, res) => {
  const user = await getUserById(req.params.id);
  res.status(200).json(new ApiResponse(200, "User fetched", user));
});

// @desc   Update user profile
// @route  PUT /api/v1/users/:id
// @access Private
export const updateUserProfile = asyncHandler(async (req, res) => {
  const { name, email, avatar } = req.body;
  const user = await updateUser(req.params.id, { name, email, avatar });
  res.status(200).json(new ApiResponse(200, "User updated", user));
});

// @desc   Delete user
// @route  DELETE /api/v1/users/:id
// @access Private/Admin
export const deleteUserById = asyncHandler(async (req, res) => {
  await deleteUser(req.params.id);
  res.status(200).json(new ApiResponse(200, "User deleted", {}));
});
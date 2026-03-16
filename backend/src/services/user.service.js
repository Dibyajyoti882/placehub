import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const getAllUsers = async () => {
  return await User.findAll({ attributes: { exclude: ["password"] } });
};

export const getUserById = async (id) => {
  const user = await User.findByPk(id, { attributes: { exclude: ["password"] } });
  if (!user) throw new ApiError(404, "User not found");
  return user;
};

export const updateUser = async (id, updateData) => {
  const user = await User.findByPk(id);
  if (!user) throw new ApiError(404, "User not found");
  await user.update(updateData);
  const { password, ...userData } = user.toJSON();
  return userData;
};

export const deleteUser = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw new ApiError(404, "User not found");
  await user.destroy();
  return user;
};
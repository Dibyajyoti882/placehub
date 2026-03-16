import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  registerUser,
  loginUser,
  generateToken,
  cookieOptions,
} from "../services/auth.service.js";

// @desc   Register user
// @route  POST /api/auth/register
// @access Public
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, branch, cgpa, phone, companyName, location } = req.body;

  const user = await registerUser({ name, email, password, role, branch, cgpa, phone, companyName, location });
  const token = generateToken(user.id);

  res.cookie("token", token, cookieOptions);

  res.status(201).json(
    new ApiResponse(201, "User registered successfully", {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
      token,
    })
  );
});

// @desc   Login user
// @route  POST /api/auth/login
// @access Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await loginUser({ email, password });
  const token = generateToken(user.id);

  res.cookie("token", token, cookieOptions);

  res.status(200).json(
    new ApiResponse(200, "Login successful", {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
      token,
    })
  );
});

// @desc   Logout user
// @route  POST /api/auth/logout
// @access Private
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  res.status(200).json(new ApiResponse(200, "Logged out successfully", {}));
});

// @desc   Get current logged in user
// @route  GET /api/auth/me
// @access Private
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, "User fetched", req.user));
});
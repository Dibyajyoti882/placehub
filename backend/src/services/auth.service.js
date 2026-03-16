import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

// Generate JWT token
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// Cookie options
export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// Register user
export const registerUser = async ({ name, email, password, role, branch, cgpa, phone, companyName, location }) => {
  const userExists = await User.findOne({ where: { email } });
  if (userExists) throw new ApiError(400, "User already exists");

  // Recruiters need admin approval, others are auto approved
  const isApproved = role === "recruiter" ? false : true;

  const user = await User.create({
    name, email, password, role,
    branch:      branch      || "",
    cgpa:        cgpa        || 0,
    phone:       phone       || "",
    companyName: companyName || "",
    location:    location    || "",
    isApproved,
  });
  return user;
};

// Login user
export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });

  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  // Skip isActive check for admin
  if (user.role !== "admin" && !user.isActive) {
    throw new ApiError(403, "Your account has been deactivated");
  }

  // Recruiter must be approved by admin
  if (user.role === "recruiter" && !user.isApproved) {
    throw new ApiError(403, "Your account is pending admin approval");
  }

  await user.update({ lastLogin: new Date() });
  return user;
};
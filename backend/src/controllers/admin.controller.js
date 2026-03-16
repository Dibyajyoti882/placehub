import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  getAllRecruiters, getPendingRecruiters, approveRecruiter, rejectRecruiter,
  getAllStudents,
  getAllJobs, approveJob, rejectJob,
  getDashboardStats,
} from "../services/admin.service.js";

export const getStats = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats();
  res.status(200).json(new ApiResponse(200, "Stats fetched", stats));
});

export const getRecruiters = asyncHandler(async (req, res) => {
  const recruiters = await getAllRecruiters();
  res.status(200).json(new ApiResponse(200, "Recruiters fetched", recruiters));
});

export const getPendingRecruitersCtrl = asyncHandler(async (req, res) => {
  const recruiters = await getPendingRecruiters();
  res.status(200).json(new ApiResponse(200, "Pending recruiters fetched", recruiters));
});

export const approveRecruiterById = asyncHandler(async (req, res) => {
  const recruiter = await approveRecruiter(req.params.id);
  res.status(200).json(new ApiResponse(200, "Recruiter approved", recruiter));
});

export const rejectRecruiterById = asyncHandler(async (req, res) => {
  const recruiter = await rejectRecruiter(req.params.id);
  res.status(200).json(new ApiResponse(200, "Recruiter rejected", recruiter));
});

export const getStudents = asyncHandler(async (req, res) => {
  const students = await getAllStudents();
  res.status(200).json(new ApiResponse(200, "Students fetched", students));
});

export const getJobs = asyncHandler(async (req, res) => {
  const jobs = await getAllJobs();
  res.status(200).json(new ApiResponse(200, "Jobs fetched", jobs));
});

export const approveJobById = asyncHandler(async (req, res) => {
  const job = await approveJob(req.params.id);
  res.status(200).json(new ApiResponse(200, "Job approved", job));
});

export const rejectJobById = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  const job = await rejectJob(req.params.id, reason);
  res.status(200).json(new ApiResponse(200, "Job rejected", job));
});
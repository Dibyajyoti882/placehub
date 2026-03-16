import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  createJob, getApprovedJobs, getRecruiterJobs,
  getJobById, applyForJob, getStudentApplications,
  getJobApplications, updateApplicationStatus,
} from "../services/job.service.js";

export const postJob = asyncHandler(async (req, res) => {
  const job = await createJob(req.user.id, req.body);
  res.status(201).json(new ApiResponse(201, "Job posted, pending admin approval", job));
});

export const getJobs = asyncHandler(async (req, res) => {
  const jobs = await getApprovedJobs();
  res.status(200).json(new ApiResponse(200, "Jobs fetched", jobs));
});

export const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await getRecruiterJobs(req.user.id);
  res.status(200).json(new ApiResponse(200, "Your jobs fetched", jobs));
});

export const getJob = asyncHandler(async (req, res) => {
  const job = await getJobById(req.params.id);
  res.status(200).json(new ApiResponse(200, "Job fetched", job));
});

export const applyJob = asyncHandler(async (req, res) => {
  const application = await applyForJob(req.params.id, req.user.id, req.body);
  res.status(201).json(new ApiResponse(201, "Applied successfully", application));
});

export const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await getStudentApplications(req.user.id);
  res.status(200).json(new ApiResponse(200, "Applications fetched", applications));
});

export const getJobApplicants = asyncHandler(async (req, res) => {
  const applications = await getJobApplications(req.params.id, req.user.id);
  res.status(200).json(new ApiResponse(200, "Applicants fetched", applications));
});

export const updateAppStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const application = await updateApplicationStatus(req.params.id, req.user.id, status);
  res.status(200).json(new ApiResponse(200, "Application status updated", application));
});
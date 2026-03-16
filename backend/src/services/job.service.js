import { Job, User, Application } from "../models/index.js";
import ApiError from "../utils/ApiError.js";

export const createJob = async (recruiterId, jobData) => {
  const recruiter = await User.findByPk(recruiterId);
  const job = await Job.create({
    ...jobData,
    recruiterId,
    company: jobData.company || recruiter.companyName,
    status: "pending",
  });
  return job;
};

export const getApprovedJobs = async () => {
  return await Job.findAll({
    where: { status: "approved" },
    include: [{ model: User, as: "recruiter", attributes: ["id","name","companyName","location"] }],
    order: [["createdAt", "DESC"]],
  });
};

export const getRecruiterJobs = async (recruiterId) => {
  return await Job.findAll({
    where: { recruiterId },
    include: [{ model: Application, as: "applications" }],
    order: [["createdAt", "DESC"]],
  });
};

export const getJobById = async (id) => {
  const job = await Job.findByPk(id, {
    include: [{ model: User, as: "recruiter", attributes: ["id","name","companyName","location"] }],
  });
  if (!job) throw new ApiError(404, "Job not found");
  return job;
};

export const applyForJob = async (jobId, studentId, { coverLetter, resume }) => {
  const existing = await Application.findOne({ where: { jobId, studentId } });
  if (existing) throw new ApiError(400, "Already applied for this job");

  const job = await Job.findByPk(jobId);
  if (!job || job.status !== "approved") throw new ApiError(404, "Job not available");

  const application = await Application.create({ jobId, studentId, coverLetter, resume });
  return application;
};

export const getStudentApplications = async (studentId) => {
  return await Application.findAll({
    where: { studentId },
    include: [{ model: Job, as: "job",
      include: [{ model: User, as: "recruiter", attributes: ["name","companyName"] }]
    }],
    order: [["createdAt", "DESC"]],
  });
};

export const getJobApplications = async (jobId, recruiterId) => {
  const job = await Job.findByPk(jobId);
  if (!job || job.recruiterId !== recruiterId) throw new ApiError(403, "Not authorized");

  return await Application.findAll({
    where: { jobId },
    include: [{ model: User, as: "student", attributes: ["id","name","email","branch","cgpa","phone"] }],
    order: [["createdAt", "DESC"]],
  });
};

export const updateApplicationStatus = async (applicationId, recruiterId, status) => {
  const application = await Application.findByPk(applicationId, {
    include: [{ model: Job, as: "job" }]
  });
  if (!application) throw new ApiError(404, "Application not found");
  if (application.job.recruiterId !== recruiterId) throw new ApiError(403, "Not authorized");

  await application.update({ status });
  return application;
};
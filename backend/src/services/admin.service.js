import { User, Job, Application } from "../models/index.js";
import ApiError from "../utils/ApiError.js";

export const getAllRecruiters = async () => {
  return await User.findAll({
    where: { role: "recruiter" },
    attributes: { exclude: ["password"] },
    order: [["createdAt", "DESC"]],
  });
};

export const getPendingRecruiters = async () => {
  return await User.findAll({
    where: { role: "recruiter", isApproved: false },
    attributes: { exclude: ["password"] },
    order: [["createdAt", "DESC"]],
  });
};

export const approveRecruiter = async (id) => {
  const user = await User.findByPk(id);
  if (!user || user.role !== "recruiter") throw new ApiError(404, "Recruiter not found");
  await user.update({ isApproved: true, isActive: true });
  return user;
};

export const rejectRecruiter = async (id) => {
  const user = await User.findByPk(id);
  if (!user || user.role !== "recruiter") throw new ApiError(404, "Recruiter not found");
  await user.update({ isApproved: false, isActive: false });
  return user;
};

export const getAllStudents = async () => {
  return await User.findAll({
    where: { role: "student" },
    attributes: { exclude: ["password"] },
    order: [["createdAt", "DESC"]],
  });
};

export const getAllJobs = async () => {
  return await Job.findAll({
    include: [{ model: User, as: "recruiter", attributes: ["id","name","email","companyName"] }],
    order: [["createdAt", "DESC"]],
  });
};

export const approveJob = async (id) => {
  const job = await Job.findByPk(id);
  if (!job) throw new ApiError(404, "Job not found");
  await job.update({ status: "approved" });
  return job;
};

export const rejectJob = async (id, reason) => {
  const job = await Job.findByPk(id);
  if (!job) throw new ApiError(404, "Job not found");
  await job.update({ status: "rejected", rejectedReason: reason || "Did not meet requirements" });
  return job;
};

export const getDashboardStats = async () => {
  const [students, recruiters, pendingRecruiters, activeJobs, pendingJobs, applications] = await Promise.all([
    User.count({ where: { role: "student" } }),
    User.count({ where: { role: "recruiter" } }),
    User.count({ where: { role: "recruiter", isApproved: false } }),
    Job.count({ where: { status: "approved" } }),
    Job.count({ where: { status: "pending" } }),
    Application.count(),
  ]);

  return {
    students,
    recruiters,
    pendingApproval:     pendingRecruiters,
    activeJobs,
    pendingJobs,
    applications,
    approvedRecruiters:  recruiters - pendingRecruiters,
    newStudents: 0,
    newJobs:     0,
    newApps:     0,
  };
};
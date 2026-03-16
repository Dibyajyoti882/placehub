import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getMyJobs, postJob, getJobApplicants, updateAppStatus } from "../controllers/job.controller.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { User, Job, Application } from "../models/index.js";

const router = Router();
router.use(protect);

// Recruiter stats
router.get("/stats", asyncHandler(async (req, res) => {
  const [totalJobs, pendingJobs, approvedJobs, totalApplicants] = await Promise.all([
    Job.count({ where: { recruiterId: req.user.id } }),
    Job.count({ where: { recruiterId: req.user.id, status: "pending" } }),
    Job.count({ where: { recruiterId: req.user.id, status: "approved" } }),
    Application.count({
      include: [{ model: Job, as: "job", where: { recruiterId: req.user.id } }]
    }),
  ]);
  res.status(200).json(new ApiResponse(200, "Stats fetched", {
    totalJobs, pendingJobs, approvedJobs, totalApplicants
  }));
}));

router.get("/jobs",                  getMyJobs);
router.post("/jobs",                 postJob);
router.get("/jobs/:id/applicants",   getJobApplicants);
router.patch("/applications/:id",    updateAppStatus);

export default router;
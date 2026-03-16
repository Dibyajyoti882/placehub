import { Router } from "express";
import {
  postJob, getJobs, getMyJobs,
  getJob, applyJob, getMyApplications,
  getJobApplicants, updateAppStatus,
} from "../controllers/job.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/",                        protect, getJobs);
router.post("/",                       protect, postJob);
router.get("/my-jobs",                 protect, getMyJobs);
router.get("/my-applications",         protect, getMyApplications);
router.get("/:id",                     protect, getJob);
router.post("/:id/apply",              protect, applyJob);
router.get("/:id/applicants",          protect, getJobApplicants);
router.patch("/applications/:id",      protect, updateAppStatus);

export default router;
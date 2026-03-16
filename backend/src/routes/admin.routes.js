import { Router } from "express";
import {
  getStats,
  getRecruiters, getPendingRecruitersCtrl, approveRecruiterById, rejectRecruiterById,
  getStudents,
  getJobs, approveJobById, rejectJobById,
} from "../controllers/admin.controller.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = Router();
router.use(protect, adminOnly);

router.get("/stats",                      getStats);
router.get("/pending-recruiters",         getPendingRecruitersCtrl);
router.get("/recruiters",                 getRecruiters);
router.patch("/recruiters/:id/approve",   approveRecruiterById);
router.put("/approve-recruiter/:id",      approveRecruiterById);
router.patch("/recruiters/:id/reject",    rejectRecruiterById);
router.get("/students",                   getStudents);
router.get("/jobs",                       getJobs);
router.patch("/jobs/:id/approve",         approveJobById);
router.patch("/jobs/:id/reject",          rejectJobById);

export default router;
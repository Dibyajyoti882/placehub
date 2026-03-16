import { Router } from "express";
import authRoutes     from "./auth.routes.js";
import userRoutes     from "./user.routes.js";
import adminRoutes    from "./admin.routes.js";
import jobRoutes      from "./job.routes.js";
import recruiterRoutes from "./recruiter.routes.js";

const router = Router();

router.use("/auth",      authRoutes);
router.use("/users",     userRoutes);
router.use("/admin",     adminRoutes);
router.use("/jobs",      jobRoutes);
router.use("/recruiter", recruiterRoutes);

export default router;
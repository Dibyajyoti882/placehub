import User from "./user.model.js";
import Job from "./job.model.js";
import Application from "./application.model.js";

// Recruiter has many Jobs
User.hasMany(Job, { foreignKey: "recruiterId", as: "jobs" });
Job.belongsTo(User, { foreignKey: "recruiterId", as: "recruiter" });

// Job has many Applications
Job.hasMany(Application, { foreignKey: "jobId", as: "applications" });
Application.belongsTo(Job, { foreignKey: "jobId", as: "job" });

// Student has many Applications
User.hasMany(Application, { foreignKey: "studentId", as: "applications" });
Application.belongsTo(User, { foreignKey: "studentId", as: "student" });

export { User, Job, Application };
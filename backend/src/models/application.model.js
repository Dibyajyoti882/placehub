import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Application = sequelize.define("Application", {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  jobId:       { type: DataTypes.INTEGER, allowNull: false },
  studentId:   { type: DataTypes.INTEGER, allowNull: false },
  status:      { type: DataTypes.ENUM("applied","shortlisted","rejected","hired"), defaultValue: "applied" },
  coverLetter: { type: DataTypes.TEXT, defaultValue: "" },
  resume:      { type: DataTypes.STRING, defaultValue: "" },
}, { timestamps: true });

export default Application;
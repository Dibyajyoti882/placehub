import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Job = sequelize.define("Job", {
  id:             { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title:          { type: DataTypes.STRING, allowNull: false },
  description:    { type: DataTypes.TEXT, allowNull: false },
  company:        { type: DataTypes.STRING, allowNull: false },
  location:       { type: DataTypes.STRING, defaultValue: "" },
  type:           { type: DataTypes.ENUM("Full-time","Part-time","Internship","Remote"), defaultValue: "Full-time" },
  salary:         { type: DataTypes.STRING, defaultValue: "" },
  skills:         { type: DataTypes.TEXT, defaultValue: "[]",
    get() { return JSON.parse(this.getDataValue("skills") || "[]") },
    set(val) { this.setDataValue("skills", JSON.stringify(val)) }
  },
  experience:     { type: DataTypes.STRING, defaultValue: "0" },
  deadline:       { type: DataTypes.DATE, allowNull: true },
  status:         { type: DataTypes.ENUM("pending","approved","rejected"), defaultValue: "pending" },
  recruiterId:    { type: DataTypes.INTEGER, allowNull: false },
  openings:       { type: DataTypes.INTEGER, defaultValue: 1 },
  rejectedReason: { type: DataTypes.STRING, defaultValue: "" },
}, { timestamps: true });

export default Job;
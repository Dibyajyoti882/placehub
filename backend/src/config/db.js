import { Sequelize } from "sequelize";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../../database.sqlite"),
  logging: false,
});

const connectDB = async () => {
  try {
    await import("../models/index.js");
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("✅ SQLite Connected & Tables Synced");
  } catch (error) {
    console.error("❌ SQLite Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, ".env") });

// ✅ Dynamically import AFTER dotenv loads
const { default: connectDB } = await import("./src/config/db.js");
const { default: app } = await import("./src/app.js");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error("❌ Server Error:", err);
  process.exit(1);
});
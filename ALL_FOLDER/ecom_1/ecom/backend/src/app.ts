import "dotenv/config";
import express from "express";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api", (await import("@/routes/vendor.route")).default);
app.use("/api", (await import("@/routes/banner.route")).default);
export default app;

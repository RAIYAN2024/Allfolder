import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
const app = express();
app.use(helmet());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "X-API-KEY"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", (await import("@/routes/vendor.route")).default);
export default app;

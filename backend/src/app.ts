import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:3000", // or your frontend origin
    credentials: true,
  })
);

app.use("/api", (await import("@/routes/vendor.route")).default);
export default app;

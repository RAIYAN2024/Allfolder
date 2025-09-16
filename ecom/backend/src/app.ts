import "dotenv/config";
import express from "express";
import { createServer } from "http";
import DBConnect from "@/config/db";
import { Server } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000", // frontend url
    credentials: true, // ✅ allow cookies
  })
);

app.use(express.static(".")); // serve your html file
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
});

app.get("/", (req, res) => {
  res.sendFile(import.meta.dirname + "/index.html");
});
app.use("/api", (await import("@/routes/vendor.route")).default);
DBConnect();
server.listen(process.env.PORT);

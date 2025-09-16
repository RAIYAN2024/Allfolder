import "dotenv/config";
import app from "./app";
import { createServer } from "http";
import { Server } from "socket.io";
import DBConnect from "./config/db";
import { registerVendorSocket } from "@/service/socket/vendorSocket";
DBConnect();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Frontend origin
    credentials: true,
  },
});
registerVendorSocket(io);

server.listen(process.env.PORT);

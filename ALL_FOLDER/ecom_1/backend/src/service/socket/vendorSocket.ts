import { Server, Socket } from "socket.io";
import Vendor from "@/models/vendor";

export const registerVendorSocket = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    const vendorId = socket.handshake.query.vendorId as string;

    if (vendorId) {
      Vendor.findByIdAndUpdate(vendorId, { status: "online", last_seen: null })
        .exec()
        .then(() => {
          io.emit("vendor-status-change", { vendorId, status: "online" });
        });

      socket.on("disconnect", () => {
        const lastSeen = new Date();
        Vendor.findByIdAndUpdate(vendorId, {
          status: "offline",
          last_seen: lastSeen,
        })
          .exec()
          .then(() => {
            io.emit("vendor-status-change", {
              vendorId,
              status: "offline",
              last_seen: lastSeen,
            });
          });
      });
    }
  });
};

import { UAParser } from "ua-parser-js";
import { Request } from "express";

function getClientDeviceInfo(req: Request) {
  const userAgent = (req.headers["user-agent"] as string) || "";
  const ua = new UAParser(userAgent);

  const os = ua.getOS().name || "Unknown";
  const browser = ua.getBrowser().name || "Unknown";
  const device = ua.getDevice().model || "Desktop";

  let ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
    req.socket.remoteAddress ||
    "Unknown";

  ip = ip.replace(/^::ffff:/, "");

  if (
    process.env.NODE_ENV === "development" &&
    (ip === "::1" || ip === "127.0.0.1")
  ) {
    ip = "103.145.38.5"; // Use a public IP for dev testing
  }

  return { ip, os, browser, device };
}
export { getClientDeviceInfo };

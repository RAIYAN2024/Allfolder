import { UAParser } from "ua-parser-js";
import geoip from "geoip-lite";
import { Request } from "express";
import { IVendor } from "@/models/vendor";

export const trackVendorLogin = async (
  vendor: IVendor,
  req: Request
): Promise<void> => {
  // 1. Enhanced IP Detection
  const ip = getEnhancedClientIp(req);

  // 2. Robust User Agent Parsing
  const { browser, os, device } = getEnhancedUserAgent(req);

  // 3. Smart Location Detection
  const location = getEnhancedLocation(ip);

  // 4. Add to login history with proper defaults
  vendor.loginHistory.unshift({
    ip,
    browser,
    os,
    device,
    location,
    date: new Date(),
  });

  // Keep only last 10 logins
  if (vendor.loginHistory.length > 10) {
    vendor.loginHistory.pop();
  }

  await vendor.save();
};

// Enhanced IP Detection
const getEnhancedClientIp = (req: Request): string => {
  const ip =
    req.headers["x-real-ip"]?.toString() ||
    req.headers["x-forwarded-for"]?.toString().split(",")[0].trim() ||
    req.ip ||
    req.socket.remoteAddress;

  // Map localhost IPs to more readable format
  return ip === "::1" || ip === "127.0.0.1" ? "Localhost" : ip || "Unknown IP";
};

// Enhanced User Agent Parsing
const getEnhancedUserAgent = (req: Request) => {
  const fallbackUserAgent = "Mozilla/5.0 (Unknown)";
  const userAgentString = req.headers["user-agent"] || fallbackUserAgent;

  try {
    const parser = new UAParser(userAgentString);
    const result = parser.getResult();

    return {
      browser: formatBrowser(result.browser),
      os: formatOS(result.os),
      device: formatDevice(result.device),
    };
  } catch (error) {
    return {
      browser: "Unknown Browser",
      os: "Unknown OS",
      device: "Desktop",
    };
  }
};

// Format browser information
const formatBrowser = (browser: UAParser.IBrowser) => {
  if (!browser.name) return "Unknown Browser";
  return browser.version ? `${browser.name} ${browser.version}` : browser.name;
};

// Format OS information
const formatOS = (os: UAParser.IOS) => {
  if (!os.name) return "Unknown OS";
  return os.version ? `${os.name} ${os.version}` : os.name;
};

// Format device information
const formatDevice = (device: UAParser.IDevice) => {
  if (!device.type) return "Desktop";
  return (
    device.type.charAt(0).toUpperCase() + device.type.slice(1).toLowerCase()
  );
};

// Enhanced Location Detection
const getEnhancedLocation = (ip: string): string => {
  if (ip === "Localhost" || ip === "Unknown IP") {
    return "Local Development";
  }

  try {
    const geo = geoip.lookup(ip);
    if (!geo) return "Unknown Location";

    const locationParts = [];
    if (geo.city) locationParts.push(geo.city);
    if (geo.country) locationParts.push(geo.country);

    return locationParts.length > 0
      ? locationParts.join(", ")
      : "Unknown Location";
  } catch (error) {
    return "Unknown Location";
  }
};

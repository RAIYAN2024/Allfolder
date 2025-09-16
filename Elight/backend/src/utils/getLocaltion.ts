import fetch from "node-fetch";

function isLocalIp(ip: string) {
  return (
    ip === "::1" ||
    ip === "127.0.0.1" ||
    ip.startsWith("192.168.") || // common private IP blocks
    ip.startsWith("10.") ||
    ip.startsWith("172.")
  );
}

async function getLocationFromIP(ip: string): Promise<string> {
  if (isLocalIp(ip)) {
    // Local IPs cannot be geolocated, so return a default/fallback
    return "Localhost";
  }

  try {
    const res = await fetch(`https://ipwho.is/${ip}`);
    const data = await res.json();

    if (data?.success && data?.city && data?.country) {
      return `${data.city}, ${data.country}`;
    }
    return "Unknown location";
  } catch {
    return "Unknown location";
  }
}

export { getLocationFromIP };

import { NextRequest, NextResponse } from "next/server";
import { jwtVerify, decodeJwt } from "jose";

const PUBLIC_ROUTES = ["/login", "/signup"];
const PROTECTED_PREFIXES = [
  "/apps/setting",
  "/apps/home/new",
  "/product",
  "/manage",
];
const REFRESH_ENDPOINT = "http://localhost:4500/api/vendor/refresh";
const ACCESS_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

function isPublicRoute(path: string): boolean {
  return PUBLIC_ROUTES.some((route) => path.startsWith(route));
}

function isProtectedRoute(path: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => path.startsWith(prefix));
}

async function isExpiredAccessToken(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, ACCESS_SECRET);
    const now = Math.floor(Date.now() / 1000);
    return payload.exp !== undefined && payload.exp < now;
  } catch (err) {
    // Only treat as expired if token was valid but expired
    const decoded = decodeJwt(token);
    if (decoded?.exp) {
      const now = Math.floor(Date.now() / 1000);
      return decoded.exp < now;
    }
    return false; // Token is invalid/malformed — don’t refresh
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const accessToken = req.cookies.get("accessToken")?.value;

  if (isPublicRoute(pathname)) return NextResponse.next();
  if (!isProtectedRoute(pathname)) return NextResponse.next();

  if (accessToken) {
    const isExpired = await isExpiredAccessToken(accessToken);
    if (!isExpired) return NextResponse.next();
  }

  // 🔁 If token is expired, try to refresh
  if (accessToken && (await isExpiredAccessToken(accessToken))) {
    try {
      const refreshRes = await fetch(REFRESH_ENDPOINT, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Cookie: req.headers.get("cookie") || "",
        },
      });

      if (refreshRes.ok) {
        const { accessToken: newToken } = await refreshRes.json();

        const res = NextResponse.next();
        res.cookies.set("accessToken", newToken, {
          httpOnly: false,
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: 60 * 15,
        });

        return res;
      }
    } catch (err) {
      console.error("Refresh token failed", err);
    }
  }

  // ❌ Invalid, malformed, or refresh failed
  if (pathname !== "/apps/vendor/login") {
    return NextResponse.redirect(new URL("/apps/vendor/login", req.url));
  }

  return NextResponse.next(); // Already on login page, don't redirect again
}

export const config = {
  matcher: ["/((?!_next|static|.*\\..*).*)"],
};

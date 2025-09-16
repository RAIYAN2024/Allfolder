// import { NextRequest, NextResponse } from "next/server";
// import { jwtVerify } from "jose";
// const protectedRoutes = [
//   "/apps/home/new",
//   "/apps/setting/*",
//   "/apps/product/*",
// ];
// const publicRoutes = ["/apps/vendor/login", "/apps/vendor/signup", "/"];

// export default async function middleware(req: NextRequest) {
//   const path = req.nextUrl.pathname;
//   // const isProtectedRoute = protectedRoutes.includes(path);
//   const isProtectedRoute = protectedRoutes.some((route) => {
//     if (route.endsWith("/*")) {
//       const prefix = route.slice(0, -1);
//       return path.startsWith(prefix);
//     }
//     return route === path;
//   });
//   const isPublicRoute = publicRoutes.includes(path);

//   let token = req.cookies.get("accessToken")?.value;
//   let payload: any = null;
//   // Check if token exists and is valid
//   if (token) {
//     try {
//       const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET!);
//       const { payload: decoded } = await jwtVerify(token, secret);
//       payload = decoded;
//     } catch {
//       payload = null; // token expired or invalid
//     }
//   }

//   if (!payload?.user_id && !isPublicRoute) {
//     try {
//       console.log("work");
//       const refreshRes = await fetch(
//         "http://localhost:4500/api/vendor/refresh",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             cookie: req.headers.get("cookie") || "", // pass cookies manually
//           },
//         }
//       );
//       const data = await refreshRes.json();
//       const res = NextResponse.next();
//       res.cookies.set("accessToken", data.accessToken);
//       // Update the payload with the new token
//       try {
//         const secret = new TextEncoder().encode(
//           process.env.ACCESS_TOKEN_SECRET!
//         );
//         const { payload: decoded } = await jwtVerify(data.accessToken, secret);
//         payload = decoded;
//       } catch {
//         payload = null;

//         const response = NextResponse.redirect(
//           new URL("/apps/vendor/login", req.nextUrl)
//         );
//         response.cookies.delete("accessToken");
//         response.cookies.delete("refreshToken");
//         return response;
//       }
//       return res;
//     } catch {
//       // console.log("Not Work");
//       // return NextResponse.redirect(new URL("/apps/vendor/login", req.nextUrl));
//     }
//   }

//   // if (isProtectedRoute && !payload?.user_id) {
//   //   return NextResponse.redirect(new URL("/apps/vendor/login", req.nextUrl));
//   // }
//   if (!payload?.user_id && isProtectedRoute) {
//     return NextResponse.redirect(new URL("/apps/vendor/login", req.nextUrl));
//   }
//   // Public route → redirect if already logged in
//   if (isPublicRoute && payload?.user_id) {
//     return NextResponse.redirect(new URL("/apps/home/new", req.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
// };

import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const protectedRoutes = [
  "/apps/home/new",
  "/apps/setting/*",
  "/apps/product/*",
];
const publicRoutes = ["/apps/vendor/login", "/apps/vendor/signup", "/"];
const logoutRoute = "/apps/vendor/logout";
const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:4500";

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  // Check route types
  const isProtectedRoute = protectedRoutes.some((route) =>
    route.endsWith("/*") ? path.startsWith(route.slice(0, -1)) : route === path
  );
  const isPublicRoute = publicRoutes.includes(path);
  const isLogoutRoute = path === logoutRoute;
  const isApiRoute = path.startsWith("/api/");
  const isNextStatic = path.startsWith("/_next/");

  // Skip middleware for API routes and static files
  if (isApiRoute || isNextStatic) {
    return NextResponse.next();
  }

  // Handle logout route
  if (isLogoutRoute) {
    const response = NextResponse.redirect(
      new URL("/apps/vendor/login", req.nextUrl)
    );
    clearAuthCookies(response);
    return response;
  }

  // Check for existing access token
  const accessToken = req.cookies.get("accessToken")?.value;
  let payload;
  let tokenExpired = false;

  if (accessToken) {
    const verification = await verifyToken(accessToken);
    payload = verification.payload;
    tokenExpired = verification.expired;
  }

  // Token refresh logic for non-public routes when token is expired or invalid
  if ((!payload || tokenExpired) && !isPublicRoute) {
    const refreshToken = req.cookies.get("refreshToken")?.value;

    if (refreshToken) {
      try {
        const newTokens = await refreshAccessToken(req);
        if (newTokens?.accessToken) {
          const response = NextResponse.next();
          setAuthCookies(response, newTokens);
          const newVerification = await verifyToken(newTokens.accessToken);

          if (!newVerification.payload) {
            console.error("New token verification failed");
            return handleAuthFailure(req);
          }
          return response;
        }
      } catch (error) {
        console.error("Token refresh failed:", error);
        // Continue to auth failure handling
      }
    }

    // If protected route and no valid token, redirect to login
    if (isProtectedRoute) {
      return handleAuthFailure(req);
    }
  }

  // Redirect authenticated users away from auth pages
  if (
    (path === "/apps/vendor/login" || path === "/apps/vendor/signup") &&
    payload
  ) {
    return NextResponse.redirect(new URL("/apps/home/new", req.url));
  }

  return NextResponse.next();
}

// Helper Functions

/**
 * Verifies JWT token and returns payload and expiration status
 */
async function verifyToken(
  token: string
): Promise<{ payload: any; expired: boolean }> {
  try {
    const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET!);
    const { payload } = await jwtVerify(token, secret);
    return { payload, expired: false };
  } catch (error: any) {
    if (error.code === "ERR_JWT_EXPIRED") {
      // Extract payload from expired token
      const parts = token.split(".");
      if (parts.length === 3) {
        try {
          const payload = JSON.parse(
            Buffer.from(parts[1], "base64").toString()
          );
          return { payload, expired: true };
        } catch (e) {
          console.error("Failed to parse expired token payload:", e);
        }
      }
      return { payload: null, expired: true };
    }
    console.error("Token verification failed:", error);
    return { payload: null, expired: false };
  }
}

/**
 * Attempts to refresh access token using refresh token
 */
async function refreshAccessToken(
  req: NextRequest
): Promise<{ accessToken: string } | null> {
  try {
    const refreshRes = await fetch(`${apiBaseUrl}/api/vendor/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: req.headers.get("cookie") || "",
      },
      credentials: "include",
    });

    if (!refreshRes.ok) {
      throw new Error(`Refresh failed with status: ${refreshRes.status}`);
    }

    return await refreshRes.json();
  } catch (error) {
    console.error("Refresh token error:", error);
    return null;
  }
}

/**
 * Sets authentication cookies in the response
 */
function setAuthCookies(
  response: NextResponse,
  tokens: { accessToken: string }
): NextResponse {
  response.cookies.set({
    name: "accessToken",
    value: tokens.accessToken,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 30, // 15 minutes
  });
  return response;
}

/**
 * Clears authentication cookies
 */
function clearAuthCookies(response: NextResponse): NextResponse {
  response.cookies.delete("accessToken");
  response.cookies.delete("refreshToken");
  return response;
}

/**
 * Handles authentication failures by redirecting to login
 */
function handleAuthFailure(req: NextRequest): NextResponse {
  const response = NextResponse.redirect(
    new URL("/apps/vendor/login", req.nextUrl)
  );
  clearAuthCookies(response);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};

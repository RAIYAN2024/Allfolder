// import { NextRequest, NextResponse } from "next/server";
// import { jwtVerify } from "jose";

// const protectedRoutes = [
//   "/apps/home/new",
//   "/apps/setting/*",
//   "/apps/product/*",
// ];

// const publicRoutes = ["/apps/vendor/login", "/apps/vendor/signup", "/"];

// // Helper to check route match
// function matchRoute(path: string, routes: string[]) {
//   return routes.some((route) => {
//     if (route.endsWith("/*")) {
//       const prefix = route.slice(0, -1);
//       return path.startsWith(prefix);
//     }
//     return route === path;
//   });
// }

// export default async function middleware(req: NextRequest) {
//   const path = req.nextUrl.pathname;
//   const isProtectedRoute = matchRoute(path, protectedRoutes);
//   const isPublicRoute = matchRoute(path, publicRoutes);

//   // Read token if stored in cookie (optional)
//   const token = req.cookies.get("accessToken")?.value;
//   let payload: any = null;

//   if (token) {
//     try {
//       const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET!);
//       const { payload: decoded } = await jwtVerify(token, secret);
//       payload = decoded;
//     } catch {
//       payload = null; // token expired or invalid
//     }
//   }

//   // Only redirect if there is NO token at all
//   // Expired token → allow RTK Query to handle refresh
//   if (isProtectedRoute && !token) {
//     return NextResponse.redirect(new URL("/apps/vendor/login", req.nextUrl));
//   }

//   // Public route → redirect to home if token exists (user might be logged in)
//   if (isPublicRoute && token) {
//     return NextResponse.redirect(new URL("/apps/home/new", req.nextUrl));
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

// Route matcher helper
const matchRoute = (path: string, routes: string[]) =>
  routes.some((route) =>
    route.endsWith("/*") ? path.startsWith(route.slice(0, -1)) : route === path
  );

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = matchRoute(path, protectedRoutes);
  const isPublicRoute = matchRoute(path, publicRoutes);

  const token = req.cookies.get("accessToken")?.value;
  let payload: any = null;

  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET!);
      const { payload: decoded } = await jwtVerify(token, secret);
      payload = decoded;
    } catch {
      payload = null; // token expired
    }
  }

  // Only redirect protected routes if no valid token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/apps/vendor/login", req.nextUrl));
  }

  // Public route → redirect to home if already logged in
  // if (isPublicRoute && payload?.user_id) {
  //   return NextResponse.redirect(new URL("/apps/home/new", req.nextUrl));
  // }
  const skipRedirectPages = ["/apps/vendor/login"];

  if (isPublicRoute && payload?.user_id && !skipRedirectPages.includes(path)) {
    return NextResponse.redirect(new URL("/apps/home/new", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};

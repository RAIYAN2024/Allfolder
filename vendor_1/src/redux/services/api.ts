// src/services/api.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include",
    prepareHeaders: (headers) => {
      const token = Cookies.get("accessToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Auth", "Product"], // for cache control
  endpoints: () => ({}), // keep empty here
});
// import {
//   createApi,
//   fetchBaseQuery,
//   FetchBaseQueryError,
// } from "@reduxjs/toolkit/query/react";
// import type {
//   BaseQueryFn,
//   FetchArgs,
//   FetchBaseQueryMeta,
// } from "@reduxjs/toolkit/query";
// import Cookies from "js-cookie";

// Base query: attaches access token from cookies
// const baseQuery = fetchBaseQuery({
//   baseUrl: "http://localhost:4500/api",
//   credentials: "include",
//   prepareHeaders: (headers) => {
//     const token = Cookies.get("accessToken");
//     if (token) {
//       headers.set("Authorization", `Bearer ${token}`);
//     }
//     return headers;
//   },
// });

// // Type-safe refresh token response
// type RefreshSuccessResponse = {
//   accessToken: string;
// };

// let refreshPromise: Promise<string | null> | null = null;

// const baseQueryWithReauth: BaseQueryFn<
//   string | FetchArgs,
//   unknown,
//   FetchBaseQueryError,
//   {},
//   FetchBaseQueryMeta
// > = async (args, api, extraOptions) => {
//   let result = await baseQuery(args, api, extraOptions);

//   if (result.error?.status === 401) {
//     if (!refreshPromise) {
//       // Start refresh only once
//       refreshPromise = (async () => {
//         const refreshResult = await baseQuery(
//           { url: "/vendor/refresh", method: "POST" },
//           api,
//           extraOptions
//         );

//         if ("data" in refreshResult && refreshResult.data) {
//           const data = refreshResult.data as RefreshSuccessResponse;
//           Cookies.set("accessToken", data.accessToken);
//           Cookies.remove("refreshToken");
//           return data.accessToken;
//         }

//         return null;
//       })().finally(() => {
//         refreshPromise = null;
//       });
//     }

//     const newAccessToken = await refreshPromise;

//     if (newAccessToken) {
//       // Retry original request with new token
//       result = await baseQuery(args, api, extraOptions);
//     }
//   }

//   return result;
// };

// export const api = createApi({
//   reducerPath: "api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["Auth", "Product"],
//   endpoints: () => ({}),
// });

// import {
//   createApi,
//   fetchBaseQuery,
//   FetchBaseQueryError,
// } from "@reduxjs/toolkit/query/react";
// import type {
//   BaseQueryFn,
//   FetchArgs,
//   FetchBaseQueryMeta,
// } from "@reduxjs/toolkit/query";
// import Cookies from "js-cookie";

// // Base query: attaches access token from cookies
// const baseQuery = fetchBaseQuery({
//   baseUrl: "/api",
//   credentials: "include",
//   prepareHeaders: (headers) => {
//     const token = Cookies.get("accessToken");
//     if (token) {
//       headers.set("Authorization", `Bearer ${token}`);
//     }
//     return headers;
//   },
// });

// // Type-safe refresh token response
// type RefreshSuccessResponse = {
//   accessToken: string;
// };

// // Singleton promise to avoid multiple simultaneous refreshes
// let refreshPromise: Promise<string | null> | null = null;

// const baseQueryWithReauth: BaseQueryFn<
//   string | FetchArgs,
//   unknown,
//   FetchBaseQueryError,
//   {},
//   FetchBaseQueryMeta
// > = async (args, api, extraOptions) => {
//   let result = await baseQuery(args, api, extraOptions);

//   // Check if the request is for "/profile" endpoint
//   const isProfileRequest =
//     typeof args === "string"
//       ? args.includes("/profile")
//       : args.url.includes("/profile");

//   // Only trigger refresh token logic on 401 errors for /profile requests
//   if (result.error?.status === 401 && isProfileRequest) {
//     if (!refreshPromise) {
//       refreshPromise = (async () => {
//         const refreshResult = await baseQuery(
//           { url: "/vendor/refresh", method: "POST" },
//           api,
//           extraOptions
//         );

//         if ("data" in refreshResult && refreshResult.data) {
//           const data = refreshResult.data as RefreshSuccessResponse;
//           Cookies.set("accessToken", data.accessToken);
//           return data.accessToken;
//         }
//         return null;
//       })().finally(() => {
//         refreshPromise = null;
//       });
//     }

//     const newAccessToken = await refreshPromise;

//     if (newAccessToken) {
//       // Retry the original request with the new token
//       result = await baseQuery(args, api, extraOptions);
//     }
//   }

//   return result;
// };

// export const api = createApi({
//   reducerPath: "api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["Auth", "Product"],
//   endpoints: () => ({}),
// });

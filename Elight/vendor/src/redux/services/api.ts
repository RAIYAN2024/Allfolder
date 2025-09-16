// src/services/api.ts
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import Cookies from "js-cookie";
// export const api = createApi({
//   reducerPath: "api",
//   baseQuery: fetchBaseQuery({
//     baseUrl: "/api",
//     credentials: "include",
//     prepareHeaders: (headers) => {
//       const token = Cookies.get("accessToken");
//       if (token) {
//         headers.set("Authorization", `Bearer ${token}`);
//       }
//       return headers;
//     },
//   }),
//   tagTypes: ["Auth", "Product"], // for cache control
//   endpoints: () => ({}), // keep empty here
// });
// src/services/api.ts
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import Cookies from "js-cookie";

// const baseQuery = fetchBaseQuery({
//   baseUrl: "/api",
//   credentials: "include", // sends httpOnly refresh token automatically
//   prepareHeaders: (headers) => {
//     const token = Cookies.get("accessToken");
//     if (token) {
//       headers.set("Authorization", `Bearer ${token}`);
//     }
//     return headers;
//   },
// });

// // Wrap baseQuery to handle TOKEN_INVALID and refresh
// const baseQueryWithReauth: typeof baseQuery = async (
//   args,
//   api,
//   extraOptions
// ) => {
//   let result = await baseQuery(args, api, extraOptions);

//   if (result.error && result.error.status === 401) {
//     const errData = result.error.data as { code?: string };

//     if (errData?.code === "TOKEN_INVALID") {
//       // Call refresh token endpoint
//       const refreshResult = await baseQuery(
//         { url: "/vendor/refresh-token", method: "POST" },
//         api,
//         extraOptions
//       );

//       if (refreshResult.data) {
//         const newAccessToken = (refreshResult.data as any).accessToken;
//         // Update cookie for future requests
//         Cookies.set("accessToken", newAccessToken);

//         // Retry original request
//         result = await baseQuery(args, api, extraOptions);
//       } else {
//         // Refresh failed → clear access token
//         Cookies.remove("accessToken");
//       }
//     }
//   }

//   return result;
// };

// // Main API
// export const api = createApi({
//   reducerPath: "api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["Auth", "Product"],
//   endpoints: () => ({}),
// });

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const baseQuery = fetchBaseQuery({
  baseUrl: "/api",
  credentials: "include", // sends httpOnly refresh token automatically
  prepareHeaders: (headers) => {
    const token = Cookies.get("accessToken");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const baseQueryWithReauth: typeof baseQuery = async (
  args,
  api,
  extraOptions
) => {
  let result = await baseQuery(args, api, extraOptions);

  // Check 401 + TOKEN_INVALID
  if (result.error && result.error.status === 401) {
    const errData = result.error.data as { code?: string };
    if (errData?.code === "TOKEN_INVALID") {
      // Call refresh endpoint
      const refreshResult = await baseQuery(
        { url: "/vendor/refresh-token", method: "POST" },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const newAccessToken = (refreshResult.data as any).accessToken;
        Cookies.set("accessToken", newAccessToken);

        // Retry original request
        result = await baseQuery(args, api, extraOptions);
      } else {
        // Refresh failed → remove cookies + reset state
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
      }
    }
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth", "Product"],
  endpoints: () => ({}),
});

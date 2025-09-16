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

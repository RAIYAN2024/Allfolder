import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const baseQuery = fetchBaseQuery({
  baseUrl: "/api",
  credentials: "include", // ✅ refresh token cookie sent automatically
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

  if (result.error && result.error.status === 401) {
    const errData = result.error.data as { code?: string };

    // ✅ only retry if access token is invalid
    if (errData?.code === "TOKEN_INVALID") {
      const refreshResult = await baseQuery(
        { url: "/vendor/refresh-token", method: "POST" },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const newAccessToken = (refreshResult.data as any).accessToken;
        Cookies.set("accessToken", newAccessToken);
        // retry original request
        result = await baseQuery(args, api, extraOptions);
      } else {
        // ✅ refresh token also invalid/missing
        Cookies.remove("accessToken");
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

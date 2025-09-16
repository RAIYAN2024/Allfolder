// redux/api/bannerApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface BannerItem {
  _id: string;
  title: string;
  image: string;
  link: string;
}

export interface BannerResponse {
  success: boolean;
  banner: BannerItem[];
}

export const bannerApi = createApi({
  reducerPath: "bannerApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  keepUnusedDataFor: 300, // Keep cache for 5 minutes
  endpoints: (builder) => ({
    getBanner: builder.query<BannerResponse, void>({
      query: () => "/banner/slider",
      keepUnusedDataFor: 300, // Optional override
    }),
  }),
});

export const { useGetBannerQuery } = bannerApi;

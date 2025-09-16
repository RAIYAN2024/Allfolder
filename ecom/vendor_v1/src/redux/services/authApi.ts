// src/redux/services/authApi.ts
import { api } from "@/redux/services/api";
import {
  InfoFormData,
  InfoResponse,
  LoginRequest,
  LoginResponse,
  User,
  UserInfoResponse,
} from "@/types/auth";
export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Login mutation
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: "/vendor/login",
        method: "POST",
        body,
        invalidatesTags: ["Auth"],
      }),
    }),

    // Fetch user info using the access token
    getUserInfo: builder.query<User, void>({
      query: () => ({
        url: "/vendor/profile",
        method: "GET",
      }),
      transformResponse: (response: UserInfoResponse) => response.user,
      providesTags: ["Auth"],
    }),

    storeInfo: builder.mutation<InfoResponse, InfoFormData>({
      query: (body) => ({
        url: "/vendor/store-builder",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
  overrideExisting: true,
});

export const { useLoginMutation, useGetUserInfoQuery, useStoreInfoMutation } =
  authApi;

// redux/api/authApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  success: boolean;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface User {
  _id: string;
  vendor_id: string;
  store_id: string;
  store_name: { en: string; bn: string };
  vendor_name: string;
  email: string;
  phone: string;
  isApproved: boolean;
  isBlock: boolean;
  lastLogin: Date;
  createdAt: Date;
  updatedAt: Date;
  // Add more fields if your backend returns them
}

export interface UserInfoResponse {
  user: User;
}
export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4200/api/", // adjust base URL accordingly
    prepareHeaders: (headers) => {
      // Optionally read token from state if you're storing it
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/vendor/login",
        method: "POST",
        body: credentials,
      }),
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
    }),
    getUserInfo: builder.query<User, string>({
      query: (token) => ({
        url: "/vendor/profile",
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      transformResponse: (response: UserInfoResponse) => response.user,
    }),
    // You can add more auth endpoints here (register, forgotPassword, etc.)
  }),
});

export const { useLoginMutation, useLogoutMutation, useGetUserInfoQuery } =
  authApi;

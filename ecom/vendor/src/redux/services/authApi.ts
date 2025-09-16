import {
  SendOTPRequest,
  SendOTPResponse,
  SignupRequest,
  SignupResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  User,
  UserInfoResponse,
  LoginResponse,
  LoginRequest,
} from "@/types/auth";
import { api } from "./api";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    sendOTP: builder.mutation<SendOTPResponse, SendOTPRequest>({
      query: (body) => ({
        url: "/vendor/send-otp",
        method: "POST",
        body,
      }),
    }),
    verifyOTP: builder.mutation<VerifyOTPResponse, VerifyOTPRequest>({
      query: (body) => ({
        url: "/vendor/verify-otp",
        method: "POST",
        body,
      }),
    }),
    signup: builder.mutation<SignupResponse, SignupRequest>({
      query: (body) => ({
        url: "/vendor/signup",
        method: "POST",
        body,
      }),
    }),
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: "/vendor/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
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
  }),
  overrideExisting: true,
});

export const {
  useSignupMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLoginMutation,
  useGetUserInfoQuery,
} = authApi;

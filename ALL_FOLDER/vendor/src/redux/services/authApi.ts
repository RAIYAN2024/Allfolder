import { api } from "@/redux/services/api";
export interface LoginRequest {
  username: string;
  password: string;
}
export interface LoginResponse {
  accessToken: string;
  success: boolean;
}
export interface User {
  _id: string;
  vendor_id: string;
  store_id: string;
  store_name: { en: string; bn: string };
  vendor_name: string;
  email: string;
  mobile: string;
  vendor_type: string;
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

export interface SendOTPRequest {
  email: string;
}
export interface sendOTPResponse {
  success: boolean;
  message: string;
  messageKey: string;
}
export interface VerifyOTPRequest {
  email: string;
  code: string;
}
export interface VerifyOTPResponse {
  success: boolean;
  message: string;
  messageKey: string;
}

export interface SignupRequest {
  email: string;
  code: string;
  password: string;
  cpassword: string;
  store_name: {
    en: string;
    bn?: string;
  };
  vendor_name: string;
  mobile: string;
}

export interface SignupResponse {
  success: boolean;
  token: string;
}
export interface LogoutResponse {
  success: boolean;
}
export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
    sendOTP: build.mutation<sendOTPResponse, SendOTPRequest>({
      query: (body) => ({
        url: "/vendor/send-otp",
        method: "POST",
        body,
      }),
    }),
    verifyOTP: build.mutation<VerifyOTPResponse, VerifyOTPRequest>({
      query: (body) => ({
        url: "/vendor/verify-otp",
        method: "POST",
        body,
      }),
    }),

    signup: build.mutation<SignupResponse, SignupRequest>({
      query: (body) => ({
        url: "/vendor/signup",
        method: "POST",
        body,
        credentials: "include",
      }),
    }),
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: "/vendor/login",
        method: "POST",
        body,
        credentials: "include",
      }),
    }),
    logout: build.mutation<LogoutResponse, void>({
      query: () => ({
        url: "/vendor/logout",
        method: "POST",
      }),
    }),
    // Fetch user info using the access token
    getUserInfo: build.query<User, string>({
      query: (token) => ({
        url: "/vendor/profile",
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      transformResponse: (response: UserInfoResponse) => response.user,
    }),
  }),
  overrideExisting: true,
});

export const {
  useSendOTPMutation,
  useVerifyOTPMutation,
  useSignupMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetUserInfoQuery,
} = authApi;

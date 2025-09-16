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
  vendorId: string;
  shopId: string;
  storeName: { en: string; bn: string };
  storeURL: string;
  name: string;
  email: string;
  phone: string;
  vendorType: string;
  isApproved: boolean;
  isBlock: boolean;
  stepStatus: {
    email: string;
    address: string;
    idBank: string;
    product: string;
  };

  lastLogin: Date | any;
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
  storeName: {
    en: string;
    bn?: string;
  };
  name: string;
  phone: string;
}

export interface SignupResponse {
  success: boolean;
  token: string;
}
export interface LogoutResponse {
  success: boolean;
}

export interface InfoFormData {
  storeURL?: string;
  storeName: {
    en: string;
    bn: string;
  };
}

export interface InfoResponse {
  success: boolean;
  message: string;
  code: string;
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
      }),
      invalidatesTags: ["Auth"],
    }),
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: "/vendor/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    logout: build.mutation<LogoutResponse, void>({
      query: () => ({
        url: "/vendor/logout",
        method: "POST",
      }),
      //   invalidatesTags: ["Auth"],
    }),
    storeInfo: build.mutation<InfoResponse, InfoFormData>({
      query: (body) => ({
        url: "/vendor/store-builder",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),

    // Fetch user info using the access token
    getUserInfo: build.query<User, void>({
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
  useSendOTPMutation,
  useVerifyOTPMutation,
  useSignupMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetUserInfoQuery,
  useStoreInfoMutation,
} = authApi;

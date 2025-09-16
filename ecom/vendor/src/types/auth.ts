export interface SendOTPRequest {
  email: string;
}
export interface SendOTPResponse {
  success: boolean;
  code: string;
  message: string;
}
export interface VerifyOTPRequest {
  email: string;
  otp_code: number;
}
export interface VerifyOTPResponse {
  success: boolean;
  code: string;
  message: string;
}

export interface SignupRequest {
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  storeName: {
    en: string;
    bn?: string;
  };
  name: string;
  otp_code: string;
}
export interface SignupResponse {
  success: boolean;
  accessToken: string;
}
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  accessToken: string;
}

export interface User {
  _id: string;
  vendorId: string;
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
  shop: {
    shopId: string;
    storeName: { en: string; bn: string };
    storeURL: string;
  };
  // Add more fields if your backend returns them
}
export interface UserInfoResponse {
  user: User;
}

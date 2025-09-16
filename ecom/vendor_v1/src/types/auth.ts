// src/types/auth.ts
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

// schemas/loginSchema.ts
import { z } from "zod";
export const EmailSchema = z.object({
  email: z.string().min(1, "Required").email("Invalid Email"),
});

export const VerifyOTPSchema = z
  .object({
    code: z.string().min(6, "Must be 6 digits").max(6),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
export const StoreInfoSchema = z.object({
  storeName: z.string().min(3, "Store name too short").max(50),
  mobile: z.string().min(10, "Invalid phone number"),
  vendorName: z.string().min(3, "Name too short"),
});

export type EmailFormData = z.infer<typeof EmailSchema>;
export type VerifyOTPFormData = z.infer<typeof VerifyOTPSchema>;
export type StoreInfoFormData = z.infer<typeof StoreInfoSchema>;

export const SignupSchema = z
  .object({
    email: z.string().min(1, "Email is required").email("Invalid email"),
    otp: z.string().min(4, "OTP is too short"),
    password: z.string().min(6, "Password too short"),
    cpassword: z.string().min(6, "Confirm password required"),
    store_name: z.object({
      en: z.string().min(1, "store name required").max(50),
      bn: z.string().optional(),
    }),
    vendor_name: z.string().min(2, "Vendor name required"),
    mobile: z.string().min(10, "Mobile number required"),
  })
  .refine((data) => data.password === data.cpassword, {
    message: "Passwords do not match",
    path: ["cpassword"],
  });

export type SignupFormData = z.infer<typeof SignupSchema>;

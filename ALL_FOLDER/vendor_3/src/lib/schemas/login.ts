import { z } from "zod";

// Regex:
// - Email: standard pattern
// - BD phone: starts with 01 and followed by 9 digits (e.g., 01712345678)
export const loginSchema = z.object({
  username: z
    .string()
    .min(1, "required")
    .refine(
      (val) =>
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(val) ||
        /^01[3-9]\d{8}$/.test(val),
      {
        // message: "Must be a valid email or phone number",
        message: "invalid_username",
      }
    ),
  password: z.string().min(1, "required"),
  // .min(6, "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে"),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "required")
    .refine(
      (val) =>
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(val) ||
        /^01[3-9]\d{8}$/.test(val),
      {
        // message: "Must be a valid email or phone number",
        message: "invalid_username",
      }
    ),
});
export const newPassword = z
  .object({
    code: z.string().length(6, "otp_valid"),
    password: z
      .string()
      .min(8, "min_pass")
      .regex(/[0-9]/, "number_pass")
      .regex(/[^a-zA-Z0-9]/, "symbol_pass"),
    confirmPassword: z
      .string()
      .min(8, "min_pass")
      .regex(/[0-9]/, "number_pass")
      .regex(/[^a-zA-Z0-9]/, "symbol_pass"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "cpass",
  });
export type NewPasswordSchema = z.infer<typeof newPassword>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;

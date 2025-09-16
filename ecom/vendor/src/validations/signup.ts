import { z } from "zod";

export const SignupSchema = z
  .object({
    email: z.string().min(1, "email_required"),
    phone: z
      .string()
      .min(1, "phone_required")
      .regex(/^(?:\+?88)?01[3-9]\d{8}$/, "invalid_phone"),
    password: z
      .string()
      .regex(/[A-Za-z]/, "letter")
      .regex(/[0-9]/, "number")
      .regex(/[@#$%&*]/, "symbol")
      .min(8, "char"),

    confirmPassword: z
      .string()
      .regex(/[A-Za-z]/, "letter")
      .regex(/[0-9]/, "number")
      .regex(/[@#$%&*]/, "symbol")
      .min(8, "char"),

    storeName: z.object({
      en: z.string().min(1, "store_name_required"),
      bn: z.string().optional(),
    }),
    name: z.string().min(1, "name_required"),
    otp_code: z.string().min(6, "code_required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "confirmPassword",
  });

export type SignupForm = z.infer<typeof SignupSchema>;

// src/validations/login.ts
import { z } from "zod";

// Email validation
const emailSchema = z.string().email({ message: "InvalidEmail" });

// BD phone validation
const bdPhoneSchema = z.string().regex(/^(?:\+8801|01)[0-9]{9}$/, {
  message: "invalidPhone",
});

// Main schema
export const LoginSchema = z.object({
  username: z
    .string()
    .min(1, { message: "required" })
    .refine(
      (val) =>
        emailSchema.safeParse(val).success ||
        bdPhoneSchema.safeParse(val).success,
      {
        message: "invalidEmail",
      }
    ),
  password: z.string().min(1, { message: "required" }),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

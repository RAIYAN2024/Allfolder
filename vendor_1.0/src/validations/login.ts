// src/validations/login.ts
import { z } from "zod";

// Email validation
const emailSchema = z.string().email({ message: "InvalidEmail" });

// BD phone validation
const bdPhoneSchema = z.string().regex(/^(?:\+8801|01)[0-9]{9}$/, {
  message: "InvalidPhone",
});

// Main schema
export const LoginSchema = z.object({
  username: z
    .string()
    .min(1, { message: "Required" })
    .refine(
      (val) =>
        emailSchema.safeParse(val).success ||
        bdPhoneSchema.safeParse(val).success,
      {
        message: "InvalidEmail",
      }
    ),
  password: z.string().min(1, { message: "Required" }),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

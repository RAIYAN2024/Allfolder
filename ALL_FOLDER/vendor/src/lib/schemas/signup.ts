import { z } from "zod";
const passwordValidation = (val: string) =>
  val.length >= 8 && /\d/.test(val) && /[^a-zA-Z0-9]/.test(val);
export const SignupSchema = z
  .object({
    email: z.string().min(1, "Required").email({ message: "InvalidEmail" }),
    code: z.string().min(6, "OTP"),
    password: z.string().refine(passwordValidation, {
      message: "InvalidPassword",
    }),
    cpassword: z.string().refine(passwordValidation, {
      message: "InvalidPassword",
    }),
    store_name: z.object({
      en: z.string().min(1, "Required"),
      bn: z.string().optional(),
    }),
    vendor_name: z.string().min(1, "Required"),
    mobile: z.string().min(1, "Required"),
  })
  .refine((data) => data.password === data.cpassword, {
    message: "PasswordMatch",
    path: ["cpassword"],
  });

export type SignupFormData = z.infer<typeof SignupSchema>;

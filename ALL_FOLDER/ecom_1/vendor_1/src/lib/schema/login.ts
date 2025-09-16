import { z } from "zod";

const bangladeshPhoneRegex = /^(?:\+8801|01)[3-9]\d{8}$/;

const emailOrBdPhoneSchema = z.union([
  z.string().min(1, "required").email("invalid_email"),
  z.string().min(1, "required").regex(bangladeshPhoneRegex, "invalid_phone"),
]);

export const LoginSchema = z.object({
  username: emailOrBdPhoneSchema,
  password: z.string().min(1, "required"),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;

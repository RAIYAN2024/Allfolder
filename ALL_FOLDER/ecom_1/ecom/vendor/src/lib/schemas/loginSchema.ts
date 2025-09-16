// schemas/loginSchema.ts
import { z } from "zod";

export const LoginSchema = z.object({
  username: z.string().min(1, "Required").max(100),
  password: z.string().min(1, "Required"),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

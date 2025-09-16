import { z } from "zod";
export const ProductSchema = z.object({
  name: z.object({
    en: z.string().min(1, { message: "ফিল্ডের মান প্রয়োজন" }),
    bn: z.string().optional(),
  }),
  price: z.number().min(1, { message: "Required" }),
  category: z.string().min(1, { message: "Required" }),
  package_content: z.string().min(1, { message: "ফিল্ডের মান প্রয়োজন" }),
});
export type ProductFormData = z.infer<typeof ProductSchema>;

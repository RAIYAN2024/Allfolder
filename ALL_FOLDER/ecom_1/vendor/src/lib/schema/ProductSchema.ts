// schemas/productSchema.ts
import { z } from "zod";

export const productSchema = z.object({
  name: z.object({
    en: z.string().min(1, "ফিল্ডের মান প্রয়োজন"),
    bn: z.string().optional(),
  }),
  //   price: z.number().min(0.01, "Price must be at least 0.01"),
  //   special_price: z.number().min(0).optional().nullable(),
  category: z.string(),
  //   images: z.array(z.instanceof(File)).min(1, "At least one image is required"),
});

export type ProductData = z.infer<typeof productSchema>;

import { z } from "zod";
export const ProductSchema = z.object({
  name: z.object({
    en: z.string().min(1, "ফিল্ডের মান প্রয়োজন"),
    bn: z.string().optional(),
  }),
  category: z.string(),
  brand: z.string().min(1, "ফিল্ডের মান প্রয়োজন"),
  images: z
    .array(z.instanceof(File))
    .min(
      1,
      "ফিল্ডের মান প্রয়োজন, কোনও ছবি নেই. অনুগ্রহ করে অন্তত ১টি ছবি আপলোড করুন।"
    )
    .max(8, "You can upload up to 8 images only"),
});

export type ProductFormData = z.infer<typeof ProductSchema>;

import { z } from "zod";
export const publishSchema = z.object({
  name: z.object({
    en: z.string().min(1, "required"),
    bn: z.string().optional(),
  }),
  description: z.string().min(1),
  price: z.number().min(1),
  stock: z.number().min(1),
  variants: z.array(z.string().min(1)),
  brand: z.array(z.string()).min(1, "required"),
  Images: z
    .array(z.any())
    .min(1, "image_required")
    .max(8, "Maximum 8 images allowed"),
});

export type PublishFormData = z.infer<typeof publishSchema>;

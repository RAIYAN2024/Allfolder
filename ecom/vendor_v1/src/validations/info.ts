import { z } from "zod";
export const InfoSchema = z.object({
  storeURL: z.string().optional(),
  storeName: z.object({
    en: z.string().min(1, { message: "required" }),
    bn: z.string().min(1, { message: "required" }),
  }),
});
export type InfoFormData = z.infer<typeof InfoSchema>;

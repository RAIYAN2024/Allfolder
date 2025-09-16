"use server";
import { cookies } from "next/headers";
export const SetLocale = async (locale: string) => {
  (await cookies()).set("vendor_locale", locale);
};

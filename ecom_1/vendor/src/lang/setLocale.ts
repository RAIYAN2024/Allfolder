"use server";
import { cookies } from "next/headers";
export const setLocale = async (locale: string) => {
  const CookieStore = await cookies();
  CookieStore.set("vendor_locale", locale);
};

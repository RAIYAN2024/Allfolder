"use server";
import { cookies } from "next/headers";

export const setLocale = async (locale: string) => {
  const cookieStore = await cookies();
  const current = cookieStore.get("vendor_locale")?.value;
  if (current !== locale) {
    cookieStore.set("vendor_locale", locale, {
      path: "/", // Optional but recommended
      maxAge: 60 * 60 * 24 * 365, // 1 year
    });
  }
};

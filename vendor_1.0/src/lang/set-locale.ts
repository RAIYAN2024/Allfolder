"use server";
import { cookies } from "next/headers";
export const setLocale = async (locale: string) => {
  const cookiStore = await cookies();
  cookiStore.set("vendor_locale", locale);
};

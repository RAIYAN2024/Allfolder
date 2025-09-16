import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export const setLocale = async (locale: string) => {
  const CookieStore = await cookies();
  CookieStore.set("vendor_locale", locale);
};
export default getRequestConfig(async () => {
  // Static for now, we'll change this later
  const CookieStore = await cookies();
  const locale =
    CookieStore.get("vendor_locale")?.value || process.env.DEFAULT_LOCALE!;
  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default,
  };
});

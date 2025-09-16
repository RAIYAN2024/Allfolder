import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export const setLocale = async (locale: string) => {
  (await cookies()).set("vendor_locale", locale);
};
export default getRequestConfig(async () => {
  // Static for now, we'll change this later
  const locale = (await cookies()).get("vendor_locale")?.value || "bn-BD";
  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default,
  };
});

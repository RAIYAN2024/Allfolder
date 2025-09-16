import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  // Provide a static locale, fetch a user setting,
  // read from `cookies()`, `headers()`, etc.
  const cookieStore = await cookies();
  const locale = cookieStore.get("vendor_locale")?.value || "bn-BD";

  return {
    locale,
    messages: (await import(`../../languages/${locale}.json`)).default,
  };
});

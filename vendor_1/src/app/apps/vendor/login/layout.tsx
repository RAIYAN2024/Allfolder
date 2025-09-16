import { getLocale } from "next-intl/server";
import { ReactNode } from "react";
export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title: locale === "en-BD" ? "Login" : " লগইন",
  };
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

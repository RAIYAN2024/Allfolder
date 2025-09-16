import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Setting - Elight Vendor Center"
        : "সেটিং - Elight Vendor Center",
  };
};

export default function SettingLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

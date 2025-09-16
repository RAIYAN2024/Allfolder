import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Account Setting - Elight Vendor Center"
        : "অ্যাকাউন্ট সেটিং - Elight Vendor Center",
  };
};

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

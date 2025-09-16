import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Bank Account - Elight Vendor Center"
        : "ব্যাংক অ্যাকাউন্ট - Elight Vendor Center",
  };
};

export default function BankLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

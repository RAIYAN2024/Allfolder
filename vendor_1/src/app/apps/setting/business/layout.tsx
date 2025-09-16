import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Business Information- Elight Vendor Center"
        : "ব্যবসা তথ্য - Elight Vendor Center",
  };
};

export default function BusinessLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

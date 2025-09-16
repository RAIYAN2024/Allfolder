import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Vendor Profile - Elight Vendor Center"
        : "বিক্রেতা প্রোফাইল - Elight Vendor Center",
  };
};

export default function VendorLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

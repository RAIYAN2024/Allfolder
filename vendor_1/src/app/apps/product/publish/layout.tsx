import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Add Product - Elight Vendor Center"
        : "পণ্য যুক্ত করুন - Elight Vendor Center",
    // Araival
  };
};

export default function PublishLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

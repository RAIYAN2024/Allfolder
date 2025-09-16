import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Manage Products - Elight Vendor Center"
        : "পণ্য ম্যানেজ করুন - Elight Vendor Center",
  };
};

export default function PublishLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

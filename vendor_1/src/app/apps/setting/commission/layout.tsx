import { getLocale } from "next-intl/server";
import { ReactNode } from "react";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Commission - Elight Vendor Center"
        : "কমিশন - Elight Vendor Center",
  };
};

export default function CommissionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}

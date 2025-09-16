import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

export const generateMetadata = async (): Promise<Metadata> => {
  const locale = await getLocale();
  return {
    title: ` ${locale === "en-BD" ? "Add Product" : "পণ্য যুক্ত করুন"} - ${
      process.env.APP_NAME
    }`,
  };
};
export default function PublishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

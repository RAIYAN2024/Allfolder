import { getTranslations } from "next-intl/server";

export const generateMetadata = async () => {
  const t = await getTranslations("Product.Publish");
  return {
    title: t("Header_Title"),
  };
};
export default function PublishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

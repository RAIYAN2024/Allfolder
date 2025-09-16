import { getTranslations } from "next-intl/server";
export const generateMetadata = async () => {
  const t = await getTranslations("meta.Title");
  return {
    title: t("publish"),
  };
};
export default function PublishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

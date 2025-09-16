import { getTranslations } from "next-intl/server";

export const generateMetadata = async () => {
  const t = await getTranslations("meta.Title");
  return {
    title: t("profile"),
  };
};
export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

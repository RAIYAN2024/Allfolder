import { getTranslations } from "next-intl/server";

export const generateMetadata = async () => {
  const t = await getTranslations("meta.Title");
  return {
    title: t("account"),
  };
};
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

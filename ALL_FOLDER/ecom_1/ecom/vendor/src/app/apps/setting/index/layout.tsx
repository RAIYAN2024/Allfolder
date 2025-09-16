import { getTranslations } from "next-intl/server";
export const generateMetadata = async () => {
  const t = await getTranslations("meta.Title");
  return {
    title: t("settingTitle"),
  };
};
export default function SettingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

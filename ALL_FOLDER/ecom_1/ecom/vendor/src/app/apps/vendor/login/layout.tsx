import { getTranslations } from "next-intl/server";
export const generateMetadata = async () => {
  const t = await getTranslations("meta.Title");
  return {
    title: t("login"),
  };
};
export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

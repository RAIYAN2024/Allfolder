import { getTranslations } from "next-intl/server";
export const generateMetadata = async () => {
  const t = await getTranslations("meta.Title");
  return {
    title: t("signup"),
  };
};
export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

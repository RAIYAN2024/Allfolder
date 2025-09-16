import { getTranslations } from "next-intl/server";
export const generateMetadata = async () => {
  const t = await getTranslations("Vendor.Login");
  return {
    title: t("Header_Title"),
  };
};
export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

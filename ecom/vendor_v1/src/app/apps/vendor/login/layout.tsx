import { getLocale } from "next-intl/server";

export const generateMetadata = async () => {
  const locale = await getLocale();
  return {
    title:
      locale === "en-BD"
        ? "Elight Vendor Center | Login"
        : "Elight Vendor Center | লগইন",
  };
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

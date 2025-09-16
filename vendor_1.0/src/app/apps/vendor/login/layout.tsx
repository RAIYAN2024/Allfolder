import { ReactNode } from "react";
export const generateMetadata = async () => {
  return {
    title: "Elight Vendor Center | Login",
  };
};
export default function LoginLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

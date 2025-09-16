import { ReactNode } from "react";
export const generateMetadata = async () => {
  return {
    title: "Login",
  };
};
export default function LoginLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

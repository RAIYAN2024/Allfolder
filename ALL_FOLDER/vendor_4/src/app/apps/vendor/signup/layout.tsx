import { ReactNode } from "react";
export const generateMetadata = async () => {
  return {
    title: "Signup",
  };
};
export default function SignupLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

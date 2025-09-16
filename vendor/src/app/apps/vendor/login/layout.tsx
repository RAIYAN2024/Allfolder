export const generateMetadata = async () => {
  return {
    title: "Login",
  };
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

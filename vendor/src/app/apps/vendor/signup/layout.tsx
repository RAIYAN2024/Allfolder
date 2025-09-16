export const generateMetadata = async () => {
  return {
    title: "Signup",
  };
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

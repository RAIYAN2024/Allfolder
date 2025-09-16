export const generateMetadata = async () => {
  return {
    title: `Add Product - ${process.env.APP_NAME}`,
  };
};
export default function PublishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

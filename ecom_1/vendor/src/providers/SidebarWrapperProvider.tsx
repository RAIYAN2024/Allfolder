import { SidebarProvider } from "@/components/ui/sidebar";
import { useCookies } from "next-client-cookies";
export default function SidebarWrapperProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookies = useCookies();
  const defaultOpen = cookies.get("sidebar_state") === "true";
  return (
    <>
      <SidebarProvider defaultOpen={defaultOpen}>{children}</SidebarProvider>
    </>
  );
}

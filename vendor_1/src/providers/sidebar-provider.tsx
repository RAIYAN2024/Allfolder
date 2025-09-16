import { cookies } from "next/headers";
import { SidebarProvider } from "@/components/ui/sidebar";
export default async function SidebarProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookiStore = await cookies();
  const default_open = cookiStore.get("sidebar_state")?.value === "true";
  return (
    <SidebarProvider defaultOpen={default_open}>{children}</SidebarProvider>
  );
}

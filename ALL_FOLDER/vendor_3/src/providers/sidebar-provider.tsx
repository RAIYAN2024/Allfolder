"use client";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useCookies } from "next-client-cookies";
export const SidebarProviderWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const cookies = useCookies();
  const get = cookies.get("sidebar_state");
  const default_open = get === "true";
  return (
    <>
      <SidebarProvider defaultOpen={default_open}>{children}</SidebarProvider>
    </>
  );
};

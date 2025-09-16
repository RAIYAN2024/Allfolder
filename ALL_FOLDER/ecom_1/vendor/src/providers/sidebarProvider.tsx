"use client";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useCookies } from "next-client-cookies";
export function SidebarProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookies = useCookies();
  const state = cookies.get("sidebar_state");
  const defaultOpen = state === "true";
  return (
    <SidebarProvider defaultOpen={defaultOpen}>{children}</SidebarProvider>
  );
}

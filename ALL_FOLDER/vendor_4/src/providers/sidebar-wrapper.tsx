"use client";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useCookies } from "next-client-cookies";
import { ReactNode } from "react";
export default function SidebarWrapperProvider({
  children,
}: {
  children: ReactNode;
}) {
  const cookies = useCookies();
  const state = cookies.get("sidebar_state");
  const default_open = state === "true";
  return (
    <>
      <SidebarProvider defaultOpen={default_open}>{children}</SidebarProvider>
    </>
  );
}

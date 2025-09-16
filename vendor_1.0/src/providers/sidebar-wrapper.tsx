import { SidebarProvider } from "@/components/ui/sidebar";
import { ReactNode } from "react";
export const SidebarWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <SidebarProvider>{children}</SidebarProvider>
    </>
  );
};

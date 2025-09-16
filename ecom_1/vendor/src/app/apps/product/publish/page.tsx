"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import SidebarWrapperProvider from "@/providers/SidebarWrapperProvider";

export default function Publish() {
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2">
            <h1>Publish</h1>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

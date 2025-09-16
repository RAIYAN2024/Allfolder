"use client";
import { AppSidebar } from "@/components/app-sidebar";
import SidebarWrapperProvider from "@/providers/SidebarWrapperProvider";
import Demo from "./demo/page";
import { SidebarInset } from "@/components/ui/sidebar";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <Card>
            <CardContent></CardContent>
          </Card>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

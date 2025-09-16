import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Index() {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mr-4 md:ml-4 p-2"></div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}

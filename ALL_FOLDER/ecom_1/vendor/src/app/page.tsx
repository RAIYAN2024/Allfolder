"use client";
import { SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProviderWrapper } from "@/providers/sidebarProvider";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const title = "Rangpur's Sweet Treats: A Taste of Happiness";
  return (
    <SidebarProviderWrapper>
      <AppSidebar />
      <SidebarInset>
        <div className="xl:ml-3 xl:mr-3 md:ml-2 md:mr-2 p-2">
          <Card className="max-w-[526px] w-full border-none shadow-none py-3">
            <CardContent className="px-3 flex md:flex-row flex-col md:items-center  gap-2">
              <div className="flex-shrink-0">
                <img
                  src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                  className="size-20"
                />
              </div>
              <div
                className="flex-1 min-w-0 w-full break-all md:truncate"
                title={title}
              >
                <span className="md:text-xl/6 text-sm font-bold uppercase break-words">
                  {title}
                  {title.length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProviderWrapper>
  );
}

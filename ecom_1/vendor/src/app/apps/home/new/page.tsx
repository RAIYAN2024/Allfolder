"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import SidebarWrapperProvider from "@/providers/SidebarWrapperProvider";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Home() {
  const t = useTranslations("shop");
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2">
            <Card className="md:max-w-[560px] w-full">
              <CardContent className="px-4">
                <div className="flex md:flex-row flex-col md:items-center gap-3">
                  <div className="shrink-0">
                    <Image
                      src="/default_shop.png"
                      width={80}
                      height={80}
                      alt="default_shop"
                      priority
                    />
                  </div>
                  <h1 className="text-2xl font-bold uppercase md:truncate break-all">
                    {t("shop_name")}
                  </h1>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

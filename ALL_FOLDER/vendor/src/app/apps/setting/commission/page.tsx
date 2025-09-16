"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import SidebarWrapperProvider from "@/providers/sidebar-provider";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "antd";
import { Button } from "@/components/ui/button";

export default function Commission() {
  const t = useTranslations("Setting");
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mr-4 md:ml-4 p-2">
            <div className="breadcrumb mt-2.5 mb-4 space-y-2.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Commission.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">
                        {t("Commission.Breadcrumb.setting")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Commission.Breadcrumb.commission")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Commission.Breadcrumb.commission")}
              </h1>
            </div>

            <Card>
              <CardContent className="px-4">
                <div className="flex md:flex-row flex-col items-center justify-end gap-3">
                  <Input className="max-w-[298px] w-full" />
                  <Button size="sm">Reset</Button>
                  <Button size="sm">Seacrh</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

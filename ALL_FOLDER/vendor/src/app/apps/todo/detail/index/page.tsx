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
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Radio } from "antd";

export default function Index() {
  const t = useTranslations("Todo");
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <div className="breadcrumb mt-2.5 mb-4 space-y-2.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Index.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Index.Breadcrumb.business_setup")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Index.Breadcrumb.business_setup")}
              </h1>
            </div>
            <Card className="gap-1">
              <CardHeader className="px-4">
                <CardTitle className="text-xl font-semibold">
                  {t("Index.Tabs_1.Title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4">
                <Radio.Group defaultValue="1">
                  <Radio value="1">{t("Index.Tabs_1.Label.personal")}</Radio>
                  <Radio value="2">{t("Index.Tabs_1.Label.business")}</Radio>
                </Radio.Group>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

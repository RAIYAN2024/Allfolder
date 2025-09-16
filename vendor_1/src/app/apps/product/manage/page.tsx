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
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useTranslations } from "next-intl";
import Link from "next/link";
import ManageTabs from "@/components/manage-tabs";

export default function Manage() {
  const t = useTranslations("Product");
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4">
            <div className="breadcrumb mt-2.5 mb-4 space-y-2.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Manage.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Manage.Breadcrumb.manage")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Manage.Breadcrumb.manage")}
              </h1>
            </div>
            <ManageTabs />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}

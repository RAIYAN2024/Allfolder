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
export default function Bank() {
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
                      <Link href="/">{t("Bank.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">
                        {t("Bank.Breadcrumb.setting")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{t("Bank.Breadcrumb.bank")}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Bank.Breadcrumb.bank")}
              </h1>
            </div>

            <Card>
              <CardContent className="px-4">
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Bank.Label.account_name")}
                  </p>
                  <p className="text-sm"></p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Bank.Label.account_number")}
                  </p>
                  <p className="text-sm"></p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Bank.Label.bank_name")}
                  </p>
                  <p className="text-sm">N/A</p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Bank.Label.routing_number")}
                  </p>
                  <p className="text-sm"></p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">{t("Bank.Label.iban")}</p>
                  <p className="text-sm"></p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Bank.Label.branch_name")}
                  </p>
                  <p className="text-sm"></p>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

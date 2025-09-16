"use client";
import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { SidebarWrapper } from "@/providers/sidebar-wrapper";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { useTranslations } from "next-intl";
import Link from "next/link";
export default function Business() {
  const { data, isLoading } = useGetUserInfoQuery();
  const t = useTranslations("Setting");
  return (
    <>
      <SidebarWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <div className="breadcrumb mt-2.5 mb-4 space-y-2.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Business.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">
                        {t("Business.Breadcrumb.setting")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Business.Breadcrumb.business")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Business.Breadcrumb.business")}
              </h1>
            </div>
            <Card>
              <CardContent className="px-4">
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.vendor_type")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-20 w-full h-5" />
                  ) : (
                    <p className="text-sm">{data?.vendorType}</p>
                  )}{" "}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.legal_name")}
                  </p>
                  <p className="text-sm">null</p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.legal_form")}
                  </p>
                  <p className="text-sm">null</p>
                </div>
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.address")}
                  </p>
                  <p className="text-sm">null</p>
                </div>
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.city_town")}
                  </p>
                  <p className="text-sm">null</p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.country")}
                  </p>
                  <p className="text-sm">Bangladesh</p>
                </div>
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.person_charge_name")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-34 w-full h-5" />
                  ) : (
                    <p className="text-sm">{data?.name}</p>
                  )}{" "}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.business_register")}
                  </p>
                  <p className="text-sm">null</p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.upload_id")}
                  </p>
                  <p className="text-sm">null</p>
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Business.Label.id_number")}
                  </p>
                  <p className="text-sm">null</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapper>
    </>
  );
}

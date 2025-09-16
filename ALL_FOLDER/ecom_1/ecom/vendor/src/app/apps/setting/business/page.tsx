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
import SidbearProviderWrapper from "@/providers/SidebarProviderWrapper";
import { useGetUserInfoQuery } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import { useTranslations } from "next-intl";
import Link from "next/link";
export default function Business() {
  const cookies = useCookies();
  const token = cookies.get("token");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  const t = useTranslations("Setting");
  return (
    <>
      <SidbearProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4">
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
                  <p className="text-sm">{data?.vendor_type}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidbearProviderWrapper>
    </>
  );
}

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
import SidebarWrapperProvider from "@/providers/sidebar-provider";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { useCookies } from "next-client-cookies";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function Account() {
  const cookies = useCookies();
  const token = cookies.get("accessToken");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  const t = useTranslations("Setting");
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
                      <Link href="/">
                        {t("Account_Setting.Breadcrumb.home")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">
                        {t("Account_Setting.Breadcrumb.setting")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Account_Setting.Breadcrumb.account_setting")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Account_Setting.Breadcrumb.account_setting")}
              </h1>
            </div>

            <Card>
              <CardContent className="px-4">
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Account_Setting.Label.login_email")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-44 w-full h-5" />
                  ) : (
                    <p className="text-sm">{data?.email}</p>
                  )}
                </div>
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Account_Setting.Label.login_phone")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-36 w-full h-5" />
                  ) : (
                    <p className="text-sm">+88{data?.mobile}</p>
                  )}
                </div>
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="text-sm font-[500]">
                    {t("Account_Setting.Label.password")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-24 w-full h-5" />
                  ) : (
                    <p className="text-sm">******</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

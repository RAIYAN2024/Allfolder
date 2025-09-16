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
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useMomentFormat } from "@/utils/momentFormat";
export default function VendorProfile() {
  const locale = useLocale();
  const { data, isLoading } = useGetUserInfoQuery();
  const t = useTranslations("Setting");
  const momentFormat = useMomentFormat();
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <div className="breadcrumb mt-2.5 mb-4 space-y-2.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Profile.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">
                        {t("Profile.Breadcrumb.setting")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Profile.Breadcrumb.profile")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Profile.Breadcrumb.profile")}
              </h1>
            </div>
            <Card>
              <CardContent className="px-4">
                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.vendor_id")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-24 w-full h-5" />
                  ) : (
                    <p className="text-sm">{data?.vendor_id}</p>
                  )}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.vendor_name")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-36 w-full h-5" />
                  ) : (
                    <p className="text-sm">{data?.vendor_name}</p>
                  )}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.email")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-44 w-full h-5" />
                  ) : (
                    <p className="text-sm">{data?.email}</p>
                  )}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.phone")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-36 w-full h-5" />
                  ) : (
                    <p className="text-sm">+88{data?.mobile}</p>
                  )}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.store_name")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-36 w-full h-5" />
                  ) : (
                    <p className="text-sm">
                      {
                        data?.store_name[
                          locale.split("-")[0] as keyof typeof data.store_name
                        ]
                      }
                    </p>
                  )}
                </div>

                <div className="space-y-3 flex flex-col mb-5">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.approval_status")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-36 w-full h-5" />
                  ) : (
                    <p
                      className={clsx("text-sm", {
                        "text-green-500": data?.isApproved,
                        "text-red-500": !data?.isApproved,
                      })}
                    >
                      {data?.isApproved ? "Approved" : "Not Approved"}
                    </p>
                  )}
                </div>

                <div className="space-y-3 flex flex-col">
                  <p className="font-[500] text-sm">
                    {t("Profile.Label.join_date")}
                  </p>
                  {isLoading ? (
                    <Skeleton className="max-w-36 w-full h-5" />
                  ) : (
                    <p>{momentFormat(data?.createdAt).format("LL")}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}

"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Copy, ExternalLink, Menu } from "lucide-react";

import Link from "next/link";
import Image from "next/image";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useLocale, useTranslations } from "next-intl";
import SettingSection from "@/components/setting-section";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { useCookies } from "next-client-cookies";
import { Tooltip } from "antd";
import SidebarWrapperProvider from "@/providers/sidebar-provider";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { useEffect } from "react";

const CardSkleton = () => (
  <Card className="bg-white mb-5 py-3">
    <CardContent className="px-4">
      <div className="flex md:items-center justify-start md:flex-row flex-col md:space-y-0 space-y-3 space-x-4">
        <Skeleton className="w-20 h-20 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 max-w-64 w-full" />
          <Skeleton className="h-4 max-w-48 w-full" />
          <Skeleton className="h-4 max-w-74 w-full" />
        </div>
      </div>
    </CardContent>
  </Card>
);
export default function Setting() {
  const locale = useLocale();
  const t = useTranslations("Setting");
  const { copy, isCopied } = useCopyToClipboard();
  const cookies = useCookies();
  const token = cookies.get("accessToken");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  useEffect(() => {
    if (!isLoading && data) {
      cookies.set("data", JSON.stringify(data));
    }
  }, [isLoading, data, token]);
  const Data = cookies.get("data");
  const UserData = Data ? JSON.parse(Data) : null;
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <Card className="py-3 md:hidden block sticky top-2 border">
              <CardContent className="px-4">
                <SidebarTrigger />
              </CardContent>
            </Card>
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
                      {t("Index.Breadcrumb.setting")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Index.Breadcrumb.setting")}
              </h1>
            </div>
            <span>{UserData?.store_name[locale.split("-")[0]]}</span>
            {isLoading ? (
              <CardSkleton />
            ) : (
              <Card className="border-none shadow-none mb-5 py-3">
                <CardContent className="px-4">
                  <div className="flex items-start flex-col md:flex-row space-x-3 sm:space-x-4 md:space-y-0 space-y-2">
                    <div className="flex-shrink-0">
                      <div className="size-20 rounded-full border">
                        <Image
                          width={80}
                          height={80}
                          priority
                          src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                          alt=""
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 w-full">
                      <p className="font-semibold md:text-xl sm:text-md text-sm uppercase md:truncate breack-all mb-2">
                        {
                          data?.store_name[
                            locale.split("-")[0] as keyof typeof data.store_name
                          ]
                        }
                      </p>

                      <div className="flex items-center justify-start min-h-[1.25rem]">
                        <p className="text-sm  truncate mr-2">
                          {t("Index.Label.vendor_id")}:{" "}
                          <span> {data?.vendor_id}</span>
                        </p>
                        <Tooltip
                          placement="topRight"
                          title={isCopied ? "Copied!" : "Copy Vendor ID"}
                        >
                          <button
                            className="w-4 h-4 text-gray-400 hover:text-gray-600 flex-shrink-0 focus:outline-none cursor-pointer "
                            type="button"
                            aria-label="copy"
                            onClick={() => copy(data?.vendor_id!)}
                          >
                            {isCopied ? (
                              <Check
                                className="w-4 h-4 text-green-500"
                                aria-hidden="true"
                              />
                            ) : (
                              <>
                                {" "}
                                <Copy className="w-4 h-4" aria-hidden="true" />
                              </>
                            )}
                          </button>
                        </Tooltip>
                      </div>

                      <div className="flex items-center justify-start min-h-[1.25rem]">
                        <p className="text-sm  truncate mr-2">
                          {t("Index.Label.store_url")}:{" "}
                          <span>{`https://www.elight.com.bd/shop/${data?.store_id}`}</span>
                        </p>
                        <Link
                          href={`https://www.elight.com.bd/shop/${data?.store_id}`}
                          target="_blank"
                          className="w-4 h-4 text-gray-400 hover:text-gray-600 flex-shrink-0 focus:outline-none "
                          type="button"
                          aria-label="external"
                        >
                          <ExternalLink
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            <SettingSection isLoading={isLoading} />
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

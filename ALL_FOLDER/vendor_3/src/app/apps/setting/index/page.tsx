"use client";
import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import { SidebarProviderWrapper } from "@/providers/sidebar-provider";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { useGetUserInfoQuery } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import Image from "next/image";
export default function SettingPage() {
  const cookies = useCookies();
  const token = cookies.get("token");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  return (
    <>
      <SidebarProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <div className="breadcrumb mb-3 space-y-2 5 mt-2 5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">Home</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbPage>Setting</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-2xl font-bold">Setting</h1>
            </div>
            <Card className="border-none shadow-none py-3">
              <CardContent className="px-4">
                <div className="flex justify-start md:items-center flex-col md:flex-row items-start gap-2">
                  <div className="shrink-0">
                    {isLoading ? (
                      <div className="w-[80px] h-[80px] bg-gray-200 animate-pulse rounded-full" />
                    ) : (
                      <Image
                        src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                        width={80}
                        height={80}
                        alt="Store Icon"
                        className="rounded"
                        priority
                      />
                    )}
                  </div>

                  <div className="flex flex-col space-y-1">
                    {isLoading ? (
                      <>
                        <div className="h-6 w-40 bg-gray-200 animate-pulse rounded" />
                        <div className="h-5 w-32 bg-gray-200 animate-pulse rounded" />
                        <div className="h-5 w-64 bg-gray-200 animate-pulse rounded" />
                      </>
                    ) : (
                      <>
                        <span className="text-xl font-semibold">
                          {data?.store_name?.en}
                        </span>
                        <span>Vendor ID: {data?.vendor_id}</span>
                        <span>
                          Store URL: https://www.elight.com.bd/shop/
                          {data?.store_id}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProviderWrapper>
    </>
  );
}

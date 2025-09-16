"use client";
import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import { SidebarProviderWrapper } from "@/providers/sidebar-provider";
import { useGetUserInfoQuery } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
export default function VendorProfile() {
  const cookies = useCookies();
  const token = cookies.get("token");
  const { data } = useGetUserInfoQuery(token!);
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
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">Setting</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Vendor Profile</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-2xl font-bold">Vendor Profile</h1>
            </div>
            <Card className="border-none shadow-none py-3">
              <CardContent>
                <div className="mb-4 space-y-2">
                  <p className="text-sm font-[500]">VendorID</p>
                  <p>{data?.vendor_id}</p>
                </div>

                <div className="mb-4 space-y-2">
                  <p className="text-sm font-[500]">Vendor Name</p>
                  <p>{data?.vendor_name}</p>
                </div>

                <div className="mb-4 space-y-2">
                  <p className="text-sm font-[500]">Email</p>
                  <p className="break-all">{data?.email}</p>
                </div>
                <div className="mb-4 space-y-2">
                  <p className="text-sm font-[500]">Mobile Number</p>
                  <p>{data?.phone}</p>
                </div>

                <div className="mb-4 space-y-2">
                  <p className="text-sm font-[500]">Store Name</p>
                  <p>{data?.store_name?.en}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProviderWrapper>
    </>
  );
}

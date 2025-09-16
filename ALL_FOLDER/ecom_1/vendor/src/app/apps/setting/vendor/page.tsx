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
import { SidebarProviderWrapper } from "@/providers/sidebarProvider";
import Link from "next/link";

export default function VendorPage() {
  return (
    <>
      <SidebarProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="xl:ml-3 xl:mr-3 md:ml-2 md:mr-2 p-2">
            <div className="breadcrumb mt-2 space-y-1.5 mb-3">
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
              <h1 className="text-2xl font-semibold">Vendor Profile</h1>
            </div>
          </div>
        </SidebarInset>
      </SidebarProviderWrapper>
    </>
  );
}

"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { SidebarWrapper } from "@/providers/sidebar-wrapper";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { useLocale } from "next-intl";
import Image from "next/image";
export default function Home() {
  const { data: user, isLoading } = useGetUserInfoQuery();
  const locale = useLocale();
  return (
    <>
      <SidebarWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <Card className="gap-1 max-w-xl w-full">
              <CardContent className="px-5">
                <div className="flex flex-col md:flex-row md:items-center items-start md:gap-2 gap-5">
                  <div className="shrink-0">
                    {isLoading ? (
                      <Skeleton className="size-20 rounded-full" />
                    ) : (
                      <Image
                        src="/default_shop.png"
                        height={80}
                        width={80}
                        priority
                        alt="default_shop"
                        className="rounded-full size-20"
                      />
                    )}
                  </div>
                  {isLoading ? (
                    <Skeleton className="h-7 w-full" />
                  ) : (
                    <div className="">
                      <span className="text-xl font-bold">
                        {user?.storeName?.[locale.split("-")[0] as "en" | "bn"]}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapper>
    </>
  );
}

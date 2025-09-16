"use client";
import { AppSidebar } from "@/components/app-sidebar";
import ReportsPage from "@/components/repots";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { Check } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const locale = useLocale();
  const { data: user, isLoading } = useGetUserInfoQuery();
  const storeName = user?.storeName[locale.split("-")[0] as "en" | "bn"];
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="mt-2 md:mr-4 md:ml-4 p-2">
            <Card className="lg:max-w-xl w-full">
              <CardContent className="px-4">
                <div className="flex flex-col md:flex-row gap-2 md:items-center items-start">
                  <Link href="/site/profile/info" className="shrink relative">
                    {isLoading ? (
                      <Skeleton className="size-20 rounded-full" />
                    ) : (
                      <Image
                        src="/default_shop.png"
                        alt="Shop"
                        width={80}
                        height={80}
                        className="rounded-full size-20"
                        priority
                      />
                    )}

                    <div className="absolute h-3 w-3 top-15 border right-0 bg-green-500 rounded-full p-1"></div>
                    <div className="absolute h-3 w-3 top-15 border right-0 bg-green-500 rounded-full p-1 animate-ping"></div>
                    <div className="absolute h-3 w-3 top-15 border right-0 bg-green-500 rounded-full p-1 animate-pulse"></div>
                  </Link>
                  {isLoading ? (
                    <Skeleton className="w-full h-7 " />
                  ) : (
                    <Link
                      href="/site/profile/info"
                      className="text-lg font-bold uppercase md:truncate"
                      title={storeName?.toUpperCase()}
                    >
                      {storeName}
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>

            <ReportsPage />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}

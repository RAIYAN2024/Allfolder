"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useGetUserInfoQuery } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "next-intl";
import SidbearProviderWrapper from "@/providers/SidebarProviderWrapper";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
const CardSkleton = () => (
  <Card className="py-3 max-w-[520px] w-full">
    <CardContent className="px-4">
      <div className="flex items-start md:items-center flex-col md:flex-row space-x-3 sm:space-x-4 md:space-y-0 space-y-2">
        <div className="flex-shrink-0">
          <Skeleton className="size-20 rounded-full" />
        </div>
        <div className="flex-1 min-w-0 w-full">
          <Skeleton className="w-44 h-5" />
        </div>
      </div>
    </CardContent>
  </Card>
);
export default function Home() {
  const locale = useLocale();
  const cookies = useCookies();
  const token = cookies.get("token");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  return (
    <>
      <SidbearProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            {isLoading ? (
              <CardSkleton />
            ) : (
              <Card className="py-3 max-w-[520px] w-full">
                <CardContent className="px-4">
                  <div className="flex items-start md:items-center flex-col md:flex-row space-x-3 sm:space-x-4 md:space-y-0 space-y-2">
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
                      <p className="font-semibold md:text-xl sm:text-md text-sm uppercase md:truncate breack-all">
                        {
                          data?.store_name[
                            locale.split("-")[0] as keyof typeof data.store_name
                          ]
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Button asChild className="mt-20">
              <Link href={"/apps/setting/index"}>Setting</Link>
            </Button>
          </div>
        </SidebarInset>
      </SidbearProviderWrapper>
    </>
  );
}

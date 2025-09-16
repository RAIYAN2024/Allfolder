"use client";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import StepStatus from "@/components/step-status";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "next-intl";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
export default function Home() {
  const { data, isLoading } = useGetUserInfoQuery();
  const locale = useLocale();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="md:ml-4 md:mr-4 mt-2.5 p-2">
          <Card className="max-w-screen-sm sm:w-full mb-4">
            <CardContent className="px-4">
              <div className="flex flex-col md:flex-row gap-2 md:items-center">
                <div className="shrink-0 relative">
                  {isLoading ? (
                    <Skeleton className="size-20 rounded-full" />
                  ) : (
                    <>
                      <Image
                        src="/shop (1).png"
                        width={2500}
                        height={2500}
                        priority
                        alt=""
                        className="size-20  rounded-full"
                      />
                    </>
                  )}
                </div>
                {isLoading ? (
                  <Skeleton className="w-full h-7" />
                ) : (
                  <p
                    className="text-2xl font-bold uppercase truncate"
                    title={
                      data?.store_name?.[locale.split("-")[0] as "en" | "bn"]
                    }
                  >
                    {data?.store_name?.[locale.split("-")[0] as "en" | "bn"]}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
          {/*todo card*/}
          <StepStatus data={data} isLoading={isLoading} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

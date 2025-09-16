"use client";
import { AppSidebar } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SidebarWrapperProvider from "@/providers/sidebar-provider";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { Check, CheckCircleIcon } from "lucide-react";
import { useCookies } from "next-client-cookies";
import { useLocale } from "next-intl";
import Image from "next/image";
function CardSkleton() {
  return (
    <>
      <Card className="py-3 max-w-[600px] w-full">
        <CardContent className="px-4">
          <div className="flex flex-col md:flex-row md:items-center items-start md:gap-2 gap-4">
            <div className="shrink-0">
              <Skeleton className="size-20 rounded-full" />
            </div>
            <Skeleton className=" w-full h-5" />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
export default function Home() {
  const cookies = useCookies();
  const locale = useLocale();
  const token = cookies.get("accessToken");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            {isLoading ? (
              <CardSkleton />
            ) : (
              <Card className="py-3 max-w-[600px] w-full">
                <CardContent className="px-4">
                  <div className="flex flex-col md:flex-row md:items-center items-start md:gap-2 gap-4">
                    <div className="shrink-0">
                      <Image
                        src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                        alt=""
                        width={80}
                        height={80}
                        priority
                        quality={100}
                        className="border rounded-full object-cover"
                      />
                    </div>
                    <p
                      className="md:text-xl text-md font-semibold break-all md:truncate"
                      title={
                        data?.store_name[
                          locale.split("-")[0] as keyof typeof data.store_name
                        ]
                      }
                    >
                      {
                        data?.store_name[
                          locale.split("-")[0] as keyof typeof data.store_name
                        ]
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
            <Card className="mt-5">
              <CardContent>
                <Tabs defaultValue="email">
                  <TabsList>
                    <TabsTrigger value="email">
                      Email{" "}
                      {data?.email && (
                        <>
                          <Check />
                        </>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="address">Address</TabsTrigger>
                    <TabsTrigger value="id_bank">ID Bank</TabsTrigger>
                    <TabsTrigger value="product">Product</TabsTrigger>
                  </TabsList>
                  <TabsContent value="email">
                    <div className=" px-2 flex items-center bg-[#D8F3DE] w-[208px] text-md gap-1 rounded-md mt-2">
                      <CheckCircleIcon size={15} />
                      <span>Email Added Successfull</span>
                    </div>
                  </TabsContent>

                  <TabsContent value="address">
                    <div>Add a pick-up address</div>
                    <Button>Add</Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import SidebarWrapperProvider from "@/providers/sidebar-wrapper";
import { Box } from "lucide-react";
import { cookies } from "next/headers";
import Image from "next/image";
export default async function Home() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const res = await fetch("http://localhost:4500/api/vendor/profile", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const data = await res.json();
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className=""></div>
          <div className="md:ml-4 md:mr-4 p-2">
            <Card className="max-w-[560px] w-full">
              <CardContent>
                <div className="flex md:flex-row flex-col md:items-center items-start gap-2">
                  <div className="shirnk-0">
                    <Image
                      src="/default_store.png"
                      width={2500}
                      height={2500}
                      alt="default_store.png"
                      className="rounded-full size-20 border"
                      priority
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="text-xl font-bold">
                      {data?.user.store_name?.en}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 2xl:grid-cols-4 lg:grid-cols-3 gap-2 mt-20">
              <Card>
                <CardContent className="px-2">
                  <div className="flex flex-col">
                    <div className="flex flex-row">
                      <div className="flex-none w-2/3 max-w-full px-3">
                        <div>
                          <p className="mb-0 font-sans font-semibold leading-normal text-sm">
                            মোট পণ্য
                          </p>
                          <h5 className="mb-0 font-bold">
                            100000000
                            {/* <span className="leading-normal text-sm font-weight-bolder text-lime-500">
                          +55%
                        </span> */}
                          </h5>
                        </div>
                      </div>
                      <div className="px-3 text-right basis-1/3">
                        <div className="inline-flex justify-center items-center w-12 h-12 text-center rounded-full bg-gradient-to-tl from-slate-700 to-gray-500">
                          <Box className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="px-2">
                  <div className="flex flex-col">
                    <div className="flex flex-row">
                      <div className="flex-none w-2/3 max-w-full px-3">
                        <div>
                          <p className="mb-0 font-sans font-semibold leading-normal text-sm">
                            মোট অর্ডার
                          </p>
                          <h5 className="mb-0 font-bold">
                            10
                            {/* <span className="leading-normal text-sm font-weight-bolder text-lime-500">
                          +55%
                        </span> */}
                          </h5>
                        </div>
                      </div>
                      <div className="px-3 text-right basis-1/3">
                        <div className="inline-flex justify-center items-center w-12 h-12 text-center rounded-full bg-gradient-to-tl from-slate-700 to-gray-500">
                          <Box className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="px-2">
                  <div className="flex flex-col">
                    <div className="flex flex-row">
                      <div className="flex-none w-2/3 max-w-full px-3">
                        <div>
                          <p className="mb-0 font-sans font-semibold leading-normal text-sm">
                            পেন্ডিং অর্ডার
                          </p>
                          <h5 className="mb-0 font-bold">
                            53
                            {/* <span className="leading-normal text-sm font-weight-bolder text-lime-500">
                          +55%
                        </span> */}
                          </h5>
                        </div>
                      </div>
                      <div className="px-3 text-right basis-1/3">
                        <div className="inline-flex justify-center items-center w-12 h-12 text-center rounded-full bg-gradient-to-tl from-slate-700 to-gray-500">
                          <Box className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="px-2">
                  <div className="flex flex-col">
                    <div className="flex flex-row">
                      <div className="flex-none w-2/3 max-w-full px-3">
                        <div>
                          <p className="mb-0 font-sans font-semibold leading-normal text-sm">
                            বাতিল অর্ডার
                          </p>
                          <h5 className="mb-0 font-bold">
                            5
                            {/* <span className="leading-normal text-sm font-weight-bolder text-lime-500">
                          +55%
                        </span> */}
                          </h5>
                        </div>
                      </div>
                      <div className="px-3 text-right basis-1/3">
                        <div className="inline-flex justify-center items-center w-12 h-12 text-center rounded-full bg-gradient-to-tl from-slate-700 to-gray-500">
                          <Box className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-20">
              <Card>
                <CardContent></CardContent>
              </Card>
            </div>
          </div>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}

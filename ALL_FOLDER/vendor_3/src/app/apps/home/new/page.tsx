import { cookies } from "next/headers";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProviderWrapper } from "@/providers/sidebar-provider";
import Image from "next/image";
export default async function HomePage() {
  const CookiStore = await cookies();
  const token = CookiStore.get("token")?.value;
  const res = await axios.get(`http://localhost:4200/api/vendor/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = res.data.user;
  return (
    <>
      <SidebarProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <Card className="border-none shadow-none max-w-[550px] w-full py-3">
              <CardContent className="px-4">
                <div className="flex items-center justify-start gap-2">
                  <div className="flex-shrink-0">
                    <Image
                      src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                      width={80}
                      height={80}
                      alt="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                      priority
                    />
                  </div>
                  <div className="truncate">
                    <span className="font-bold fonts-sans text-xl">
                      {data.store_name.en}
                    </span>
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

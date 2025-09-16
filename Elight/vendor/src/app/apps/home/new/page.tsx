"use client";
import AuthHeader from "@/components/auth-header";
import { Button } from "@/components/ui/button";
import Cookies from "js-cookie";
import {
  useGetUserInfoQuery,
  useLogoutMutation,
} from "@/redux/services/authApi";
import { api } from "@/redux/services/api";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
export default function Home() {
  const { data, isLoading } = useGetUserInfoQuery();
  const [logout] = useLogoutMutation();
  const locale = useLocale();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      const res = await logout().unwrap();
      console.log(res);
      if (res.success) {
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        api.util.resetApiState();
        router.push("/apps/vendor/login");
      }
    } catch (error) {}
  };
  return (
    <>
      <AuthHeader />
      <div className="container  p-2 mx-auto">
        <Card className="max-w-[560px]">
          <CardContent>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="shrink-0">
                {isLoading ? (
                  <Skeleton className="size-20 rounded-full" />
                ) : (
                  <Image
                    src="/default_shop.png"
                    width={2500}
                    height={2500}
                    className="size-20 rounded-full"
                    alt="default_shop"
                    priority
                  />
                )}
              </div>

              {isLoading ? (
                <Skeleton className="h-5  w-full" />
              ) : (
                <span className="text-2xl font-bold">
                  {data?.storeName?.[locale.split("-")[0] as "en" | "bn"]}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
        <Button onClick={handleLogout} variant="destructive" className="mt-20">
          Logout
        </Button>
      </div>
    </>
  );
}

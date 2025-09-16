"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import { useLocale } from "next-intl";
import Image from "next/image";
import Cookies from "js-cookie";
export default function Home() {
  const { data } = useGetUserInfoQuery();
  const locale = useLocale();
  const title = data?.shop?.storeName?.[locale.split("-")[0] as "en" | "bn"];
  return (
    <>
      <div className="md:mx-4 p-2">
        <Card className="lg:max-w-[600px] w-full">
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <div className="shrink-0">
                <Image
                  src="/default_shop.png"
                  width={80}
                  height={80}
                  alt=""
                  priority
                />
              </div>
              <div className="flex flex-col">
                <p
                  className="md:text-xl font-bold md:truncate break-words"
                  title={title?.toUpperCase() || "ELIGHT"}
                >
                  {title?.toUpperCase()}
                </p>
                <p className="text-sm font-medium text-gray-500 truncate">
                  {data?.shop?.storeURL}
                  {Cookies.get("refreshToken") || "1"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

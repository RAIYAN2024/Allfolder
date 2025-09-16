"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
import StepStatus from "@/components/step-status";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "next-intl";

const StepSkeleton = () => (
  <>
    {/* Mobile */}
    <div className="flex flex-col space-y-4 sm:hidden">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between animate-pulse"
        >
          <div className="flex items-center space-x-3">
            <div className="h-6 w-6 rounded-full bg-gray-200" />
            <div className="h-6 w-24 rounded-md bg-gray-200" />
          </div>
          <div className="ml-4">
            <ChevronRight className="text-gray-300 w-4 h-4" />
          </div>
        </div>
      ))}
    </div>

    {/* Desktop */}
    <div className="hidden sm:flex items-center justify-between animate-pulse">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="h-8 w-8 rounded-full bg-gray-200" />
            <div className="h-5 w-28 rounded bg-gray-200" />
          </div>
          <div className="mx-2 sm:mx-4 md:mx-6 lg:mx-8">
            <ChevronRight className="text-gray-300 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          </div>
        </div>
      ))}
    </div>
  </>
);

export default function Home() {
  interface IStep {
    id: number;
    title: string;
    icon: any;
    path: string;
    status: string;
  }
  interface IStepConfig {
    key: "email" | "address" | "idBank" | "product";
    title: string;
    path: string;
    icon: any;
  }
  const stepConfig: IStepConfig[] = [
    { key: "email", title: "ইমেইল", path: "/apps/setting/account", icon: Mail },
    { key: "address", title: "ঠিকানা", path: "/address", icon: MapPin },
    { key: "idBank", title: "আইডি ব্যাংক", path: "/idBank", icon: Building2 },
    { key: "product", title: "পণ্য", path: "/product", icon: ShoppingBag },
  ];
  const router = useRouter();
  const [steps, setSteps] = useState<IStep[]>([]);
  const { data, isLoading } = useGetUserInfoQuery();
  const locale = useLocale();
  useEffect(() => {
    if (data?.stepStatus) {
      const dynamicSteps = stepConfig.map((step, index) => ({
        id: index + 1,
        title: step.title,
        path: step.path,
        icon: step.icon,
        status: data.stepStatus?.[step.key] ?? "pending",
      }));
      setSteps(dynamicSteps);
    }
  }, [data]);

  const handleStepClick = (path: string) => {
    router.push(path);
  };
  return (
    <div className=" mt-2.5 p-2">
      <Card className="max-w-screen-sm sm:w-full mb-4">
        <CardContent className="px-4">
          <div className="flex flex-col md:flex-row gap-2 md:items-center">
            <div className="shrink-0">
              {isLoading ? (
                <Skeleton className="size-20 rounded-full" />
              ) : (
                <Image
                  src="/shop (1).png"
                  width={2500}
                  height={2500}
                  priority
                  alt=""
                  className="size-20  rounded-full"
                />
              )}
            </div>
            {isLoading ? (
              <Skeleton className="w-full h-5" />
            ) : (
              <p
                className="text-2xl font-bold uppercase truncate"
                title={data?.store_name?.[locale.split("-")[0] as "en" | "bn"]}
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
  );
}

// "use client";
// import { Card, CardContent } from "@/components/ui/card";
// import { useGetUserInfoQuery } from "@/redux/services/authApi";
// import { useLocale } from "next-intl";
// import Image from "next/image";

// export default function Home() {
//   const { data: vendor } = useGetUserInfoQuery();
//   const locale = useLocale();
//   const title = vendor?.storeName?.[locale.split("-")[0] as "en" | "bn"];

//   return (
//     <>
//       <div className="md:mr-4 md:ml-4 p-2">
//         <Card className="w-full lg:max-w-[560px] md:max-w-[560px]">
//           <CardContent className="px-4 flex flex-col md:flex-row md:items-center items-start gap-2">
//             <div className="shrink-0">
//               <Image
//                 src="/default_shop.png"
//                 width={80}
//                 height={80}
//                 alt="default_shop"
//                 priority
//               />
//             </div>
//             <p
//               className="text-lg font-bold uppercase md:truncate break-all"
//               title={title?.toUpperCase()}
//             >
//               {title?.toUpperCase()}
//             </p>
//           </CardContent>
//         </Card>
//       </div>
//     </>
//   );
// }

"use client";
import { Card, CardContent } from "@/components/ui/card";
import {
  useGetUserInfoQuery,
  useLogoutMutation,
} from "@/redux/services/authApi";
import { useLocale } from "next-intl";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SkeletonCard = () => {
  return (
    <Card className="w-full lg:max-w-[560px]">
      <CardContent className="px-4 flex flex-col md:flex-row md:items-center items-start gap-2">
        <div className="shrink-0">
          <Skeleton className="h-[80px] w-[80px] rounded-full" />
        </div>
        <Skeleton className="h-7 w-full" />
      </CardContent>
    </Card>
  );
};

export default function Home() {
  const { data: vendor, isLoading, isFetching } = useGetUserInfoQuery();
  const locale = useLocale();
  const title = vendor?.storeName?.[locale.split("-")[0] as "en" | "bn"];

  // if (isLoading || isFetching) {
  //   return;
  // }
  const router = useRouter();
  const [logout] = useLogoutMutation();
  const handleLogout = async () => {
    const res = await logout().unwrap();
    if (res.success) {
      router.replace("/apps/vendor/login");
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    }
  };
  return (
    <>
      <div className="md:mr-4 md:ml-4 p-2">
        {/* <div className="flex justify-between lg:flex-row flex-col gap-4">
          {isLoading || isFetching ? (
            <SkeletonCard />
          ) : (
            <Card className="w-full lg:max-w-[560px]">
              <CardContent className="px-4 flex flex-col md:flex-row md:items-center items-start gap-2">
                <div className="shrink-0">
                  <Image
                    src="/default_shop.png"
                    width={80}
                    height={80}
                    alt="default_shop"
                    priority
                  />
                </div>
                <p
                  className="text-lg font-bold uppercase md:truncate break-all"
                  title={title?.toUpperCase()}
                >
                  {title?.toUpperCase()}
                </p>
              </CardContent>
            </Card>
          )}

          {isLoading || isFetching ? (
            <SkeletonCard />
          ) : (
            <Card className="w-full lg:max-w-[560px]">
              <CardContent className="px-4 flex flex-col md:flex-row md:items-center items-start gap-2">
                <div className="shrink-0">
                  <Image
                    src="/default_shop.png"
                    width={80}
                    height={80}
                    alt="default_shop"
                    priority
                  />
                </div>
                <p
                  className="text-lg font-bold uppercase md:truncate break-all"
                  title={title?.toUpperCase()}
                >
                  {title?.toUpperCase()}
                </p>
              </CardContent>
            </Card>
          )}
        </div> */}

        {isLoading || isFetching ? (
          <SkeletonCard />
        ) : (
          <Card className="w-full lg:max-w-[560px]">
            <CardContent className="px-4 flex flex-col md:flex-row md:items-center items-start gap-2">
              <Link href="/site/profile/info" className="shrink-0">
                <Image
                  src="/default_shop.png"
                  width={80}
                  height={80}
                  alt="default_shop"
                  priority
                />
              </Link>
              <Link
                href="/site/profile/info"
                className="text-lg font-bold uppercase md:truncate break-all"
                title={title?.toUpperCase()}
              >
                {title?.toUpperCase()}
              </Link>
            </CardContent>
          </Card>
        )}

        <div className="mt-5">
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      </div>
    </>
  );
}

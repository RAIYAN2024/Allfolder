// "use client";
// import { User } from "@/redux/services/authApi";
// import {
//   Building2,
//   Check,
//   ChevronRight,
//   Mail,
//   MapPin,
//   ShoppingBag,
// } from "lucide-react";
// import { useEffect, useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
// import { useLocale } from "next-intl";
// import { useRouter } from "next/navigation";
// import { Skeleton } from "./ui/skeleton";
// interface IStep {
//   id: number;
//   title: { en: string; bn: string };
//   icon: any;
//   path: string;
//   status: string;
// }
// interface IData {
//   isLoading: boolean;
//   data?: User;
// }
// interface IStepConfig {
//   key: "email" | "address" | "idBank" | "product";
//   title: { en: string; bn: string };
//   path: string;
//   icon: any;
// }
// const stepConfig: IStepConfig[] = [
//   {
//     key: "email",
//     title: { en: "ইমেইল", bn: "ইমেইল" },
//     path: "/apps/setting/account",
//     icon: Mail,
//   },
//   {
//     key: "address",
//     title: { en: "ঠিকানা", bn: "ঠিকানা" },
//     path: "/address",
//     icon: MapPin,
//   },
//   {
//     key: "idBank",
//     title: { en: "আইডি ব্যাংক", bn: "আইডি ব্যাংক" },
//     path: "/idBank",
//     icon: Building2,
//   },
//   {
//     key: "product",
//     title: { en: "পণ্য", bn: "পণ্য" },
//     path: "/product",
//     icon: ShoppingBag,
//   },
// ];
// export default function StepStatus({ data, isLoading }: IData) {
//   const [steps, setSteps] = useState<IStep[]>([]);
//   const locale = useLocale();
//   useEffect(() => {
//     if (data?.stepStatus) {
//       const dynamicSteps = stepConfig.map((step, index) => ({
//         id: index + 1,
//         title: step.title,
//         path: step.path,
//         icon: step.icon,
//         status: data.stepStatus?.[step.key] ?? "pending",
//       }));
//       setSteps(dynamicSteps);
//     }
//   }, [data]);
//   const router = useRouter();
//   const handleStepClick = (path: string) => {
//     router.push(path);
//   };
//   if (isLoading) {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle className="text-xl sm:text-2xl lg:text-3xl">
//             <Skeleton className="h-9 w-32" />
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           {/* Mobile Skeleton */}
//           <div className="flex flex-col space-y-4 sm:hidden">
//             {[1, 2, 3, 4].map((id) => (
//               <div key={id} className="flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <Skeleton className="h-5 w-5 rounded-full" />
//                   <div className="flex items-center space-x-2">
//                     <Skeleton className="h-5 w-5 rounded-full" />
//                     <Skeleton className="h-6 w-24" />
//                   </div>
//                 </div>
//                 <Skeleton className="h-4 w-4 rounded-full" />
//               </div>
//             ))}
//           </div>

//           {/* Desktop Skeleton */}
//           <div className="hidden sm:flex items-center justify-between">
//             {[1, 2, 3, 4].map((id) => (
//               <div key={id} className="flex items-center">
//                 <div className="flex items-center space-x-2">
//                   <Skeleton className="h-6 w-6 rounded-full" />
//                   <Skeleton className="h-5 w-20" />
//                 </div>
//                 {/* {id < 5 && (
//                   <div className="mx-4">
//                     <Skeleton className="h-4 w-4 rounded-full" />
//                   </div>
//                 )} */}
//               </div>
//             ))}
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }
//   return (
//     <>
//       <Card className="w-full!">
//         <CardHeader>
//           <CardTitle className="text-xl sm:text-2xl lg:text-3xl">
//             করণীয়
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           {/* Mobile Layout - Vertical */}
//           <div className="flex flex-col space-y-4 sm:hidden">
//             {steps.map((step, index) => (
//               <div key={step.id} className="flex items-center justify-between">
//                 <div
//                   className="flex items-center space-x-3 cursor-pointer"
//                   onClick={() => handleStepClick(step.path)}
//                 >
//                   <span className="text-base font-medium text-gray-700 min-w-[20px]">
//                     {step.id}.
//                   </span>
//                   <div className="flex items-center space-x-2">
//                     {step.status === "completed" ? (
//                       <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
//                         <Check className="w-3 h-3 text-white" />
//                       </div>
//                     ) : (
//                       <step.icon className="w-5 h-5 text-gray-600" />
//                     )}

//                     {isLoading && !data ? (
//                       <Skeleton className="w-16 h-4" />
//                     ) : (
//                       <span className="text-base font-medium text-gray-900">
//                         {step.title[locale.split("-")[0] as "en" | "bn"]}
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 {/* {index < steps.length - 1 && ( */}
//                 <div className="ml-4">
//                   <ChevronRight className="text-gray-400 w-4 h-4" />
//                 </div>
//                 {/* )} */}
//               </div>
//             ))}
//           </div>

//           {/* Tablet and Desktop Layout - Horizontal */}
//           <div className="hidden sm:flex items-center justify-between">
//             {steps.map((step, index) => (
//               <div
//                 key={step.id}
//                 className="flex items-center cursor-pointer"
//                 onClick={() => handleStepClick(step.path)}
//               >
//                 <div className="flex items-center space-x-2 sm:space-x-3 ">
//                   <div className="flex items-center space-x-1 sm:space-x-2">
//                     <span className="text-sm sm:text-base md:text-lg font-medium text-gray-700">
//                       {step.id}.
//                     </span>

//                     <div className="flex items-center space-x-1 sm:space-x-2">
//                       {step.status === "completed" ? (
//                         <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-green-500 rounded-full flex items-center justify-center">
//                           <Check className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 text-white" />
//                         </div>
//                       ) : (
//                         <step.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
//                       )}

//                       {isLoading ? "Loading...." : ""}
//                       <span className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-gray-900 whitespace-nowrap">
//                         {step.title[locale.split("-")[0] as "en" | "bn"]}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* {index < steps.length - 1 && ( */}
//                 <div className="mx-2 sm:mx-4 md:mx-6 lg:mx-8">
//                   <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-gray-400" />
//                 </div>
//                 {/* )} */}
//               </div>
//             ))}
//           </div>
//         </CardContent>
//       </Card>
//     </>
//   );
// }

"use client";
import { User } from "@/redux/services/authApi";
import {
  Building2,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { FcApproval } from "react-icons/fc";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { Skeleton } from "./ui/skeleton";

interface IStep {
  id: number;
  title: { en: string; bn: string };
  icon: any;
  path: string;
  status: string;
}

interface IData {
  isLoading: boolean;
  data?: User;
}

interface IStepConfig {
  key: "email" | "address" | "idBank" | "product";
  title: { en: string; bn: string };
  path: string;
  icon: any;
}

const stepConfig: IStepConfig[] = [
  {
    key: "email",
    title: { en: "ইমেইল", bn: "ইমেইল" },
    path: "/apps/setting/account",
    icon: Mail,
  },
  {
    key: "address",
    title: { en: "ঠিকানা", bn: "ঠিকানা" },
    path: "/address",
    icon: MapPin,
  },
  {
    key: "idBank",
    title: { en: "আইডি ব্যাংক", bn: "আইডি ব্যাংক" },
    path: "/idBank",
    icon: Building2,
  },
  {
    key: "product",
    title: { en: "পণ্য", bn: "পণ্য" },
    path: "/apps/product/publish",

    icon: ShoppingBag,
  },
];

const StepSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl lg:text-3xl">
          <Skeleton className="h-10 w-32" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1  xl:grid-cols-4 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-center xl:justify-center">
              <div className="flex items-center space-x-2 cursor-pointer  xl:w-auto w-full">
                <Skeleton className="h-6 w-6 rounded-full" />
                <Skeleton className="w-26 h-6" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default function StepStatus({ data, isLoading }: IData) {
  const [steps, setSteps] = useState<IStep[]>([]);
  const locale = useLocale();
  const router = useRouter();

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
    } else {
      setSteps([]);
    }
  }, [data]);

  const allCompleted =
    !isLoading &&
    steps.length > 0 &&
    steps.every((step) => step.status === "completed");

  if (allCompleted) return null;

  if (isLoading) {
    return <StepSkeleton />;
  }

  const handleStepClick = (path: string) => {
    router.push(path);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl lg:text-3xl">
          করণীয়
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 xl:grid-cols-4 md:grid-cols-2 gap-5">
          {steps.map((step) => (
            <div key={step.id} className="flex items-center xl:justify-center">
              <div
                className="flex items-center space-x-2 cursor-pointer xl:w-auto w-full"
                onClick={() => handleStepClick(step.path)}
              >
                {step.status === "completed" ? (
                  <FcApproval className="h-6 w-6 rounded-full" />
                ) : (
                  <step.icon className="h-6 w-6" />
                )}
                <span className="text-sm sm:text-base lg:text-lg font-bold">
                  {step.title[locale.split("-")[0] as "en" | "bn"]}
                </span>
                <ChevronRight className="h-4 w-4 ml-auto xl:ml-4 " />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

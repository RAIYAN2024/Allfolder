"use client";

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useGetUserInfoQuery } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import { useLocale } from "next-intl";
import { setLocale } from "@/hooks/setLocale";
import clsx from "clsx";
import { Skeleton } from "./ui/skeleton";
import { useRouter } from "next/navigation";
const NavUserSkleton = () => (
  <>
    <Skeleton className="h-8 w-8 rounded-full" />
    <div className="grid flex-1 text-left text-sm space-y-1 group-data-[collapsible=icon]:hidden">
      <Skeleton className="w-18 h-4" />
      <Skeleton className="w-24 h-4" />
    </div>
  </>
);
export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const { isMobile, state } = useSidebar();
  const router = useRouter();
  const locale = useLocale();
  const cookies = useCookies();
  const token = cookies.get("token");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  const handleLocale = (locale: string) => {
    setTimeout(() => {
      setLocale(locale);
    }, 150);
  };
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              title={
                data?.store_name[
                  locale.split("-")[0] as keyof typeof data.store_name
                ]
              }
            >
              {isLoading ? (
                <NavUserSkleton />
              ) : (
                <>
                  <Avatar className="h-8 w-8 rounded-full">
                    <AvatarImage
                      src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                      alt={user.name}
                    />
                    <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                  </Avatar>
                  {/* leading-tight */}
                  <div className="grid flex-1 text-left text-sm ">
                    <span className="truncate font-medium">
                      {
                        data?.store_name[
                          locale.split("-")[0] as keyof typeof data.store_name
                        ]
                      }
                    </span>
                    <span className="truncate text-xs">{data?.email}</span>
                  </div>
                </>
              )}
              <ChevronsUpDown
                className={clsx(
                  "ml-auto size-4 group-data-[collapsible=icon]:hidden",
                  { hidden: isLoading }
                )}
              />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={state === "collapsed" ? 10 : 12}
          >
            {/* <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-full">
                  <AvatarImage
                    src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                    alt={user.name}
                  />
                  <AvatarFallback className="rounded-lg">VC</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span
                    className="truncate font-medium"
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
                  </span>
                  <span className="truncate text-xs">{data?.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator /> */}
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <BadgeCheck />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                Notifications
              </DropdownMenuItem>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Languages</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent
                    className="rounded p-0 py-1"
                    sideOffset={6}
                  >
                    <DropdownMenuItem
                      onClick={() => handleLocale("en-BD")}
                      className={clsx("rounded-none cursor-pointer", {
                        "bg-accent": locale === "en-BD",
                      })}
                      title="English"
                    >
                      English
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleLocale("bn-BD")}
                      className={clsx("rounded-none cursor-pointer", {
                        "bg-accent": locale === "bn-BD",
                      })}
                      title="Bengali"
                    >
                      Bengali
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-rose-400!"
              onClick={() => {
                setTimeout(() => {
                  router.push("/apps/vendor/login");
                  cookies.remove("token");
                }, 250);
              }}
            >
              <LogOut className="text-rose-400!" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

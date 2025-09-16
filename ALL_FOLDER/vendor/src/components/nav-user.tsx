"use client";
import { ChevronsUpDown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  useGetUserInfoQuery,
  useLogoutMutation,
} from "@/redux/services/authApi";
import { useCookies } from "next-client-cookies";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { DropdownMenuPortal } from "@radix-ui/react-dropdown-menu";
import { SetLocale } from "@/lang/setLocale";
import clsx from "clsx";

export function NavUser() {
  const t = useTranslations("");
  const { isMobile, state } = useSidebar();
  const cookies = useCookies();
  const token = cookies.get("accessToken");
  const { data, isLoading } = useGetUserInfoQuery(token!);
  const [logout] = useLogoutMutation();
  const locale = useLocale();
  const router = useRouter();

  const handleLocale = (locale: string) => {
    setTimeout(() => {
      SetLocale(locale);
    }, 200);
  };

  const handleLogout = async () => {
    const res = await logout().unwrap();
    if (res.success) {
      cookies.remove("accessToken");
      router.push("/apps/vendor/login");
    }
  };
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className=" text-slate-800! group-data-[collapsible=icon]:mx-2"
            >
              <Avatar className="h-8 w-8 rounded-full">
                <AvatarImage src={""} alt={data?.vendor_name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {
                    data?.store_name[
                      locale.split("-")[0] as keyof typeof data.store_name
                    ]
                  }
                </span>
                <span className="truncate text-xs">{data?.vendor_name}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={state === "expanded" ? 14 : 8}
          >
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => router.push("/apps/setting/index")}
                title={t("Sidebar.NavFooter.profile")}
              >
                {t("Sidebar.NavFooter.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push("/apps/setting/account")}
                title={t("Sidebar.NavFooter.account_setting")}
              >
                {t("Sidebar.NavFooter.account_setting")}
              </DropdownMenuItem>
              <DropdownMenuItem title={t("Sidebar.NavFooter.chat_setting")}>
                {t("Sidebar.NavFooter.chat_setting")}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className="cursor-pointer">
                  {locale === "en-BD" ? "English" : "বাংলা"}
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent sideOffset={10} className="rounded">
                    <DropdownMenuItem
                      onClick={() => handleLocale("en-BD")}
                      title="English"
                      className={clsx("cursor-pointer")}
                    >
                      English
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleLocale("bn-BD")}
                      title="বাংলা"
                      className={clsx("cursor-pointer")}
                    >
                      বাংলা
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-red-500 hover:text-red-500!"
              onClick={handleLogout}
            >
              {t("Sidebar.NavFooter.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

"use client";

import { ChevronRight, ChevronsUpDown } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useLocale, useTranslations } from "next-intl";
import { DropdownMenuSub } from "@radix-ui/react-dropdown-menu";
import { SetLocale } from "@/lang/setLocale";
import { useLogoutMutation } from "@/redux/services/authApi";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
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
  const t = useTranslations("Sidebar");
  const [logout] = useLogoutMutation();
  const locale = useLocale();
  const router = useRouter();
  const handleLocale = (locale: string) => {
    setTimeout(() => {
      SetLocale(locale);
    }, 250);
  };

  const handleLogout = async () => {
    const res = await logout().unwrap();
    if (res.success) {
      setTimeout(() => {
        router.push("/apps/vendor/login");
        Cookies.remove("accessToken", { path: "/" });
        Cookies.remove("refreshToken", { path: "/" });
      }, 400);
    }
  };
  return (
    <SidebarMenu className="cursor-pointer">
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              aria-disabled
              size="lg"
              className="data-[state=open]:text-sidebar-accent-foreground group-data-[collapsible=icon]:mx-2"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              {/* <ChevronsUpDown className="ml-auto size-4" /> */}
              <ChevronRight className="ml-auto" size={2} />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={state === "collapsed" ? 5 : 12}
          >
            <DropdownMenuGroup>
              <DropdownMenuItem
                title={t("NavFooter.profile")}
                onClick={() => router.push("/apps/setting/vendor")}
              >
                {t("NavFooter.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem
                title={t("NavFooter.account_setting")}
                onClick={() => router.push("/apps/setting/index")}
              >
                {t("NavFooter.account_setting")}
              </DropdownMenuItem>
              <DropdownMenuItem title={t("NavFooter.chat_setting")}>
                {t("NavFooter.chat_setting")}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  {locale === "en-BD" ? "English" : "বাংলা"}
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent sideOffset={8}>
                    <DropdownMenuItem
                      onClick={() => handleLocale("en-BD")}
                      title="English"
                    >
                      English
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleLocale("bn-BD")}
                      title="বাংলা"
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
              title={t("NavFooter.logout")}
              onClick={handleLogout}
            >
              {t("NavFooter.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

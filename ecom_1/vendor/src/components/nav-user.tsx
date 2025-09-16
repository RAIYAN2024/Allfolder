"use client";

import { ChevronsUpDown } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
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
import { setLocale } from "@/lang/setLocale";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const locale = useLocale();
  const t = useTranslations("Sidebar");
  const router = useRouter();
  const { isMobile, state } = useSidebar();
  const handleLocale = (locale: string) => {
    setTimeout(() => {
      setLocale(locale);
    }, 500);
  };
  const handleNavigation = (path: string) => {
    setTimeout(() => {
      router.push(path);
    }, 500);
  };
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={state === "collapsed" ? 8 : 12}
          >
            <DropdownMenuGroup>
              <DropdownMenuItem
                title={t("Footer.profile")}
                onClick={() => handleNavigation("/apps/setting/profile")}
              >
                {t("Footer.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem
                title={t("Footer.account_settings")}
                onClick={() =>
                  handleNavigation("/apps/setting/account-settings")
                }
              >
                {t("Footer.account_settings")}
              </DropdownMenuItem>
              <DropdownMenuItem
                title={t("Footer.chat_settings")}
                onClick={() => handleNavigation("/apps/setting/chat-settings")}
              >
                {t("Footer.chat_settings")}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  {locale === "en-BD" ? "English" : "বাংলা"}
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent className="rounded" sideOffset={6}>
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
              className="text-rose-400!"
              title={t("Footer.logout")}
            >
              {t("Footer.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

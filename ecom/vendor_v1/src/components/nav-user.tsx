"use client";

import { ChevronsUpDown } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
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
import { useLocale, useTranslations } from "next-intl";
import { DropdownMenuPortal } from "@radix-ui/react-dropdown-menu";
import { useRouter } from "next/navigation";
import { setLocale } from "@/lang/setLocale";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const t = useTranslations("Sidebar");
  const locale = useLocale();
  const { isMobile, state } = useSidebar();
  const router = useRouter();
  const LocaleChange = (locale: string) => {
    setTimeout(() => {
      setLocale(locale);
    }, 500);
    router.refresh();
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
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={state === "expanded" ? 14 : 12}
          >
            <DropdownMenuGroup>
              <DropdownMenuItem
                className="cursor-pointer"
                title={t("NavFooter.profile")}
              >
                {t("NavFooter.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                title={t("NavFooter.account_setting")}
              >
                {t("NavFooter.account_setting")}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                title={t("NavFooter.chat_setting")}
              >
                {t("NavFooter.chat_setting")}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  {locale === "en-BD" ? "English" : "বাংলা"}
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent sideOffset={8}>
                    <DropdownMenuItem
                      onClick={() => LocaleChange("en-BD")}
                      title="English"
                      className="cursor-pointer"
                    >
                      English
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => LocaleChange("bn-BD")}
                      title="বাংলা"
                      className="cursor-pointer"
                    >
                      বাংলা
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer text-red-500 hover:text-red-500!"
              title={t("NavFooter.logout")}
            >
              {t("NavFooter.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

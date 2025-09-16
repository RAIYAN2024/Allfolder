"use client";
import { ChevronRight, Settings2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "./ui/sidebar";
import { DropdownMenuGroup } from "@radix-ui/react-dropdown-menu";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
export default function NavFooter() {
  const t = useTranslations("Sidebar");
  const { isMobile, state } = useSidebar();
  const router = useRouter();
  const locale = useLocale();
  const handleLocale = (lang: string) => {
    setTimeout(() => {
      Cookies.set("vendor_locale", lang);
      router.refresh();
    }, 150);
  };
  return (
    <>
      {/* <SidebarGroup className="mx-2"> */}
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                // size="lg"
                className="group-data-[collapsible=icon]:mx-1 select-none! text-gray-400 data-[state=open]:text-slate-950!"
                aria-label="setting"
              >
                <i>
                  <Settings2 size={21} />
                </i>
                <span className="group-data-[collapsible=icon]:hidden">
                  {t("NavFooter.settings")}
                </span>
                <ChevronRight className="ml-auto group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side={isMobile ? "bottom" : "right"}
              align="end"
              className={clsx("min-w-56 rounded-xs")}
              sideOffset={state === "expanded" ? 12 : 6}
            >
              <DropdownMenuLabel>{t("NavFooter.my_account")}</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className="rounded-none cursor-pointer"
                  title={t("NavFooter.profile")}
                >
                  {t("NavFooter.profile")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="rounded-none cursor-pointer"
                  title={t("NavFooter.account_setting")}
                >
                  {t("NavFooter.account_setting")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="rounded-none cursor-pointer"
                  title={t("NavFooter.chat_setting")}
                >
                  {t("NavFooter.chat_setting")}
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="rounded-none cursor-pointer">
                    {locale === "en-BD" ? "English" : "বাংলা"}
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent
                      alignOffset={-4}
                      sideOffset={7}
                      className={clsx("rounded-xs")}
                    >
                      <DropdownMenuItem
                        className={clsx("rounded-none cursor-pointer", {
                          "bg-accent": locale === "en-BD",
                        })}
                        onClick={() => handleLocale("en-BD")}
                        title="English"
                      >
                        English
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className={clsx("rounded-none cursor-pointer", {
                          "bg-accent": locale === "bn-BD",
                        })}
                        onClick={() => handleLocale("bn-BD")}
                        title="বাংলা"
                      >
                        বাংলা
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuItem
                  className="text-rose-400 hover:text-rose-400! rounded-none cursor-pointer"
                  title={t("NavFooter.logout")}
                  onClick={() => router.push("/apps/vendor/login")}
                >
                  {t("NavFooter.logout")}
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
      {/* </SidebarGroup> */}
    </>
  );
}

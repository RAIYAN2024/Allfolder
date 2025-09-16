"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { BiSolidShoppingBagAlt } from "react-icons/bi";
import { MdReviews } from "react-icons/md";
import { RiMegaphoneFill } from "react-icons/ri";
import { MdOutlineInsights } from "react-icons/md";
import { SiSololearn } from "react-icons/si";
import { FaStore } from "react-icons/fa";
import { FaWallet } from "react-icons/fa6";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { BiSolidUserAccount } from "react-icons/bi";
import NavMain from "./nav-main";
import { useMemo } from "react";
import NavHeader from "./nav-header";
import { NavUser } from "./nav-user";
// import NavHeader from "./nav-header";
// import NavFooter from "./nav-footer";
const getNavMain = (
  pathname: string,
  t: ReturnType<typeof useTranslations>
) => {
  const isActivePath = (paths: string[]) => {
    return paths.some((path) => pathname.startsWith(path));
  };
  return [
    {
      title: t("Title.products"),
      path: "/apps/product",
      icon: BiSolidShoppingBagAlt,
      items: [
        {
          title: t("Sub_Title.products.manage"),
          path: "/apps/product/manage",
          isActive: isActivePath(["/apps/product/manage"]),
          external: false,
        },
        {
          title: t("Sub_Title.products.add"),
          path: "/apps/product/publish",
          isActive: isActivePath(["/apps/product/publish"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.orders"),
      path: "#",
      icon: MdReviews,
      items: [
        {
          title: t("Sub_Title.orders.orders"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
        {
          title: t("Sub_Title.orders.returns"),
          path: "/#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
        {
          title: t("Sub_Title.orders.reviews"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.marketing"),
      path: "#",
      icon: RiMegaphoneFill,
      items: [
        {
          title: t("Sub_Title.marketing.campaign"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
        {
          title: t("Sub_Title.marketing.flash_sales"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.data_insight"),
      path: "#",
      icon: MdOutlineInsights,
      items: [
        {
          title: t("Sub_Title.data_insight.account_health"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.learn_grow"),
      path: "#",
      icon: SiSololearn,
      items: [
        {
          title: t("Sub_Title.learn_grow.academy"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.store"),
      path: "#",
      icon: FaStore,
      items: [
        {
          title: t("Sub_Title.store.store_settings"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.finance"),
      path: "#",
      icon: FaWallet,
      items: [
        {
          title: t("Sub_Title.finance.my_income"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.support"),
      path: "#",
      icon: BsFillQuestionCircleFill,
      items: [
        {
          title: t("Sub_Title.support.help_center"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
        {
          title: t("Sub_Title.support.live_chat"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },

    {
      title: t("Title.my_account"),
      path: "/apps/setting",
      icon: BiSolidUserAccount,
      items: [
        {
          title: t("Sub_Title.my_account.settings"),
          path: "/apps/setting/index",
          isActive: isActivePath([
            "/apps/setting/index",
            "/apps/setting/vendor",
            "/apps/setting/business",
            "/apps/setting/bank",
          ]),
          external: false,
        },
        {
          title: t("Sub_Title.my_account.account_settings"),
          path: "/apps/setting/account",
          isActive: isActivePath(["/apps/setting/account"]),
          external: false,
        },
        {
          title: t("Sub_Title.my_account.chat_settings"),
          path: "#",
          isActive: isActivePath(["/#"]),
          external: false,
        },
      ],
    },
  ];
};
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const router = useRouter();
  const navMain = useMemo(() => getNavMain(pathname, t), [pathname, t]);
  return (
    <>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader
          className="py-3 mt-2 cursor-pointer"
          onClick={() => router.push("/")}
        >
          <NavHeader />
        </SidebarHeader>
        <SidebarContent>
          {navMain.map((item, i) => (
            <NavMain item={item} key={i} />
          ))}
        </SidebarContent>
        <SidebarRail />
        <SidebarFooter>
          <NavUser />
        </SidebarFooter>
      </Sidebar>
    </>
  );
}

"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { BiSolidShoppingBagAlt } from "react-icons/bi";
import { MdReviews } from "react-icons/md";
import { RiMegaphoneFill } from "react-icons/ri";
import { MdOutlineInsights } from "react-icons/md";
import { SiSololearn } from "react-icons/si";
import { FaStore } from "react-icons/fa";
import { FaWallet } from "react-icons/fa6";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { BiSolidUserAccount } from "react-icons/bi";
import { SiKhanacademy } from "react-icons/si";
import { BsClipboardDataFill } from "react-icons/bs";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";
import NavHeader from "./nav-header";

//sidebar items//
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
      icon: BsClipboardDataFill,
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
      icon: SiKhanacademy,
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
            "/apps/setting/commission",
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

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: BiSolidShoppingBagAlt,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const router = useRouter();
  const navMain = useMemo(() => getNavMain(pathname, t), [pathname, t]);
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader
        className="py-3 cursor-pointer"
        onClick={() => router.replace("/")}
      >
        <NavHeader />
        {/* <TeamSwitcher teams={data.teams} /> */}
      </SidebarHeader>
      <SidebarContent>
        {navMain.map((item, i) => (
          <NavMain items={item} key={i} />
        ))}
        {/* <NavMain items={data.navMain} /> */}
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      {/* <SidebarRail /> */}
    </Sidebar>
  );
}

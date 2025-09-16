"use client";

import { ChevronDown, ChevronRight, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { IconType } from "react-icons/lib";
import Link from "next/link";
import SidebarPopover from "./ui/sidebar-popover";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface NavMainItem {
  title: string;
  path: string;
  icon: IconType;
  items: {
    title: string;
    path: string;
    isActive?: boolean;
    external: boolean;
  }[];
}

function matchPath(base: string, pathname: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}

export function NavMain({ items }: { items: NavMainItem }) {
  const { title, path, icon: Icon, items: subItems } = items;
  const { state, isMobile } = useSidebar();
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const baseMatch = matchPath(path, pathname);
    const subMatch = subItems?.some((sub) => matchPath(sub.path, pathname));
    return baseMatch || subMatch;
  }, [pathname, path, subItems]);
  return (
    <>
      {state === "collapsed" && !isMobile && (
        <SidebarPopover data={subItems} position="right-top" offset={0}>
          <SidebarGroup className="-mb-3.5 group-data-[collapsible=icon]:px-3 cursor-pointer">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <i>
                    <Icon size={21} />
                  </i>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarPopover>
      )}

      <SidebarGroup className="group-data-[collapsible=icon]:hidden -mb-3.5 group/btn">
        <SidebarMenu>
          <Collapsible
            asChild
            defaultOpen={isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton

                // className={clsx(
                //   "w-full hover:text-violet-500! hover:[&>i]:text-violet-500!",
                //   {
                //     "bg-violet-100 text-violet-500 [&>i]:text-violet-500!":
                //       isActive,
                //   }
                // )}
                >
                  <i>
                    <Icon size={21} />
                  </i>
                  <span aria-disabled>{title}</span>
                  <ChevronDown className="ml-auto transition-transform duration-100 group-data-[state=open]/collapsible:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {subItems?.map((sub) => (
                    <SidebarMenuSubItem key={sub.title}>
                      <SidebarMenuSubButton
                        asChild
                        size="sm"
                        // className={clsx(
                        //   " hover:text-violet-500! hover:[&>i]:text-violet-500!",
                        //   {
                        //     "bg-accent text-violet-500 [&>i]:text-violet-500!":
                        //       sub.isActive,
                        //   }
                        // )}
                      >
                        <Link
                          href={sub.path}
                          target={sub.external ? "_blank" : "_self"}
                          title={sub.title}
                        >
                          <span>{sub.title}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarMenu>
      </SidebarGroup>
    </>
  );
}

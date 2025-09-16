"use client";

import { ChevronDown, ChevronRight } from "lucide-react";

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
import { usePathname } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import SidebarPopover from "./ui/sidebar-popover";

interface NavItem {
  title: string;
  path: string;
  icon: IconType;
  items: {
    title: string;
    path: string;
    isActive?: boolean;
    external?: boolean;
  }[];
}

function matchPath(base: string, pathname: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}
export function NavMain({ item }: { item: NavItem }) {
  const { title, path, icon: Icon, items } = item;
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const baseMatch = matchPath(path, pathname);
    const subMatch = items?.some((subItem) =>
      matchPath(subItem.path, pathname)
    );
    return baseMatch || subMatch;
  }, [path, pathname, items]);

  const { state, isMobile } = useSidebar();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<boolean>(isActive);

  return (
    <>
      {state === "collapsed" && !isMobile && (
        <SidebarPopover data={items} position="right-top" offset={-4}>
          <SidebarGroup
            className="-mb-3 cursor-pointer group-data-[collapsible=icon]:mx-1 "
            role="button"
          >
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton aria-label={title}>
                  <i>
                    <Icon size={21} />
                  </i>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarPopover>
      )}
      <SidebarGroup
        className="group-data-[collapsible=icon]:hidden -mb-3 cursor-pointer select-none"
        onClick={() => {
          triggerRef.current?.click();
        }}
      >
        <SidebarMenu>
          <Collapsible
            key={item.title}
            asChild
            className="group/collapsible"
            defaultOpen={isActive}
            onOpenChange={setOpen}
            open={open}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  ref={triggerRef}
                  aria-disabled
                  className={clsx({
                    "bg-slate-50 text-slate-950 [&>i]:text-slate-950 [&>svg]:text-slate-950":
                      isActive,
                  })}
                >
                  <i>
                    <Icon size={21} />
                  </i>
                  <span>{title}</span>
                  <ChevronDown className="ml-auto transition-transform duration-150 group-data-[state=open]/collapsible:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton
                        onClick={(e) => e.stopPropagation()}
                        asChild
                        size="sm"
                        className={clsx({
                          "bg-slate-50  font-bold border-l-2 border-slate-950 text-slate-950":
                            subItem.isActive,
                        })}
                      >
                        <Link
                          href={subItem.path}
                          passHref
                          title={subItem.title}
                        >
                          <span>{subItem.title}</span>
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

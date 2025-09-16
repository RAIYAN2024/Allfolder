"use client";

import { ChevronDown } from "lucide-react";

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
import { useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SidebarPopover from "./ui/sidebar-popover";
import clsx from "clsx";
interface NavMainItem {
  title: string;
  path: string;
  icon: IconType;
  isActive?: boolean;
  items: {
    title: string;
    path: string;
    isActive?: boolean;
    external?: boolean;
  }[];
}
// Helper to check if path matches current pathname
function matchPath(base: string, pathname: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}
export function NavMain({ item }: { item: NavMainItem }) {
  const { title, path, icon: Icon, items } = item;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Determine if this group or any sub-item is active
  const isActive = useMemo(() => {
    const baseMatch = matchPath(path, pathname);
    const subMatch = items?.some((subItem) =>
      matchPath(subItem.path, pathname)
    );
    return baseMatch || subMatch;
  }, [path, pathname, items]);
  const [open, setOpen] = useState(isActive);
  const { state, isMobile } = useSidebar();
  const [isHovering, setIsHovering] = useState(false);
  return (
    <>
      {state === "collapsed" && !isMobile && (
        <SidebarPopover data={items} position="right-top" offset={0}>
          <SidebarGroup className="cursor-pointer group/button -mb-3">
            <SidebarMenu className="mt-">
              <SidebarMenuItem>
                <SidebarMenuButton
                  className={clsx(
                    "group-data-[collapsible=icon]:mx-1.5 inline-flex justify-center size-auto group-hover/button:[&>i]:text-slate-950",
                    {
                      "bg-accent": isActive,
                    }
                  )}
                >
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
        className="-mb-3 group/button  cursor-pointer select-none group-data-[collapsible=icon]:hidden"
        onClick={() => {
          triggerRef.current?.click();
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <SidebarMenu>
          <Collapsible
            key={title}
            asChild
            defaultOpen={isActive}
            onOpenChange={setOpen}
            open={open}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  ref={triggerRef}
                  className={clsx("", {
                    "bg-accent text-slate-950 [&>i]:text-slate-950!": isActive,
                    "text-slate-950 [&>i]:text-slate-950!": isHovering,
                  })}
                >
                  <i>
                    <Icon size={21} />
                  </i>
                  <span>{title}</span>
                  <ChevronDown className="ml-auto transition-transform duration-150 group-data-[state=open]/collapsible:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent
                onMouseEnter={() => setIsHovering(false)}
                onMouseLeave={() => setIsHovering(true)}
                onClick={() => triggerRef.current?.click()}
              >
                <SidebarMenuSub onClick={(e) => e.stopPropagation()}>
                  {items?.map((subItem, i) => (
                    <SidebarMenuSubItem key={i}>
                      <SidebarMenuSubButton
                        asChild
                        size="sm"
                        className={clsx({
                          "bg-accent text-slate-950 font-bold border-l-2 border-slate-950":
                            subItem.isActive,
                        })}
                      >
                        <Link
                          href={subItem.path}
                          target={subItem.external ? "_blank" : "_self"}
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

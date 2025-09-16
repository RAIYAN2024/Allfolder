"use client";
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
import { useMemo, useRef, useState } from "react";
import { IconType } from "react-icons/lib";
import SidebarPopover from "./sidebar-popover";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";
interface NavProps {
  title: string;
  path: string;
  icon: IconType;
  items: {
    title: string;
    path: string;
    isActive: boolean;
    external: boolean;
  }[];
}
function matchPath(base: string, pathname: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}
export default function NavMain({ item }: { item: NavProps }) {
  const { title, path, icon: Icon, items } = item;
  const { state, isMobile } = useSidebar();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const baseMatch = matchPath(path, pathname);
    const subMatch = items?.some((sub) => matchPath(sub.path, pathname));
    return baseMatch || subMatch;
  }, [pathname, path, items]);
  const [open, setOpen] = useState<boolean>(isActive);

  return (
    <>
      {state === "collapsed" && !isMobile && (
        <SidebarPopover data={items} position="right-top" offset={0}>
          <SidebarGroup
            className="-mb-2 cursor-pointer group/menu"
            role="button"
          >
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  aria-label={title}
                  className={clsx(
                    "group-data-[collapsible=icon]:mx-1 group-hover/menu:text-slate-950",
                    { "text-slate-950!": isActive }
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
        className="group-data-[collapsible=icon]:hidden -mb-2  group/sidebar cursor-pointer select-none"
        aria-disabled
        onClick={() => {
          triggerRef.current?.click(); // simulate trigger click
        }}
      >
        <SidebarMenu>
          <Collapsible
            className="group/collapsible"
            asChild
            open={open}
            onOpenChange={setOpen}
            defaultOpen={isActive}
          >
            <SidebarMenuItem className="">
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  ref={triggerRef}
                  className={clsx(
                    "group-hover/sidebar:text-slate-800! group-hover/sidebar:[&>span]:!text-slate-800 mx-0.5",
                    {
                      "text-slate-800! [&>span]:text-slate-800 bg-slate-50":
                        isActive,
                    }
                  )}
                >
                  <i>
                    <Icon size={21} />
                  </i>
                  <span>{title}</span>
                  <ChevronDown className="ml-auto group-data-[state=open]/collapsible:rotate-180 duration-100" />
                </SidebarMenuButton>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <SidebarMenuSub className="sidebar-submenu">
                  {items?.map((subItem, index) => (
                    <SidebarMenuSubItem key={index}>
                      <SidebarMenuSubButton
                        asChild
                        size="sm"
                        onClick={(e) => e.stopPropagation()}
                        className={clsx({
                          "text-slate-950! font-bold bg-slate-50 border-l-2 border-slate-950":
                            subItem.isActive,
                        })}
                      >
                        <Link
                          href={subItem.path}
                          title={subItem.title}
                          target={subItem.external ? "_blank" : "_self"}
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

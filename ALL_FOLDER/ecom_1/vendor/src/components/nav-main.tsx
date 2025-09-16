import { IconType } from "react-icons";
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
import clsx from "clsx";
import { Popover } from "@/components/ui/popover";
import Link from "next/link";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface IItem {
  title: string;
  icon: IconType;
  path: string;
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
export default function NavMain({ item }: { item: IItem }) {
  const { title, path, icon: Icon, items } = item;
  const { state, isMobile } = useSidebar();
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const baseMatch = matchPath(path, pathname);
    const subMatch = items?.some((sub) => matchPath(sub.path, pathname));
    return baseMatch || subMatch;
  }, [pathname, path, items]);
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(() => isActive);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const SubItem = useMemo(
    () => (
      <div>
        {items.map((subItem, i) => (
          <Link
            href={subItem.path}
            key={i}
            onClick={() => setOpen(false)}
            title={subItem.title}
            className={clsx(
              "hover:text-rose-400 text-gray-400 text-[13px] font-sans",
              {
                "text-rose-400": subItem.isActive,
              }
            )}
          >
            <div className="p-2 px-4">{subItem.title}</div>
          </Link>
        ))}
      </div>
    ),
    [items]
  );
  return (
    <>
      {state === "collapsed" && !isMobile && (
        <Popover
          trigger="hover"
          position={items.length === 1 ? "right" : "right-start"}
          offset={0}
          showArrow={false}
          className="p-0!"
          onOpenChange={setOpen}
          open={open}
          content={SubItem}
        >
          <SidebarGroup
            className="cursor-pointer group/btn -mb-2.5! group/btn"
            role="button"
          >
            <SidebarMenu className="mt-1">
              <SidebarMenuItem>
                <SidebarMenuButton
                  aria-label={title}
                  aria-expanded={isActive}
                  className={clsx(
                    "group-data-[collapsible=icon]:mx-1 group-hover/btn:text-slate-950! text-[#c7cbd6]! cursor-pointer",
                    { "text-slate-950": isActive }
                  )}
                >
                  <i>
                    <Icon size={21} aria-disabled />
                  </i>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </Popover>
      )}

      <SidebarGroup
        className="cursor-pointer group/btn -mb-2.5! group-data-[collapsible=icon]:hidden select-none"
        onClick={() => {
          triggerRef.current?.click(); // simulate trigger click
        }}
      >
        <SidebarMenu className="mt-1">
          <Collapsible
            key={item.title}
            asChild
            className="group/collapsible"
            defaultOpen={isActive}
            open={isOpen}
            onOpenChange={setIsOpen}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  ref={triggerRef}
                  aria-expanded={isActive}
                  className={clsx(
                    "group-data-[collapsible=icon]:mx-1.5  group-hover/btn:text-slate-950! group-hover/btn:[&>span]:text-slate-950!  text-[#c7cbd6]! [&>span]:text-gray-400! mx-0.5",
                    {
                      "text-slate-950! bg-accent [&>span]:text-slate-950!":
                        isActive,
                    }
                  )}
                >
                  <i>
                    <Icon size={21} aria-disabled />
                  </i>
                  <span
                    className="group-data-[collapsible=icon]:hidden text-red-400!"
                    aria-disabled
                  >
                    {title}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180 group-data-[collapsible=icon]:hidden"
                  />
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
                          "bg-sidebar-accent text-slate-950 font-bold border-l-2 border-l-slate-950":
                            subItem.isActive,
                        })}
                      >
                        <Link
                          href={subItem.path}
                          title={subItem.title}
                          aria-current={subItem.isActive ? "page" : undefined}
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

"use client";
import * as React from "react";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";

export default function NavHeader() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="group-data-[collapsible=icon]:mx-1 gap-2 "
        >
          <Image
            aria-disabled
            src="/logo_0.2.png"
            alt="logo"
            className="size-9.5!"
            width={40}
            height={40}
            priority
          />
          <div className="truncate group-data-[collapsible=icon]:hidden text-accent-foreground">
            {/* <h1 className="font-extrabold text-lg font-sans -mb-2">Elight</h1>
            <h2 className="font-extrabold text-lg">Vendor Center</h2> */}
            <Image
              aria-disabled
              src="/logo_2.png"
              alt="logo"
              className="size-9.5!"
              width={132}
              height={58}
              priority
            />
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

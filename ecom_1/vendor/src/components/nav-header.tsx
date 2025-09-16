import Image from "next/image";
import { SidebarMenu, SidebarMenuItem } from "./ui/sidebar";

export default function NavHeader() {
  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <div className="flex gap-2 py-3 tarbular-nums">
            <Image
              src="/aside_logo_2.svg"
              alt="logo"
              width={48}
              height={48}
              priority
              className="h-[48px]"
            />
            {/* <Image
              src="/aside_logo_1.svg"
              alt="logo"
              width={132}
              height={58}
              priority
              className="group-data-[state=collapsed]:hidden  transition-all duration-1000"
            /> */}
            <div className="flex-row group-data-[state=collapsed]:hidden whitespace-nowrap">
              <h1 className="font-bold text-xl">Daraz</h1>
              <h1 className="font-bold text-xl">Seller Center</h1>
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>
    </>
  );
}

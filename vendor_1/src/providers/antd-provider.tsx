"use client";
import "@ant-design/v5-patch-for-react-19";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ReactNode } from "react";
import { Theme } from "@/themes/antd-theme";
import { ConfigProvider } from "antd";
export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <AntdRegistry>
        <ConfigProvider theme={Theme}>{children}</ConfigProvider>
      </AntdRegistry>
    </>
  );
}

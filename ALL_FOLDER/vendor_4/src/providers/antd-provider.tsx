"use client";
import { Theme } from "@/themes/antdTheme";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import "@ant-design/v5-patch-for-react-19";
import { ConfigProvider } from "antd";
import { ReactNode } from "react";

export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={Theme}>{children}</ConfigProvider>
    </AntdRegistry>
  );
}

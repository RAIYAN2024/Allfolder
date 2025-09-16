"use client";
import { Theme } from "@/themes/antdTheme";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { ReactNode } from "react";
export const AntdProvider = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <AntdRegistry>
        <ConfigProvider theme={Theme}>{children}</ConfigProvider>
      </AntdRegistry>
    </>
  );
};

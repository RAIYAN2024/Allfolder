"use client";
import "@ant-design/v5-patch-for-react-19";
import { Theme } from "@/themes/AntdTheme";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
export default function AntdProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AntdRegistry>
        <ConfigProvider theme={Theme}>{children}</ConfigProvider>
      </AntdRegistry>
    </>
  );
}

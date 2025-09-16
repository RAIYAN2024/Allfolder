"use client";
import "@ant-design/v5-patch-for-react-19";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { theme } from "@/themes/antdTheme";
export default function AntdProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AntdRegistry>
        <ConfigProvider theme={theme}>{children}</ConfigProvider>
      </AntdRegistry>
    </>
  );
}

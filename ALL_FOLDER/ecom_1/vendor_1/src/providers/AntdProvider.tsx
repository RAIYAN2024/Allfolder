"use client";
import "@ant-design/v5-patch-for-react-19";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { AntdTheme } from "@/theme/antdTheme";
const AntdProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <AntdRegistry>
      <ConfigProvider theme={AntdTheme}>{children}</ConfigProvider>
    </AntdRegistry>
  );
};

export default AntdProvider;

import "@ant-design/v5-patch-for-react-19";
import { ReactNode } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { Theme } from "@/themes/antdTheme";
export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <AntdRegistry>
        <ConfigProvider theme={Theme}>{children}</ConfigProvider>
      </AntdRegistry>
    </>
  );
}

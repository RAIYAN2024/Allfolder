import type { ThemeConfig } from "antd";
export const AntdTheme: ThemeConfig = {
  components: {
    Input: {
      activeBorderColor: "#ddd",
      hoverBorderColor: "#ddd",
      activeShadow: "none",
      boxShadow: "none",
      borderRadius: 8,
      colorErrorBorder: "#E64A4A",
      colorErrorBorderHover: "#E64A4A",
      colorTextPlaceholder: "#858B9C",
    },
    Select: {
      activeBorderColor: "#ddd",
      hoverBorderColor: "#ddd",
      boxShadow: "none",
      colorTextPlaceholder: "#858B9C",
      borderRadius: 8,
    },
  },
};

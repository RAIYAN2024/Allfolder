import type { ThemeConfig } from "antd";
export const antdTheme: ThemeConfig = {
  components: {
    Input: {
      activeShadow: "none",
      activeBorderColor: "#ddd",
      hoverBorderColor: "#ddd",
      boxShadow: "none",
      borderRadius: 9,
      colorErrorBorderHover: "red",
      colorTextPlaceholder: "#858B9C",
    },
  },
};

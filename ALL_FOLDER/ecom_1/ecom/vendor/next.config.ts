import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:4200/api/:path*", // your backend URL
      },
    ];
  },
  images: { domains: ["images.icon-icons.com"] },
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

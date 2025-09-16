import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:4500/api/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/apps/home/new",
        permanent: true, // <-- correct spelling
      },
    ];
  },
  images: { domains: ["images.icon-icons.com"] },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

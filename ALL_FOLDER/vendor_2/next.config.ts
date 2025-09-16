import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/apps/home/new",
        permanent: true,
      },
    ];
  },
  images: { domains: ["images.icon-icons.com"] },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

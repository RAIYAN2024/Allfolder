import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: { domains: ["localhost", "img.lazcdn.com", "fakestoreapi.com"] },
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: "https",
  //       hostname: "img.lazcdn.com",
  //       pathname: "/**",
  //     },
  //   ],
  // },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://fakestoreapi.com/:path*",
      },
    ];
  },
};

export default nextConfig;

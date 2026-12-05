import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // One canonical host: send techfilabs.com to www.techfilabs.com.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "techfilabs.com" }],
        destination: "https://www.techfilabs.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.orgready.in" },
      { protocol: "https", hostname: "www.rangmanchai.com" },
      { protocol: "https", hostname: "desi-pos.vercel.app" },
    ],
  },
};

export default nextConfig;

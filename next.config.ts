import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    if (!isServer) return config;
    config.watchOptions = {
      ignored: [
        "**/node_modules/**",
        "**/.next/**",
        "C:/DumpStack.log.tmp",
        "C:/pagefile.sys",
        "C:/swapfile.sys",
      ],
    };
    return config;
  },
};

export default nextConfig;

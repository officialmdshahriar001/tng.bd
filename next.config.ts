import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(process.env.TNG_STATIC_EXPORT === "1"
    ? { output: "export", trailingSlash: true }
    : {}),
};
export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // manaawa.com now leads to the Fernweh site. Remove this block to bring the old page back.
  async redirects() {
    return [{ source: "/:path*", destination: "https://fernweh-collective.com", permanent: true }];
  },
};

export default nextConfig;

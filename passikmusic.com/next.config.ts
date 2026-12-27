import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Without this, a lockfile higher up makes Next.js watch the whole home folder
  turbopack: { root: __dirname },
  // links.passikmusic.com shows the link-in-bio page (locally: links.localhost)
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: "links\\..+" }], destination: "/links" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "img.youtube.com" }],
  },
};

export default nextConfig;

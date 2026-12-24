import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // The home page is the reports index now. Temporary (307) while that's still being decided.
  async redirects() {
    return [{ source: "/reports", destination: "/", permanent: false }];
  },
};

export default nextConfig;

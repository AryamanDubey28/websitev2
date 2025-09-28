import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    removeConsole: false, // Keep console logs for debugging
  },
  // Suppress hydration warnings for specific cases
  onDemandEntries: {
    // Keep pages in memory for faster development
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
};

export default nextConfig;

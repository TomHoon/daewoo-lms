import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // output: 'export',
  output: 'standalone',
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;

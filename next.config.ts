import type { NextConfig } from 'next';

const isStatic = process.env.STATIC_EXPORT === '1';
const basePath = isStatic ? '/mahoor-food-v2' : '';

const nextConfig: NextConfig = {
  output: isStatic ? 'export' : undefined,
  basePath: basePath || undefined,
  trailingSlash: isStatic,
  serverExternalPackages: ['better-sqlite3'],
  images: isStatic
    ? { unoptimized: true }
    : {
        formats: ['image/avif', 'image/webp'],
        qualities: [75, 85, 90],
      },
  experimental: {
    serverActions: {
      bodySizeLimit: '8mb',
    },
  },
};

export default nextConfig;

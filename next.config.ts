import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true,
    qualities: [25,50,75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Cambia a dominios específicos en producción
      },
    ],
    formats: ['image/avif', 'image/webp'], // Prioriza formatos modernos
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 días
  },
};

export default nextConfig;

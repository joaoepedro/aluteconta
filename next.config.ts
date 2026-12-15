import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Gera HTML estático em out/, servido direto pela Cloudflare (sem servidor Node).
  output: 'export',
  // O otimizador de imagens do Next precisa de servidor: as imagens já vão prontas em public/.
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;

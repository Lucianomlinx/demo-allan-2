import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportação estática: o build gera a pasta `out/`, pronta para a Cloudflare Pages.
  output: "export",
  images: {
    // Sem servidor de imagens no Pages: as fotos locais são servidas como estão.
    unoptimized: true,
  },
};

export default nextConfig;

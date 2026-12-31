import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Génère un dossier statique `out/` prêt à héberger sans serveur Node.js
  output: "export",
  trailingSlash: true,
  images: {
    // Requis pour l'export statique Next.js (pas d'optimiseur serveur)
    unoptimized: true,
  },
};

export default nextConfig;

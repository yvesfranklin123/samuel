import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  // 1. AUTORISATION DES IMAGES EXTERNES (OBLIGATOIRE)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lon1.digitaloceanspaces.com', // Votre stockage Cloud (DigitalOcean)
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'id.dialycare.com', // Votre API (au cas où elle sert des images directes)
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost', // Pour le développement local
      }
    ],
  },

  // 2. PROXY API (Pour éviter les erreurs CORS et masquer l'URL réelle)
  async rewrites() {
    return [
      {
        /* * Comment ça marche :
         * Si votre frontend appelle : /api_proxy/api/Products
         * :path* capture "api/Products"
         * La destination devient : https://id.dialycare.com/api/Products
         */
        source: '/api_proxy/:path*',
        destination: 'https://id.dialycare.com/:path*', 
      },
    ];
  },
};

export default nextConfig;
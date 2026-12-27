import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    ignoreDuringBuilds: true,
  },
  // 3,400 icon modules: load at runtime instead of compiling them
  serverExternalPackages: ['simple-icons'],
  // Old address: send visitors and Google to the new domain. /api stays, the Sheet's webhook may still post to it.
  async redirects() {
    return [{
      source: '/:path((?!api/).*)',
      has: [{ type: 'host', value: 'aasim-malik-portfolio.vercel.app' }],
      destination: 'https://www.malik.website/:path',
      permanent: true,
    }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;

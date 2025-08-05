/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [
      'cdn.myanimelist.net',
      'img1.ak.crunchyroll.com',
      'media.kitsu.io',
      'anilist.co',
      's4.anilist.co'
    ],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    appDir: false, // Using pages directory for better SEO control
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/server/:path*',
        destination: 'http://localhost:5000/api/:path*',
      },
    ];
  },
  env: {
    SITE_URL: process.env.SITE_URL || 'https://sugonime.com',
    SITE_NAME: 'SugoNime',
    SITE_DESCRIPTION: 'SugoNime delivers real-time anime news, weekly recommendations, and personalized updates based on your favorite genres.',
  },
};

module.exports = nextConfig;


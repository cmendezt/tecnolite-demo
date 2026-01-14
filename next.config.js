/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tecnolite.mx',
      },
      {
        protocol: 'https',
        hostname: '*.tecnolite.mx',
      },
      {
        protocol: 'https',
        hostname: 'www.lumienlinea.com',
      },
    ],
  },
}

module.exports = nextConfig

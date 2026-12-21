/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
      },
      {
        protocol: 'https',
        hostname: 'downloads.ctfassets.net',
      },
    ],
  },
}

nextConfig.redirects = async () => [
  {
    source: '/eventos/virada-estaiada-reveillon-varanda-estaiada',
    destination: '/virada-estaiada-2027',
    permanent: true,
  },
]

module.exports = nextConfig

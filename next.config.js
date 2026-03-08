/** @type {import('next').NextConfig} */
const nextConfig = {
  // Skip TypeScript type checking during builds (speeds up dev start significantly)
  typescript: { ignoreBuildErrors: true },
  // Skip ESLint during builds
  eslint: { ignoreDuringBuilds: true },

  // Proxy API calls to Python microservice
  async rewrites() {
    return [
      {
        source: '/python/:path*',
        destination: 'http://localhost:8000/:path*',
      },
    ]
  },
}

module.exports = nextConfig

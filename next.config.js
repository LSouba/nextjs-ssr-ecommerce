/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 启用SSR优化
  experimental: {
    serverActions: true,
  },
  // 图片优化配置
  images: {
    domains: ['via.placeholder.com'],
  },
}

module.exports = nextConfig


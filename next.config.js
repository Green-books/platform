/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['avatars.githubusercontent.com', 'lh3.googleusercontent.com', 'img.clerk.com'],
  },
  // 配置跨域和域名访问支持
  async headers() {
    return [
      {
        // 应用于所有路由
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*', // 生产环境中应该设置为具体的域名
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
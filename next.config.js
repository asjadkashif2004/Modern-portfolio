/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/testimonials",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/netflix", destination: "/netflix/index.html" },
      { source: "/netflix/", destination: "/netflix/index.html" },
    ];
  },
};

export default nextConfig;

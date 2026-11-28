/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "steamcommunity-a.akamaihd.net",
      "community.cloudflare.steamstatic.com",
      "community.akamai.steamstatic.com",
      "steamdb.com",
      "via.placeholder.com",
    ],
  },
};

module.exports = nextConfig;

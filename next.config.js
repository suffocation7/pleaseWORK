/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: 'https://guns.lol/narzisst', 
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
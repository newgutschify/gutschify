/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    workerThreads: false,
    cpus: 1,
  },
  async redirects() {
    return [
      {
        source: "/gutscheine/über-uns",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/gutscheine/ueber-uns",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/gutscheine/kontakt",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/gutscheine/contact",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/gutscheine/admin",
        destination: "/admin/dashboard",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
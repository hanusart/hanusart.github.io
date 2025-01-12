/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
      },
      {
        protocol: "https",
        hostname: "admin.hanusart.ir",
        port: "",
      },
      {
        protocol: "https",
        hostname: "trustseal.enamad.ir",
        port: "",
      },
    ],
  },
  headers: async () => {
    return [
      {
        source: "/",
        locale: false,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age:60, must-revalidate",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|png)",
        locale: false,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=9999999999, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

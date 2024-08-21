/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "admin.hanusart.ir",
        port: "",
      },
    ],
  },
};

export default nextConfig;

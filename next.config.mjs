/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages (no backend for now).
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "png.pngtree.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",              // ✅ FIXED
        hostname: "image.tmdb.org",
        pathname: "/**",                // ✅ REQUIRED
      },
    ],
  },
};

export default nextConfig;

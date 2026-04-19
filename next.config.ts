/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // important for Netlify static export
  images: {
    unoptimized: true, // required for static hosting
  },
};

module.exports = nextConfig;
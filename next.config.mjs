/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first, WebP fallback: noticeably smaller hero and dashboard images.
    formats: ["image/avif", "image/webp"],
    // Source images never change under the same name, so let the optimizer cache them for a long time.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    // Common alternative URLs people (and crawlers) try for these pages.
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/our-company", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;

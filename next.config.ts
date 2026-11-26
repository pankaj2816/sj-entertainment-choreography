import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
// Custom domain (sjentertainmentchoreography.com) serves from the root, so no basePath.
// Set PAGES_BASE_PATH="/sj-entertainment-choreography" only if deploying to panbhav.github.io/<repo>.
const basePath = isGithubPages ? (process.env.PAGES_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  headers: isGithubPages ? undefined : async () => {
    const development = process.env.NODE_ENV !== 'production';
    const policy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "media-src 'self' blob:",
      "font-src 'self'",
      `connect-src 'self' https://formsubmit.co${development ? ' ws: wss:' : ''}`,
      "frame-src https://www.youtube-nocookie.com https://open.spotify.com https://www.google.com/maps",
      "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'",
    ].join('; ');
    return [
      { source: '/:path*', headers: [
        { key: 'Content-Security-Policy', value: policy },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ] },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

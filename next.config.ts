import type { NextConfig } from "next";

// The browser only ever talks to /api/* on our own origin. Next proxies it to
// the backend, so the `sid` session cookie stays first-party (no CORS, no
// third-party-cookie blocking).
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "https://youtube-to-drive-api.onrender.com";

const config: NextConfig = {
  poweredByHeader: false,
  output: "standalone", // small Docker image
  // Render's free tier can take ~a minute to wake up.
  experimental: { proxyTimeout: 90_000 },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${API_BASE_URL}/api/:path*` },
    ];
  },
};

export default config;

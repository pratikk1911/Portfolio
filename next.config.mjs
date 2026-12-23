/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Dockerfile sets this to produce a small self-contained server. `next start` does not need it.
  output: process.env.BUILD_STANDALONE === "1" ? "standalone" : undefined,
  poweredByHeader: false,
};

export default nextConfig;

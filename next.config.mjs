/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // /axm was the AX Manager variant until 2026-12-10; links already sent keep working.
  async redirects() {
    return [{ source: "/axm", destination: "/", permanent: true }];
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Hides the round "N" badge Next.js shows in the corner while developing.
  devIndicators: false,
  serverExternalPackages: ["mongoose"],
};

export default nextConfig;

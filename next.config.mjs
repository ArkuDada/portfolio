/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Set BASE_PATH=/repo-name when deploying to https://<user>.github.io/<repo-name>
  // Leave empty for a custom domain or <user>.github.io root repo.
  basePath: process.env.BASE_PATH || '',
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH || '',
  },
};

export default nextConfig;

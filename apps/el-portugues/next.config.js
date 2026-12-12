// See apps/web/next.config.js for why this is derived from GITHUB_REPOSITORY
// instead of hardcoded: it keeps every fork of this teaching repo deployable
// under its own repo name without editing this file.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const prefix = repo && !repo.endsWith('.github.io') ? `/${repo}` : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: `${prefix}/elportugues-site`,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: 'security',
  },
};

module.exports = nextConfig;

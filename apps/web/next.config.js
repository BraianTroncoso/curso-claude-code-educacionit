// GitHub Pages serves a project repo at <user>.github.io/<repo>/, not at the
// domain root, unless the repo is itself named <user>.github.io. Deriving the
// base path from GITHUB_REPOSITORY (set automatically in every Actions run)
// means every fork of this teaching repo deploys correctly without anyone
// having to hand-edit this file. Locally (no GITHUB_REPOSITORY) this stays
// empty, same as before.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const basePath = repo && !repo.endsWith('.github.io') ? `/${repo}` : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: 'security',
  },
  // next/image's `src` isn't auto-prefixed with basePath when unoptimized
  // (required for static export), unlike compiled CSS/JS chunk URLs. Expose
  // it so components can prefix a manual `/public`-rooted src themselves.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

module.exports = nextConfig;

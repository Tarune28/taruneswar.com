/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't generate AGENTS.md / upgrade notes in the repo on `next dev`.
  agentRules: false,
  // The tutoring page was retired; send old links to the home page.
  async redirects() {
    return [{ source: "/tutoring", destination: "/", permanent: true }];
  },
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;

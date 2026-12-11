/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't generate AGENTS.md / upgrade notes in the repo on `next dev`.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;

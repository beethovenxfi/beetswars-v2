// next.config.js

// Wallet SDKs that wagmi/connectors references but this app does not use (see utils/wagmiconf.ts)
const unusedWalletSdks = [
  "@wagmi/core/tempo",
  "@coinbase/wallet-sdk",
  "@metamask/connect-evm",
  "@safe-global/safe-apps-provider",
  "@safe-global/safe-apps-sdk",
];

module.exports = {
  reactStrictMode: true,
  turbopack: {
    resolveAlias: Object.fromEntries(unusedWalletSdks.map(name => [name, false])),
  },
  // no generated AGENTS.md on `next dev`
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { qualities: [75, 90] },
  async headers() {
    return [
      {
        // matching all API routes
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,OPTIONS,PATCH,DELETE,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
          },
        ],
      },
    ];
  },
};

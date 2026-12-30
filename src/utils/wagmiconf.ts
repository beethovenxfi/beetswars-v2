import { createConfig, http } from "wagmi";
import type { CreateConnectorFn } from "wagmi";
import { sonic } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

// Installed browser wallets are discovered automatically (EIP-6963).
// injected() is only the fallback for wallets without EIP-6963 support.
export const wagmiConfig = createConfig({
  chains: [sonic],
  connectors: [injected()],
  transports: { [sonic.id]: http() },
  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;
export const hasWalletConnect = !!projectId;

let walletConnectConnector: CreateConnectorFn | undefined;

// Created on first use, so the site does not contact WalletConnect on every page load
export function getWalletConnect(): CreateConnectorFn | undefined {
  if (!projectId) return undefined;
  walletConnectConnector ??= walletConnect({
    projectId,
    metadata: {
      name: "Beetswars",
      description: "Beets gauge vote incentives",
      url: window.location.origin,
      icons: [`${window.location.origin}/favicon.ico`],
    },
  });
  return walletConnectConnector;
}

import {
  Alert,
  AlertIcon,
  Button,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { UserRejectedRequestError } from "viem";
import type { Connector, CreateConnectorFn } from "wagmi";
import { useConfig, useConnect, useConnectors } from "wagmi";
import { getWalletConnect, hasWalletConnect } from "utils/wagmiconf";

interface modalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WALLETCONNECT_ID = "walletConnect";

export function ConnectWalletModal({ isOpen, onClose }: modalProps) {
  const config = useConfig();
  const connectors = useConnectors();
  const { mutate: connect, isPending, error, reset } = useConnect();
  const [recentId, setRecentId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasInjected, setHasInjected] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    reset();
    setSelectedId(null);
    setHasInjected("ethereum" in window);
    Promise.resolve(config.storage?.getItem("recentConnectorId")).then(id =>
      setRecentId(id ?? null)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // wallets that announce themselves, otherwise the generic browser wallet
  const discovered = connectors.filter(c => c.id !== "injected");
  const installed =
    discovered.length > 0
      ? discovered
      : hasInjected
      ? connectors.filter(c => c.id === "injected")
      : [];

  const select = (id: string, connector: Connector | CreateConnectorFn | undefined) => {
    if (!connector) return;
    setSelectedId(id);
    // the WalletConnect QR dialog must not open below this one
    if (id === WALLETCONNECT_ID) onClose();
    connect({ connector });
  };

  const walletButton = (id: string, name: string, onClick: () => void, icon?: string) => (
    <Button
      key={id}
      w="100%"
      h={14}
      justifyContent="flex-start"
      leftIcon={icon ? <Image src={icon} alt="" boxSize={8} borderRadius="md" /> : undefined}
      rightIcon={isPending && selectedId === id ? <Spinner size="sm" /> : undefined}
      isDisabled={isPending}
      onClick={onClick}
    >
      <VStack align="start" spacing={0} flex={1}>
        <Text>{name}</Text>
        {recentId === id && (
          <Text fontSize="xs" color="bw_green">
            Recent
          </Text>
        )}
      </VStack>
    </Button>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Connect a Wallet</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <VStack align="stretch" spacing={3}>
            <Text fontSize="sm" fontWeight="600">
              Installed
            </Text>
            {installed.length === 0 && <Text fontSize="sm">No browser wallet found.</Text>}
            {installed.map(connector =>
              walletButton(
                connector.id,
                connector.id === "injected" ? "Browser Wallet" : connector.name,
                () => select(connector.id, connector),
                connector.icon?.trim()
              )
            )}
            {hasWalletConnect && (
              <>
                <Text fontSize="sm" fontWeight="600" pt={2}>
                  Mobile
                </Text>
                {walletButton(
                  WALLETCONNECT_ID,
                  "WalletConnect",
                  () => select(WALLETCONNECT_ID, getWalletConnect()),
                  "/walletconnect.svg"
                )}
              </>
            )}
            {error && (
              <Alert status="error" borderRadius="md" fontSize="sm">
                <AlertIcon />
                {error instanceof UserRejectedRequestError
                  ? "Connection request was rejected."
                  : "Could not connect. Please try again."}
              </Alert>
            )}
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}

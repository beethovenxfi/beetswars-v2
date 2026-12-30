import {
  Button,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  useClipboard,
  VStack,
} from "@chakra-ui/react";
import { sonic } from "wagmi/chains";
import { useConnection, useDisconnect, useSwitchChain } from "wagmi";

interface modalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Address, copy and disconnect; on an unsupported network also the switch to Sonic */
export function AccountModal({ isOpen, onClose }: modalProps) {
  const { address, chain, connector } = useConnection();
  const { mutate: disconnect } = useDisconnect();
  const { mutate: switchChain, isPending, isError } = useSwitchChain();
  const { onCopy, hasCopied } = useClipboard(address ?? "");

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{chain ? connector?.name ?? "Wallet" : "Wrong network"}</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <VStack align="stretch" spacing={3}>
            {!chain && (
              <>
                <Text fontSize="sm">Beetswars runs on the Sonic network.</Text>
                <Button
                  isLoading={isPending}
                  onClick={() => switchChain({ chainId: sonic.id }, { onSuccess: onClose })}
                >
                  Switch to Sonic
                </Button>
                {isError && (
                  <Text fontSize="sm" color="red.400">
                    Could not switch. Please change the network in your wallet.
                  </Text>
                )}
              </>
            )}
            <Text fontSize="sm" wordBreak="break-all">
              {address}
            </Text>
            <Button onClick={onCopy}>{hasCopied ? "Copied!" : "Copy Address"}</Button>
            <Link
              href={`${sonic.blockExplorers.default.url}/address/${address}`}
              isExternal
              fontSize="sm"
              textAlign="center"
            >
              View on SonicScan
            </Link>
            <Button
              colorScheme="red"
              variant="outline"
              onClick={() => {
                disconnect();
                onClose();
              }}
            >
              Disconnect
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}

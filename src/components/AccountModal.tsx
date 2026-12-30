import {
  Button,
  Icon,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { FiCheck, FiCopy, FiExternalLink, FiLogOut } from "react-icons/fi";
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
  const [hasCopied, setHasCopied] = useState(false);

  useEffect(() => {
    if (!hasCopied) return;
    const timer = setTimeout(() => setHasCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [hasCopied]);

  // Chakra's useClipboard does not work inside a modal (focus trap)
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address ?? "");
      setHasCopied(true);
    } catch (error) {
      console.error("copy address failed", error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="lg">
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
            <Button
              variant="ghost"
              h="auto"
              py={3}
              px={2}
              fontWeight="normal"
              whiteSpace="normal"
              wordBreak="break-all"
              title="Copy address"
              aria-label={`Copy address ${address}`}
              rightIcon={<Icon as={hasCopied ? FiCheck : FiCopy} boxSize={5} />}
              onClick={copyAddress}
            >
              {address}
            </Button>
            <Link
              href={`${sonic.blockExplorers.default.url}/address/${address}`}
              isExternal
              fontSize="sm"
              textAlign="center"
            >
              View on SonicScan <Icon as={FiExternalLink} ml={1} verticalAlign="text-bottom" />
            </Link>
            <Button
              colorScheme="red"
              variant="outline"
              alignSelf="center"
              leftIcon={<Icon as={FiLogOut} />}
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

import {
  Button,
  Popover,
  PopoverTrigger,
  IconButton,
  Icon,
  PopoverContent,
  PopoverHeader,
  PopoverBody,
  HStack,
  useDisclosure,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useConnection } from "wagmi";
import { GoQuestion as QuestionIcon } from "react-icons/go";
import { AccountModal } from "components/AccountModal";
import { ConnectWalletModal } from "components/ConnectWalletModal";

export const CustomConnectButton = () => {
  const { address, chain, isConnected } = useConnection();
  const connectModal = useDisclosure();
  const accountModal = useDisclosure();

  // both dialogs stay mounted, so each one closes properly when the connection state changes
  const closeConnect = connectModal.onClose;
  const closeAccount = accountModal.onClose;
  useEffect(() => {
    if (isConnected) closeConnect();
    else closeAccount();
  }, [isConnected, closeConnect, closeAccount]);

  const modals = (
    <>
      <ConnectWalletModal isOpen={connectModal.isOpen} onClose={connectModal.onClose} />
      <AccountModal isOpen={accountModal.isOpen} onClose={accountModal.onClose} />
    </>
  );

  if (isConnected && address) {
    return (
      <HStack>
        <Button onClick={accountModal.onOpen} type="button">
          {chain ? `${address.slice(0, 4)}…${address.slice(-4)}` : "Wrong network"}
        </Button>
        {modals}
      </HStack>
    );
  }

  return (
    <HStack>
      <Button onClick={connectModal.onOpen} type="button">
        Connect Wallet
      </Button>
      {modals}
      <Popover placement="auto-start">
        <PopoverTrigger>
          <IconButton
            isRound
            height="0"
            minWidth="0"
            aria-label="Explain Item"
            icon={<Icon boxSize="6" as={QuestionIcon} />}
          />
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader fontWeight="semibold">Connect Wallet</PopoverHeader>
          <PopoverBody>
            Connecting your wallet to beetswars will display your rewards based on your voting
            power. A wallet connection is required in order to use the Relic Tools. This app is safe
            and secure, as we use industry-standard encryption and security protocols and never
            store or access private information.
          </PopoverBody>
        </PopoverContent>
      </Popover>
    </HStack>
  );
};

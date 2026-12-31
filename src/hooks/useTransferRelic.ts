import { RELIC_CONTRACT } from "services/reliquary";
import { reliquaryAbi } from "utils/abi/reliquary";
import { sonic } from "wagmi/chains";
import { useConnection, useSimulateContract } from "wagmi";
import { isAddress } from "viem";
import type { EthAddressType } from "types/ethAdress.raw";
import { useRelicWrite } from "./useRelicWrite";

const messages = {
  success: { title: "Transfer Successful.", description: "Your relic was transfered successfully" },
  failure: { title: "Transfer Failed.", description: "The relic was not transfered" },
};

export function useTransferRelic(toAddress: EthAddressType, relicId: string) {
  const { address } = useConnection();
  const isValid = !!address && Number(relicId) > 0 && isAddress(toAddress, { strict: false });

  // checks the transaction before the wallet is asked to sign it
  const { data, isError: mayFail } = useSimulateContract({
    address: RELIC_CONTRACT,
    abi: reliquaryAbi,
    chainId: sonic.id,
    functionName: "safeTransferFrom",
    args: isValid ? [address, toAddress, BigInt(relicId)] : undefined,
    query: { enabled: isValid },
  });
  const { write, isSuccess, isLoading, isError } = useRelicWrite(messages);

  return {
    transfer: () => data && write(data.request),
    isTransfering: isLoading,
    isSuccess,
    isError,
    mayFail,
    isEnabled: isValid && !!data,
  };
}

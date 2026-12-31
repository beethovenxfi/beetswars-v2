import { RELIC_CONTRACT } from "services/reliquary";
import { reliquaryAbi } from "utils/abi/reliquary";
import { sonic } from "wagmi/chains";
import { useSimulateContract } from "wagmi";
import { isAddress } from "viem";
import type { EthAddressType } from "types/ethAdress.raw";
import { useRelicWrite } from "./useRelicWrite";

const messages = {
  success: { title: "Split Successful.", description: "Your relic was split successfully" },
  failure: { title: "Split Failed.", description: "The relic was not split" },
};

export function useSplitRelic(toAddress: EthAddressType, relicId: string, amount: bigint) {
  const isValid = isAddress(toAddress, { strict: false }) && Number(relicId) > 0 && amount > 0n;

  // checks the transaction before the wallet is asked to sign it
  const { data, isError: mayFail } = useSimulateContract({
    address: RELIC_CONTRACT,
    abi: reliquaryAbi,
    chainId: sonic.id,
    functionName: "split",
    args: isValid ? [BigInt(relicId), amount, toAddress] : undefined,
    query: { enabled: isValid },
  });
  const { write, isSuccess, isLoading, isError } = useRelicWrite(messages);

  return {
    split: () => data && write(data.request),
    isSplitting: isLoading,
    isSuccess,
    isError,
    mayFail,
    isEnabled: isValid && !!data,
  };
}

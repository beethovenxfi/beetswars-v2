import { RELIC_CONTRACT } from "services/reliquary";
import { reliquaryAbi } from "utils/abi/reliquary";
import { sonic } from "wagmi/chains";
import { useSimulateContract } from "wagmi";
import { useRelicWrite } from "./useRelicWrite";

const messages = {
  success: { title: "Merge Successful.", description: "Your relic was merged successfully" },
  failure: { title: "Merge Failed.", description: "The relic was not merged" },
};

export function useMergeRelic(fromId: string, toId: string) {
  const isValid = !!Number(fromId) && !!Number(toId);

  // checks the transaction before the wallet is asked to sign it
  const { data, isError: mayFail } = useSimulateContract({
    address: RELIC_CONTRACT,
    abi: reliquaryAbi,
    chainId: sonic.id,
    functionName: "merge",
    args: isValid ? [BigInt(fromId), BigInt(toId)] : undefined,
    query: { enabled: isValid },
  });
  const { write, isSuccess, isLoading, isError } = useRelicWrite(messages);

  return {
    merge: () => data && write(data.request),
    isMerging: isLoading,
    isSuccess,
    isError,
    mayFail,
    isEnabled: isValid && !!data,
  };
}

import { RELIC_CONTRACT } from "services/reliquary";
import { reliquaryAbi } from "utils/abi/reliquary";
import { sonic } from "wagmi/chains";
import { useSimulateContract } from "wagmi";
import { useRelicWrite } from "./useRelicWrite";

const messages = {
  success: { title: "Shift Successful.", description: "Your amount was shifted successfully" },
  failure: { title: "Shift Failed.", description: "The shift operation has failed" },
};

export function useShiftRelic(fromId: string, toId: string, amount: bigint) {
  const isValid = !!Number(fromId) && !!Number(toId) && amount > 0n;

  // checks the transaction before the wallet is asked to sign it
  const { data, isError: mayFail } = useSimulateContract({
    address: RELIC_CONTRACT,
    abi: reliquaryAbi,
    chainId: sonic.id,
    functionName: "shift",
    args: isValid ? [BigInt(fromId), BigInt(toId), amount] : undefined,
    query: { enabled: isValid },
  });
  const { write, isSuccess, isLoading, isError } = useRelicWrite(messages);

  return {
    shift: () => data && write(data.request),
    isShifting: isLoading,
    isSuccess,
    isError,
    mayFail,
    isEnabled: isValid && !!data,
  };
}

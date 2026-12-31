import type { UseToastOptions } from "@chakra-ui/react";
import { useToast } from "@chakra-ui/react";
import { useEffect } from "react";
import { sonic } from "wagmi/chains";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";

const defaultOptions: Partial<UseToastOptions> = {
  duration: 5000,
  isClosable: true,
  position: "bottom-right",
};

type Messages = Record<"success" | "failure", { title: string; description: string }>;

/** Sends a relic transaction, waits for its confirmation and reports the result as toast */
export function useRelicWrite(messages: Messages) {
  const toast = useToast();
  const { mutate: write, data: hash, error: writeError } = useWriteContract();
  const {
    isSuccess,
    isLoading,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    hash,
    chainId: sonic.id,
  });
  const error = writeError ?? receiptError;

  useEffect(() => {
    if (isSuccess) toast({ ...messages.success, status: "success", ...defaultOptions });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  useEffect(() => {
    if (!error) return;
    console.error(error);
    toast({ ...messages.failure, status: "error", ...defaultOptions });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  return { write, isSuccess, isLoading, isError: !!error };
}

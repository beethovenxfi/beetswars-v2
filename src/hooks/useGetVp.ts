import { useQuery } from "@tanstack/react-query";
import { useConnection } from "wagmi";
import { trpc } from "utils/trpc";
import { useGlobalContext } from "contexts/GlobalContext";
import type { SpaceStrategy } from "types/snapshot.raw";

const votingActive = false;
let strategies: SpaceStrategy[];

export const useGetVp = () => {
  const { requestedRound } = useGlobalContext();
  const bribeData = trpc.bribes.list.useQuery(
    { round: requestedRound },
    {
      refetchOnWindowFocus: votingActive,
      refetchInterval: votingActive ? 60000 : 0,
      staleTime: votingActive ? 60000 : Infinity,
      enabled: !!requestedRound,
    }
  ).data?.bribefile;
  const snapshot = bribeData?.header.snapshotBlock;
  const st = bribeData?.strategies;
  strategies = st as unknown as SpaceStrategy[];
  const account = useConnection();
  const { data: vp } = useQqueryVp(snapshot, account.address);

  return { data: vp, connected: account.isConnected };
};

const useQqueryVp = (snapshot: number | undefined, address: string | undefined) =>
  useQuery({
    queryKey: ["votingPower", address, snapshot],
    queryFn: () => getVotingPower(snapshot, address),
    refetchInterval: 0,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false,
    gcTime: Infinity,
    staleTime: Infinity,
  });

// Snapshot score API, same request as snapshot.js utils.getVp (replaced 2026-12)
const scoreApiUrl = "https://score.snapshot.org";

async function getVotingPower(snapshot: number | undefined, address: string | undefined) {
  // const network = "250";
  const network = "146";
  const space = "beets.eth";
  const delegation = false;

  if (address && snapshot) {
    try {
      const res = await fetch(scoreApiUrl, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "get_vp",
          params: { address, network, strategies, snapshot, space, delegation },
          id: null,
        }),
      });
      const json = (await res.json()) as { result?: { vp: number }; error?: unknown };
      if (json.error || !json.result) return 0;
      console.log(json.result);
      return json.result.vp;
    } catch (error) {
      return 0;
    }
  }
  return 0;
}

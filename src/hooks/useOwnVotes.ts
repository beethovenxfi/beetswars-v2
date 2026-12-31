import { useQuery } from "@tanstack/react-query";
import { useConnection } from "wagmi";
import type { SnapVote } from "types/snapshot.raw";

const queryUrl = "https://hub.snapshot.org/graphql";
const query = `query OwnVote($proposal: String!, $voter: String!) {
  votes(first: 1, where: { proposal: $proposal, voter: $voter }) { choice vp voter }
}`;

/** Votes the connected wallet has already cast in this proposal, by pool (voteindex + 1). */
export const useOwnVotes = (proposal: string | undefined, active: boolean) => {
  const { address } = useConnection();
  const { data } = useQuery({
    queryKey: ["ownVotes", address, proposal],
    queryFn: () => getOwnVotes(proposal as string, address as string),
    enabled: active && !!proposal && !!address,
    refetchInterval: 60000,
    staleTime: 30000,
  });
  return data ?? {};
};

async function getOwnVotes(proposal: string, voter: string): Promise<Record<string, number>> {
  const res = await fetch(queryUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { proposal, voter } }),
  });
  if (!res.ok) throw new Error(`Snapshot votes: ${res.status}`);
  const json = (await res.json()) as { data?: { votes: SnapVote[] } };
  if (!json.data) throw new Error("Snapshot votes: no data");
  const vote = json.data.votes[0];
  if (!vote) return {};
  const total = Object.values(vote.choice).reduce((a, b) => a + b, 0);
  return Object.fromEntries(
    Object.entries(vote.choice).map(([poolId, weight]) => [poolId, (vote.vp * weight) / total])
  );
}

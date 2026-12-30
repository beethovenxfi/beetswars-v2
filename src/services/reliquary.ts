import type { Address, PublicClient } from "viem";
import { reliquaryAbi } from "utils/abi/reliquary";
import { formatAmount } from "utils/units";

export const RELIC_CONTRACT: Address = "0x973670ce19594f857a7cd85ee834c7a74a941684"; //Sonic

type AmountHumanReadable = string;

export type ReliquaryFarmPosition = {
  farmId: string;
  relicId: string;
  amount: AmountHumanReadable;
  entry: number;
  level: number;
};

export async function getAllPositions(
  client: Pick<PublicClient, "readContract">,
  userAddress: Address
): Promise<ReliquaryFarmPosition[]> {
  const [relicIds, positionInfos] = await client.readContract({
    address: RELIC_CONTRACT,
    abi: reliquaryAbi,
    functionName: "relicPositionsOfOwner",
    args: [userAddress],
  });
  return positionInfos.map((position, index) => ({
    farmId: position.poolId.toString(),
    relicId: relicIds[index]?.toString() || "",
    amount: formatAmount(position.amount),
    entry: Number(position.entry),
    level: Number(position.level),
  }));
}

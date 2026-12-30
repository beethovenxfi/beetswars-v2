import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getAllPositions } from "services/reliquary";
import { sonic } from "wagmi/chains";
import { useConnection, usePublicClient } from "wagmi";

export default function useReliquary() {
  const account = useConnection();
  const client = usePublicClient({ chainId: sonic.id });
  const [selectedRelicId, setSelectedRelicId] = useState<string | undefined>(undefined);

  const {
    data: relicPositionsUnsorted = [],
    isPending: isLoadingRelicPositions,
    refetch: refetchRelicPositions,
  } = useQuery({
    queryKey: ["reliquaryAllPositions", account.address],
    queryFn: async () => {
      if (!account.address || !client) return [];
      const positions = await getAllPositions(client, account.address);

      if (positions.length > 0 && selectedRelicId === undefined) {
        setSelectedRelicId(positions[0]?.relicId);
      }

      return positions;
    },
    enabled: !!account.address,
  });

  const relicPositions = relicPositionsUnsorted.sort(
    (a, b) => parseInt(a.relicId) - parseInt(b.relicId)
  );

  const selectedRelic = (relicPositions || []).find(
    position => position.relicId === selectedRelicId
  );

  return {
    relicPositions,
    isLoadingRelicPositions,
    selectedRelicId: selectedRelicId,
    selectedRelic: selectedRelic || null,
    refetchRelicPositions,
  };
}

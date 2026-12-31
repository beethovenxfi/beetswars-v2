/**
 * Reward in $ for putting 100% of the voting power on one pool.
 * The own votes dilute the pool's reward, so they count in the total as well.
 * Votes this wallet has already cast on the pool are part of `votes` and must not count twice.
 */
export function maxSingleReward(rewardUsd: number, votes: number, votingPower: number, ownVotes = 0) {
  if (votingPower <= 0) return 0;
  const otherVotes = Math.max(votes - ownVotes, 0);
  return (rewardUsd * votingPower) / (otherVotes + votingPower);
}

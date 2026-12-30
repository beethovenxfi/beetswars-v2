import { formatUnits } from "viem";

/** Human readable token amount, always with at least one decimal place ("0.0", "1.0", "1.25") */
export function formatAmount(value: bigint, decimals = 18): string {
  const text = formatUnits(value, decimals);
  return text.includes(".") ? text : `${text}.0`;
}

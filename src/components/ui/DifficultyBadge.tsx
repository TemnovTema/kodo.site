import type { Difficulty } from "@/types/kodo";
import { DifficultyLevelChip } from "@/components/product/chips";

export function DifficultyBadge({
  difficulty,
  emphasis = "strong",
}: {
  difficulty: Difficulty;
  emphasis?: "soft" | "strong";
}) {
  return <DifficultyLevelChip difficulty={difficulty} emphasis={emphasis} />;
}

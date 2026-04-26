import type { SkillCategory } from "@/types/kodo";
import { SkillCategoryChip } from "@/components/product/chips";

/** @deprecated Используйте SkillCategoryChip из @/components/product/chips */
export function SkillTag({ skill, className = "" }: { skill: SkillCategory; className?: string }) {
  return <SkillCategoryChip skill={skill} className={className} />;
}

export type SkillCategory =
  | "prompting"
  | "code-reading"
  | "risk"
  | "security"
  | "architecture"
  | "improvement"
  | "structure";

export type Difficulty = "basic" | "applied" | "production";

export type CodeMarker =
  | "fragile"
  | "verbose"
  | "unclear"
  | "acceptable"
  | "overcomplicated";

export interface ScenarioSummary {
  id: string;
  title: string;
  description: string;
  skills: SkillCategory[];
  difficulty: Difficulty;
  timeMinutes: number;
  projectType: string;
  featured?: boolean;
}

export interface DecisionOption {
  id: string;
  label: string;
  isBest?: boolean;
}

export interface FileTreeNode {
  name: string;
  children?: FileTreeNode[];
}

export interface CodeLine {
  n: number;
  text: string;
  marker?: CodeMarker;
}

/** Три шага: диагноз → обоснование → следующий шаг (варианты в `judgmentStepOptions`). */
export interface JudgmentFeedbackBlock {
  bestOptionId: string;
  feedbackByOption: Record<string, { verdict: string; detail: string }>;
}

export interface ScenarioPlayerContent {
  summary: string;
  task: string;
  context: string;
  originalPrompt: string;
  stepsTotal: number;
  stepCurrent: number;
  fileTree: FileTreeNode[];
  codeSnippet: { file: string; lines: CodeLine[] };
  structureNotes: string[];
  notesTab: string[];
  preview: {
    productName: string;
    hero: string;
    heroSubcopy?: string;
    features: { title: string; body: string }[];
    cta: string;
    testimonial: { quote: string; author: string };
    formLabels: string[];
  };
  /** [диагноз, причина, следующий шаг] — вопросы заданы в `judgmentFlow.ts`. */
  judgmentStepOptions: [DecisionOption[], DecisionOption[], DecisionOption[]];
  insightStrip: string;
  skillFocus: string[];
}

export interface ReviewRiskBlock {
  id: string;
  label: string;
  tone: "green" | "yellow" | "purple" | "blue";
  text: string;
}

export interface SkillGain {
  skill: string;
  delta: number;
}

export interface ReviewContent {
  headline: string;
  subline: string;
  whyItMatters: { title: string; body: string }[];
  risks: ReviewRiskBlock[];
  improvedPrompt: string;
  implementationNotes: string[];
  skillGains: SkillGain[];
  /** [диагноз, причина, следующий шаг] — соответствует `judgmentStepOptions`. */
  judgmentFeedback: [JudgmentFeedbackBlock, JudgmentFeedbackBlock, JudgmentFeedbackBlock];
}

export interface ScenarioDetail extends ScenarioSummary {
  player: ScenarioPlayerContent;
  review: ReviewContent;
}

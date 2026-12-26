export type RawGitignoreData = Record<string, Record<string, string[]>>;

export interface GitignoreTemplate {
  key: string;
  id: string;
  category: string;
  categoryLabel: string;
  text: string;
  rules: string[];
}

export type BannerType = "error" | "warning";

export interface TechnologyRuleStat {
  key: string;
  label: string;
  categoryLabel: string;
  ruleCount: number;
}

export interface CompiledGitignoreResult {
  content: string;
  technologyCount: number;
  sharedPatternCount: number;
  perTechnology: TechnologyRuleStat[];
}

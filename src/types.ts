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

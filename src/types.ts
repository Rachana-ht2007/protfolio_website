export type ProjectDomain = 'all' | 'ai-ml' | 'fullstack' | 'c-systems';

export type ProjectVisualKey =
  | 'biocite-rag'
  | 'skillextractor-3d'
  | 'satquery-ai'
  | 'assignment-system'
  | 'stillwater'
  | 'ipl-booking'
  | 'movie-booking'
  | 'bmw-showcase'
  | 'developer-portfolio'
  | 'graphics-editor-c';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  domain: Exclude<ProjectDomain, 'all'>;
  domainLabel: string;
  summary: string;
  stack: string[];
  buildFlow: string[];
  githubUrl: string;
  liveUrl?: string;
  visualKey: ProjectVisualKey;
  highlightNote?: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  yearOrScope: string;
  detail: string;
}

export interface SkillPillar {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  items: string[];
}

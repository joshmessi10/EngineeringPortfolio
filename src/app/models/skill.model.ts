export interface SkillItem {
  name: string;
  projects: string[];
}

export interface SkillGroup {
  id: string;
  items: SkillItem[];
}

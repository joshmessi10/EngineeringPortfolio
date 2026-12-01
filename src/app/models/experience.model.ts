export type ExperienceKind =
  'work' | 'research' | 'publication' | 'leadership' | 'education' | 'award';

export interface ExperienceEntry {
  id: string;
  kind: ExperienceKind;
  link?: { label: string; url: string };
}

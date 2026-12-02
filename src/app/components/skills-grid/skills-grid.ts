import { Component, computed, inject } from '@angular/core';
import { ActiveSectionService } from '../../core/active-section.service';
import { I18nService } from '../../core/i18n.service';
import { ProjectsService } from '../../core/projects.service';
import { SKILLS } from '../../data/skills';
import { SkillItem } from '../../models/skill.model';

interface SkillGroupView {
  id: string;
  title: string;
  items: SkillItem[];
}

@Component({
  selector: 'app-skills-grid',
  templateUrl: './skills-grid.html',
  styleUrl: './skills-grid.scss',
})
export class SkillsGridComponent {
  private readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);
  private readonly activeSection = inject(ActiveSectionService);

  readonly dict = this.i18n.dict;

  readonly groups = computed<SkillGroupView[]>(() => {
    const skills = this.dict().skills;
    return SKILLS.map((group) => ({
      id: group.id,
      title: skills.titles[group.id] ?? group.id,
      items:
        group.id === 'soft'
          ? group.items.map((item) => ({
              ...item,
              name: skills.softSkills[item.name] ?? item.name,
            }))
          : group.items,
    }));
  });

  goToProject(projectId: string): void {
    this.projectsService.expand(projectId);
    this.activeSection.scrollTo('projects');
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatChipsModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Frontend Development',
      icon: 'web',
      skills: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SASS', 'Responsive Design', 'Material UI']
    },
    {
      title: 'Backend Development',
      icon: 'storage',
      skills: ['Node.js', 'Java', 'RESTful APIs', 'GraphQL', '.NET', 'C#', 'Azure' ]
    },
    {
      title: 'Database',
      icon: 'cloud',
      skills: ['PostgreSQL', 'MySQL', 'AWS', 'Azure']
    },
    {
      title: 'Tools & Methods',
      icon: 'build',
      skills: ['Git', 'CI/CD', 'Agile', 'Scrum', 'Testing', 'VS Code', 'Postman']
    },
    {
      title: 'Engineering Skills',
      icon: 'engineering',
      skills: ['Process Optimization', 'Data Analysis', 'Systems Thinking', 'Lean Manufacturing', 'Six Sigma', 'Project Management']
    },
    {
      title: 'Soft Skills',
      icon: 'groups',
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Time Management', 'Adaptability', 'Discipline']
    }
  ];
}

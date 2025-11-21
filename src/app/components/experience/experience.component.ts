import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  experiences = [
    {
      title: 'Full Stack Software Engineer',
      company: 'Tech Company',
      period: '2024 - Present',
      icon: 'computer',
      description: 'Developing and maintaining full-stack applications using modern web technologies.',
      responsibilities: [
        'Design and implement RESTful APIs and microservices architecture',
        'Build responsive and dynamic user interfaces using Angular and React',
        'Optimize database queries and improve application performance',
        'Collaborate with cross-functional teams in Agile environment',
        'Mentor junior developers and conduct code reviews'
      ]
    },
    {
      title: 'Industrial Engineer',
      company: 'Manufacturing Company',
      period: '2021 - 2024',
      icon: 'precision_manufacturing',
      description: 'Applied engineering principles to optimize production processes and increase efficiency.',
      responsibilities: [
        'Analyzed and optimized production workflows using Lean Six Sigma',
        'Implemented process improvements that reduced waste by 25%',
        'Developed data-driven solutions for production planning',
        'Created automated reporting systems using Python',
        'Led cross-functional teams to achieve operational excellence'
      ]
    }
  ];

  education = [
    {
      degree: 'Bachelor of Science in Industrial Engineering',
      institution: 'University of San Carlos - Talamban Campus',
      period: '2015 - 2020',
      icon: 'school',
      highlights: [
        'Working Scholar',
        'Specialized in Operations Research and Systems Engineering',
        'Junior thesis on Process Optimization in Manufacturing',
        'Active member of Industrial Engineering Society',
        'Completed internships in manufacturing and process improvement'
      ]
    }
  ];
}

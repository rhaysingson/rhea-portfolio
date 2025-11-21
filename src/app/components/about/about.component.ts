import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  highlights = [
    {
      icon: 'school',
      title: 'Industrial Engineering',
      description: 'Graduate with strong analytical and problem-solving skills'
    },
    {
      icon: 'code',
      title: 'Full Stack Developer',
      description: 'Beginner level in both frontend and backend technologies'
    },
    {
      icon: 'directions_run',
      title: 'Competitive Runner',
      description: 'Podium finisher in 5km, 10km, 12km, and 16km races'
    },
    {
      icon: 'psychology',
      title: 'Problem Solver',
      description: 'Engineering mindset applied to software development'
    }
  ];
}

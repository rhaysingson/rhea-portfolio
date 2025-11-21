import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatTabsModule],
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.css']
})
export class AchievementsComponent {
  runningAchievements = [
    {
      distance: '5km Race',
      icon: 'sports_score',
      achievements: [
        { place: '4th Place', event: 'Gaisano Run 5K', time: '17:14', year: '2025' }
      ]
    },
    {
      distance: '10km Race',
      icon: 'emoji_events',
      achievements: [
        { place: '1st Place', event: 'HOKA Santa Barley TRA Leg 3 10K', time: '48:22', year: '2025' },
        { place: '2nd Place', event: 'CEBU RUN TO TOPS Marathon 10K', time: '1:20:03', year: '2025' },
        { place: '3rd Place', event: 'Talisay City Half Marathon 10K', time: '50:36', year: '2025' },
        { place: '3rd Place', event: 'PUMA Half Marathon 10K', time: '50:50', year: '2025' }
      ]
    },
    {
      distance: '12km Race',
      icon: 'military_tech',
      achievements: [
        { place: '1st Place', event: 'Decathlon Half Marathon 12K', time: '57:54', year: '2025' },
        { place: '1st Place', event: 'Grab SuperTakbo 12K', time: '1:00:08', year: '2025' },
        { place: '3rd Place', event: 'Discovery Marathon 12K', time: '59:13', year: '2025' },
        { place: '3rd Place', event: 'RH Half Marathon 12K', time: '1:16:45', year: '2025' }
      ]
    },
    {
      distance: '16km Race',
      icon: 'workspace_premium',
      achievements: [
        { place: '3rd Place', event: 'OceanJet RUN 16K', time: '1:33:34', year: '2025' }
      ]
    }
  ];

//   professionalAchievements = [
//     {
//       title: 'Process Optimization Award',
//       description: 'Reduced production time by 30% through innovative workflow redesign',
//       icon: 'emoji_events',
//       year: '2021'
//     },
//     {
//       title: 'Innovation in Software Development',
//       description: 'Led development of microservices architecture improving system scalability',
//       icon: 'lightbulb',
//       year: '2023'
//     },
//     {
//       title: 'Team Excellence Award',
//       description: 'Recognized for outstanding collaboration and mentorship',
//       icon: 'group',
//       year: '2023'
//     }
//   ];
}

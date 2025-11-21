import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  socialLinks = [
    { icon: 'facebook', url: 'https://facebook.com/yourprofile', label: 'Facebook' },
    { icon: 'chat', url: 'https://m.me/yourprofile', label: 'Messenger' },
    { icon: 'camera_alt', url: 'https://instagram.com/yourprofile', label: 'Instagram' },
    { icon: 'chat_bubble', url: 'https://twitter.com/yourprofile', label: 'Twitter' },
    { icon: 'music_note', url: 'https://tiktok.com/@yourprofile', label: 'TikTok' }
  ];
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, MatSidenavModule, MatListModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isMobileMenuOpen = false;

  menuItems = [
    { label: 'Home', link: '#home', icon: 'home' },
    { label: 'About', link: '#about', icon: 'person' },
    { label: 'Skills', link: '#skills', icon: 'code' },
    { label: 'Experience', link: '#experience', icon: 'work' },
    { label: 'Achievements', link: '#achievements', icon: 'emoji_events' },
    { label: 'Contact', link: '#contact', icon: 'contact_mail' }
  ];

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollToSection(link: string): void {
    const element = document.querySelector(link);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.isMobileMenuOpen = false; // Close menu after clicking
    }
  }
}

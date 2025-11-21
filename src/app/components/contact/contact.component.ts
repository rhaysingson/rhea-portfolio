import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatIconModule, 
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactInfo = [
    {
      icon: 'email',
      title: 'Email',
      value: 'rhaysingson@gmail.com',
      link: 'mailto:rhaysingson@gmail.com'
    },
    {
      icon: 'phone',
      title: 'Phone',
      value: '+63 976 3629 455',
      link: 'tel:+639763629455'
    },
    {
      icon: 'location_on',
      title: 'Location',
      value: 'Lapu-Lapu City, Philippines',
      link: ''
    }
  ];

  socialLinks = [
    { icon: 'link', name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
    { icon: 'link', name: 'GitHub', url: 'https://github.com/yourusername' },
    { icon: 'link', name: 'Twitter', url: 'https://twitter.com/yourusername' }
  ];

  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  myEmail = 'rhaysingson@gmail.com';

  onSubmit(): void {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Portfolio Contact from ${this.contactForm.name}`);
      const body = encodeURIComponent(
        `Name: ${this.contactForm.name}\n` +
        `Email: ${this.contactForm.email}\n\n` +
        `Message:\n${this.contactForm.message}`
      );
      
      // Open email client with pre-filled data
      window.location.href = `mailto:${this.myEmail}?subject=${subject}&body=${body}`;
      
      // Reset form after a short delay
      setTimeout(() => {
        this.contactForm = { name: '', email: '', message: '' };
        alert('Your email client should open with the message. Please send it from there.');
      }, 500);
    } else {
      alert('Please fill in all fields before submitting.');
    }
  }
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-photo-carousel',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './photo-carousel.component.html',
  styleUrls: ['./photo-carousel.component.css']
})
export class PhotoCarouselComponent implements OnInit, OnDestroy {
  currentIndex = 0;
  autoSlideInterval: any;

  // Add your running photos here
  runningPhotos = [
    {
      url: 'assets/photos/Grab Takbo Champion 12KM.jpg',
      caption: 'Grab Takbo Champion - 12KM'
    },
    {
      url: 'assets/photos/Run to Tops 2nd Place 10KM.jpg',
      caption: 'Run to Tops - 2nd Place 10KM'
    },
    {
      url: 'assets/photos/GrabTakbo Snap.jpg',
      caption: 'GrabTakbo Event'
    },
    {
      url: 'assets/photos/Run To Tops.jpg',
      caption: 'Run To Tops Event'
    },
    {
      url: 'assets/photos/Rhea Snap.jpg',
      caption: 'Running Moments'
    }
  ];

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000); // Auto slide every 4 seconds
  }

  stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.runningPhotos.length;
  }

  prevSlide(): void {
    this.currentIndex = this.currentIndex === 0 ? this.runningPhotos.length - 1 : this.currentIndex - 1;
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    this.stopAutoSlide();
    this.startAutoSlide(); // Restart auto slide after manual navigation
  }

  onMouseEnter(): void {
    this.stopAutoSlide();
  }

  onMouseLeave(): void {
    this.startAutoSlide();
  }
}

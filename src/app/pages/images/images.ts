import { Component, OnInit, signal } from '@angular/core';
import { DogService } from '../../services/dog';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-images',
  imports: [CommonModule, RouterLink],
  templateUrl: './images.html',
  styleUrl: './images.scss',
})
export class ImagesComponent implements OnInit {
  images = signal<any[]>([]);

  constructor(private dogService: DogService) {}

  ngOnInit() {
    this.loadImages();
  }

  loadImages() {
    this.dogService.getImages().subscribe((data: any) => {
      this.images.set(data);
    });
  }
}

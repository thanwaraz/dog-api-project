import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DogService } from '../../services/dog';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-breeds',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './breeds.html',
  styleUrl: './breeds.scss'
})
export class BreedsComponent implements OnInit {
  breeds: any[] = [];

  constructor(private dogService: DogService) {}

  ngOnInit() {
    console.log('Breeds page loaded');

    this.dogService.getBreeds().subscribe({
      next: (data: any) => {
        console.log('API data:', data);
        this.breeds = data;
      },
      error: (err) => {
        console.error('API error:', err);
      }
    });
  }
}
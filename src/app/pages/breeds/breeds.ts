import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DogService } from '../../services/dog';

@Component({
  selector: 'app-breeds',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './breeds.html',
  styleUrl: './breeds.scss'
})
export class BreedsComponent implements OnInit {
  breeds = signal<any[]>([]);

  constructor(private dogService: DogService) {}

  ngOnInit() {
    console.log('Breeds page loaded');

    this.dogService.getBreeds().subscribe({
      next: (data: any) => {
        console.log('API data:', data);
        this.breeds.set(data);
      },
      error: (err) => {
        console.error('API error:', err);
      }
    });
  }
}
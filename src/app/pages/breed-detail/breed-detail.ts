import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DogService } from '../../services/dog';

@Component({
  selector: 'app-breed-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './breed-detail.html',
  styleUrl: './breed-detail.scss',
})
export class BreedDetailComponent implements OnInit {
  breed = signal<any | null>(null);
  imageUrl = signal('');

  constructor(
    private route: ActivatedRoute,
    private dogService: DogService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.dogService.getBreeds().subscribe({
      next: (data: any) => {
        const found = data.find((breed: any) => breed.id == id);
        console.log('Breed detail:', found);
        this.breed.set(found ?? null);
      },
      error: (err) => {
        console.error('Breed detail error:', err);
      }
    });

    this.dogService.getImageByBreedId(id).subscribe({
      next: (data: any) => {
        if (data.length > 0) {
          this.imageUrl.set(data[0].url);
        }
      },
      error: (err) => {
        console.error('Image error:', err);
      }
    });
  }
}
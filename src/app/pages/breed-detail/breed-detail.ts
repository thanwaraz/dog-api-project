import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DogService } from '../../services/dog';

@Component({
  selector: 'app-breed-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breed-detail.html',
})
export class BreedDetailComponent implements OnInit {
  breed: any = null;
  imageUrl: string = '';

  constructor(
    private route: ActivatedRoute,
    private dogService: DogService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) return;

    this.dogService.getBreeds().subscribe({
      next: (data: any) => {
        this.breed = data.find((breed: any) => breed.id == id);
        console.log('Breed detail:', this.breed);
      },
      error: (err) => {
        console.error('Breed detail error:', err);
      }
    });

    this.dogService.getImageByBreedId(id).subscribe({
      next: (data: any) => {
        if (data.length > 0) {
          this.imageUrl = data[0].url;
        }
      },
      error: (err) => {
        console.error('Image error:', err);
      }
    });
  }
}
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';
import { DogService } from '../../services/dog';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormField],
  templateUrl: './search.html',
  styleUrl: './search.scss'
})
export class SearchComponent implements OnInit {
  breeds: any[] = [];
  results: any[] = [];
  selectedBreedName = '';

  searchModel = signal({
    breedId: ''
  });

  searchForm = form(this.searchModel);

  constructor(private dogService: DogService) {}

  ngOnInit() {
    this.dogService.getBreeds().subscribe({
      next: (data: any) => {
        this.breeds = data;
      },
      error: (err) => {
        console.error('Breed load error:', err);
      }
    });
  }

  onSearch() {
    const breedId = this.searchModel().breedId;

    if (!breedId) {
      this.results = [];
      this.selectedBreedName = '';
      return;
    }

    const selectedBreed = this.breeds.find((breed) => breed.id == breedId);
    this.selectedBreedName = selectedBreed ? selectedBreed.name : '';

    this.dogService.getImagesByBreedId(breedId).subscribe({
      next: (data: any) => {
        console.log('Search results:', data);
        this.results = data;
      },
      error: (err) => {
        console.error('Search error:', err);
      }
    });
  }
}
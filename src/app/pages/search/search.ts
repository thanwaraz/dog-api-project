import { Component, OnInit, signal, computed } from '@angular/core';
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
  breeds = signal<any[]>([]);
  results = signal<any[]>([]);
  selectedBreedName = signal('');

  searchModel = signal({
    breedId: ''
  });

  searchForm = form(this.searchModel);

  resultCount = computed(() => this.results().length);

  constructor(private dogService: DogService) {}

  ngOnInit() {
    this.dogService.getBreeds().subscribe({
      next: (data: any) => {
        this.breeds.set(data);
      },
      error: (err) => {
        console.error('Breed load error:', err);
      }
    });
  }

  onSearch() {
    const breedId = this.searchModel().breedId;

    if (!breedId) {
      this.results.set([]);
      this.selectedBreedName.set('');
      return;
    }

    const selectedBreed = this.breeds().find((breed) => breed.id == breedId);
    this.selectedBreedName.set(selectedBreed ? selectedBreed.name : '');

    this.dogService.getImageByBreedId(breedId).subscribe({
      next: (data: any) => {
        console.log('Search results:', data);
        this.results.set(data);
      },
      error: (err) => {
        console.error('Search error:', err);
      }
    });
  }

  onClear() {
    this.searchModel.set({
      breedId: ''
    });
    this.results.set([]);
    this.selectedBreedName.set('');
  }
}
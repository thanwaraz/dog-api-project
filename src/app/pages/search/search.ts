import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';
import { DogService } from '../../services/dog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormField],
  templateUrl: './search.html',
  styleUrl: './search.scss'
})
export class SearchComponent implements OnInit {
  breeds = signal<any[]>([]);
  searchText = signal('');
  showDropdown = signal(false);

  // filter ตามที่พิมพ์
  filteredBreeds = computed(() => {
    const text = this.searchText().toLowerCase();

    return this.breeds().filter(b =>
      b.name.toLowerCase().includes(text)
    );
  });

  searchModel = signal({
    breedId: ''
  });

  searchForm = form(this.searchModel);

  constructor(
    private dogService: DogService,
    private router: Router
  ) {}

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

  // search → ไป detail
  onSearch() {
    const breedId = this.searchModel().breedId;

    if (!breedId) return;

    this.showDropdown.set(false); // ✅ ปิด dropdown
    this.router.navigate(['/breeds', breedId]);
  }

  // ตอนพิมพ์
  onInput(event: any) {
    const value = event.target.value;
    this.searchText.set(value);
    this.showDropdown.set(true);
  }

  // เลือกจาก dropdown
  selectBreed(breed: any) {
    this.searchModel.set({ breedId: breed.id });
    this.searchText.set(breed.name);
    this.showDropdown.set(false);
  }

  // clear
  onClear() {
    this.searchModel.set({ breedId: '' });
    this.searchText.set('');
    this.showDropdown.set(false);
  }
}
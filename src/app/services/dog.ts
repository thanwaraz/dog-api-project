import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DogService {

  constructor(private http: HttpClient) {}

  getBreeds() {
    return this.http.get('https://api.thedogapi.com/v1/breeds');
  }

  getImages() {
    return this.http.get('https://api.thedogapi.com/v1/images/search?limit=10');
  }
}
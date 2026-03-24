import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DogService {
  private apiUrl = 'https://api.thedogapi.com/v1';
  private apiKey = 'live_UdFOqt71vEAm3wNVan1A5A00rYSmfEj67btX3ilFGoSdSm2CpPzL04df0ZfuJLSh';

  constructor(private http: HttpClient) { }

  getBreeds() {
    return this.http.get(`${this.apiUrl}/breeds`, {
      headers: new HttpHeaders({
        'x-api-key': this.apiKey
      })
    });
  }

  getImages() {
    return this.http.get(`${this.apiUrl}/images/search?limit=10`, {
      headers: new HttpHeaders({
        'x-api-key': this.apiKey
      })
    });
  }

  getBreedById(id: string) {
    return this.http.get(`https://api.thedogapi.com/v1/breeds/${id}`, {
      headers: new HttpHeaders({
        'x-api-key': this.apiKey
      })
    });
  }

  getImageByBreedId(id: string) {
  return this.http.get(
    `https://api.thedogapi.com/v1/images/search?limit=9&breed_ids=${id}&has_breeds=true`,
    {
      headers: new HttpHeaders({
        'x-api-key': this.apiKey
      })
    }
  );
}
}
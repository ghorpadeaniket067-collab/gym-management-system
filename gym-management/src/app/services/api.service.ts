import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  base = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post(this.base + '/register', data);
  }

  login(data: any) {
    return this.http.post(this.base + '/login', data);
  }

  addMember(data: any) {
    return this.http.post(this.base + '/members', data);
  }

  getMembers() {
    return this.http.get(this.base + '/members');
  }
}

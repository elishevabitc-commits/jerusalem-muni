import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Resident } from '../models/resident';
import { Payment } from '../models/payment';

@Injectable({
  providedIn: 'root'
})
export class ResidentService {
  private readonly apiUrl = 'http://localhost:5232/residents';

  constructor(private http: HttpClient) {}

  getResidents(): Observable<Resident[]> {
    return this.http.get<Resident[]>(this.apiUrl);
  }

  getResidentById(id: number): Observable<Resident> {
    return this.http.get<Resident>(`${this.apiUrl}/${id}`);
  }

  addPayment(residentId: number, payment: Omit<Payment, 'id'>): Observable<Resident> {
    return this.http.post<Resident>(`${this.apiUrl}/${residentId}/payments`, payment);
  }
}

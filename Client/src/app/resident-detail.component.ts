import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize, Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ResidentService } from './services/resident.service';
import { Resident } from './models/resident';
import { Payment } from './models/payment';

@Component({
  selector: 'app-resident-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div *ngIf="loading">טוען פרטי תושב...</div>
    <div *ngIf="!loading && error" class="error">{{ error }}</div>
    <section *ngIf="!loading && resident">
      <h2>תושב: {{ resident.name }}</h2>
      <p><strong>מזהה:</strong> {{ resident.id }}</p>
      <h3>תשלומים</h3>
      <table>
        <thead>
          <tr><th>Id</th><th>Type</th><th>Amount</th><th>Date</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of resident.payments">
            <td>{{ p.id }}</td>
            <td>{{ p.type }}</td>
            <td>{{ p.amount }}</td>
            <td>{{ p.date }}</td>
          </tr>
        </tbody>
      </table>
      <div class="add-payment">
        <h4>הוסף תשלום</h4>
        <div>
          <label>סוג
            <select [(ngModel)]="paymentType">
              <option value="debt">debt</option>
              <option value="credit">credit</option>
            </select>
          </label>
        </div>
        <div>
          <label>סכום
            <input type="number" [(ngModel)]="paymentAmount" min="1" />
          </label>
        </div>
        <div>
          <label>תאריך
            <input type="date" [(ngModel)]="paymentDate" />
          </label>
        </div>
        <button (click)="addPayment()" [disabled]="isPaymentSaving">הוסף תשלום</button>
      </div>
      <div class="actions">
        <a routerLink="/">חזור לרשימה</a>
      </div>
    </section>
  `,
  styles: [
    'table { border-collapse: collapse; width: 100%; margin-top: 0.5rem; }',
    'th, td { border: 1px solid #ccc; padding: 0.3rem; }',
    '.error { color: red; margin-top: 1rem; }',
    '.actions { margin-top: 1rem; }',
    '.add-payment { border: 1px solid #ccc; padding: 0.5rem; margin-top: 1rem; max-width: 400px; }',
    '.add-payment h4 { margin: 0.2rem 0; }',
    '.add-payment div { margin: 0.3rem 0; }',
    '.debug { margin-top: 0.5rem; color: #666; font-size: 0.9rem; }'
  ]
})
export class ResidentDetailComponent implements OnInit, OnDestroy {
  resident: Resident | null = null;
  loading = false;
  error = '';
  currentId: number | null = null;
  paymentType = 'debt';
  paymentAmount = 0;
  paymentDate = '';
  isPaymentSaving = false;
  private routeSub?: Subscription;

  constructor(private route: ActivatedRoute, private residentService: ResidentService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.routeSub = this.route.paramMap.subscribe((params) => {
      this.loadResident(params.get('id'));
    });
  }

  ngOnDestroy() {
    this.routeSub?.unsubscribe();
  }

  private loadResident(idParam: string | null) {
    this.loading = true;
    this.error = '';
    this.resident = null;

    console.log('ResidentDetail: idParam', idParam);
    const id = Number(idParam);
    this.currentId = id;
    if (!idParam) {
      this.error = 'מזהה תושב לא נמצא';
      this.loading = false;
      return;
    }
    if (isNaN(id) || id <= 0) {
      this.error = 'מזהה תושב לא חוקי';
      this.loading = false;
      return;
    }

    this.residentService.getResidentById(id)
      .pipe(
        finalize(() => {
          console.log('ResidentDetail: finalize loading false');
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data) => {
          console.log('ResidentDetail: got data', data);
          this.resident = data;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('ResidentDetail: getResidentById error', err);
          this.error = 'לא הצלחנו להביא את פרטי התושב';
          this.cdr.detectChanges();
        }
      });
  }

  addPayment() {
    if (!this.resident || !this.currentId) {
      return;
    }
    if (!this.paymentDate || this.paymentAmount <= 0) {
      this.error = 'אנא מלא תאריך וסכום תקין';
      return;
    }

    this.isPaymentSaving = true;
    const payload: Omit<Payment, 'id'> = {
      residentId: this.currentId,
      type: this.paymentType,
      amount: this.paymentAmount,
      date: this.paymentDate
    };

    this.residentService.addPayment(this.currentId, payload).pipe(finalize(() => {
      this.isPaymentSaving = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (data) => {
        this.resident = data;
        this.error = '';
        this.paymentAmount = 0;
        this.paymentDate = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ResidentDetail: addPayment error', err);
        this.error = 'שגיאה בהוספת תשלום';
        this.cdr.detectChanges();
      }
    });
  }
}


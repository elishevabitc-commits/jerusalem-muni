import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ResidentService } from './services/resident.service';
import { Resident } from './models/resident';

@Component({
  selector: 'app-resident-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section>
      <h2>Residents</h2>
      <div *ngIf="!hasLoaded">טוען...</div>
      <div *ngIf="hasLoaded && error" class="error">{{ error }}</div>
      <ul *ngIf="hasLoaded && residents.length > 0">
        <li *ngFor="let resident of residents" (click)="selectResident(resident)">
          <a [routerLink]="['/residents', resident.id]">{{ resident.name }}</a>
        </li>
      </ul>
      <div *ngIf="hasLoaded && !error && residents.length === 0">לא נמצאו תושבים</div>
    </section>
  `,
  styles: [
    'section { padding: 1rem; }',
    'ul { list-style: none; padding: 0; }',
    'li { margin: 0.5rem 0; cursor: pointer; }',
    '.error { color: red; }'
  ]
})
export class ResidentListComponent implements OnInit {
  residents: Resident[] = [];
  error = '';
  hasLoaded = false;

  constructor(
    private residentService: ResidentService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.hasLoaded = false;
    this.error = '';
    console.log('ResidentList: ngOnInit - start');
    this.residentService.getResidents().subscribe({
      next: (data) => {
        console.log('ResidentList: next', data?.length, data);
        this.residents = data;
        this.hasLoaded = true;
        if (data.length === 0) {
          this.error = 'לא נמצאו תושבים';
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ResidentList: error', err);
        this.error = 'שגיאה בטעינת תושבים';
        this.hasLoaded = true;
        this.cdr.detectChanges();
      }
    });
  }

  selectResident(resident: Resident) {
    this.router.navigate(['/residents', resident.id]);
  }
}

import { Routes } from '@angular/router';
import { ResidentListComponent } from './resident-list.component';
import { ResidentDetailComponent } from './resident-detail.component';

export const routes: Routes = [
  { path: '', component: ResidentListComponent },
  { path: 'residents/:id', component: ResidentDetailComponent },
  { path: '**', redirectTo: '' }
];

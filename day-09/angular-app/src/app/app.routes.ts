import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard.component';
import { FacilityListComponent } from './pages/facility-list.component';
import { FacilityDetailComponent } from './pages/facility-detail.component';
import { InspectionFormComponent } from './pages/inspection-form.component';
import { InspectionHistoryComponent } from './pages/inspection-history.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'facilities', component: FacilityListComponent },
  { path: 'facilities/:id', component: FacilityDetailComponent },
  { path: 'inspections/new', component: InspectionFormComponent },
  { path: 'inspections/history', component: InspectionHistoryComponent },
  { path: '**', redirectTo: '' },
];

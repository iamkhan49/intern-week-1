import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { FacilityService } from '../services/facility.service';
import { Facility, Inspection } from '../models/facility.model';

@Component({
  selector: 'app-facility-detail', standalone: true, imports: [CommonModule, RouterLink],
  template: `
    <a routerLink="/facilities">Back to facilities</a>
    <ng-container *ngIf="facility; else missing">
      <h2>{{ facility.name }}</h2>
      <p>{{ facility.type }} · {{ facility.location }}</p>
      <p>Cleanliness: {{ facility.cleanlinessScore }}/10 · Status: {{ facility.status }}
         · Open complaints: {{ facility.openComplaints }}</p>
      <h3>Inspection history</h3>
      <ul><li *ngFor="let i of history">
        {{ i.inspectedAt }} — {{ i.inspector }}: {{ i.cleanlinessScore }}/10. {{ i.notes }}
      </li></ul>
      <p *ngIf="!history.length">No inspections recorded yet.</p>
    </ng-container>
    <ng-template #missing><p>Facility not found.</p></ng-template>`,
})
export class FacilityDetailComponent implements OnInit {
  facility?: Facility; history: Inspection[] = [];
  constructor(private route: ActivatedRoute, private facilities: FacilityService) {}
  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => this.facilities.getFacility(Number(params.get('id')))),
    ).subscribe(f => {
      this.facility = f;
      if (f) this.facilities.getInspections().subscribe(list =>
        (this.history = list.filter(i => i.facilityId === f.id)));
    });
  }
}

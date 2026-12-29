import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FacilityService } from '../services/facility.service';
import { Inspection } from '../models/facility.model';

@Component({
  selector: 'app-inspection-history', standalone: true, imports: [CommonModule],
  template: `
    <h2>Inspection History</h2>
    <table><thead><tr><th>Date</th><th>Facility</th><th>Inspector</th>
      <th>Cleanliness</th><th>Odour</th><th>Waste</th><th>Notes</th></tr></thead>
    <tbody><tr *ngFor="let i of inspections">
      <td>{{ i.inspectedAt }}</td><td>{{ i.facilityName || i.facilityId }}</td>
      <td>{{ i.inspector }}</td><td>{{ i.cleanlinessScore }}</td>
      <td>{{ i.odorScore }}</td><td>{{ i.wasteScore }}</td><td>{{ i.notes }}</td>
    </tr></tbody></table>`,
  styles: [`table{width:100%;background:#fff;border-collapse:collapse} td,th{padding:.5rem;text-align:left}`],
})
export class InspectionHistoryComponent implements OnInit {
  inspections: Inspection[] = [];
  constructor(private service: FacilityService) {}
  ngOnInit(): void {
    this.service.getInspections().subscribe(list =>
      (this.inspections = [...list].sort((a, b) => b.inspectedAt.localeCompare(a.inspectedAt))));
  }
}

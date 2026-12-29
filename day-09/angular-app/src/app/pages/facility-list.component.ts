import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../services/facility.service';
import { Facility } from '../models/facility.model';

@Component({
  selector: 'app-facility-list', standalone: true, imports: [CommonModule, RouterLink],
  template: `
    <h2>Facilities</h2>
    <label>Search <input type="search" (input)="search = $any($event.target).value"></label>
    <label>Status
      <select (change)="status = $any($event.target).value">
        <option value="">All</option><option value="good">Good</option>
        <option value="needs_attention">Needs attention</option><option value="poor">Poor</option>
      </select></label>
    <label>Sort
      <select (change)="sortBy = $any($event.target).value">
        <option value="cleanliness">Cleanliness (worst first)</option>
        <option value="name">Name</option><option value="complaints">Open complaints</option>
      </select></label>
    <table><thead><tr><th>Name</th><th>Location</th><th>Score</th><th>Status</th><th>Complaints</th></tr></thead>
    <tbody><tr *ngFor="let f of visible">
      <td><a [routerLink]="['/facilities', f.id]">{{ f.name }}</a></td>
      <td>{{ f.location }}</td><td>{{ f.cleanlinessScore }}/10</td>
      <td>{{ f.status }}</td><td>{{ f.openComplaints }}</td></tr></tbody></table>
    <p *ngIf="!visible.length">No facilities match.</p>`,
  styles: [`table{width:100%;background:#fff;border-collapse:collapse} td,th{padding:.5rem;text-align:left} label{margin-right:1rem}`],
})
export class FacilityListComponent implements OnInit {
  all: Facility[] = []; search = ''; status = ''; sortBy = 'cleanliness';
  constructor(private facilities: FacilityService) {}
  ngOnInit(): void { this.facilities.getFacilities().subscribe(list => (this.all = list)); }
  get visible(): Facility[] {
    const term = this.search.trim().toLowerCase();
    const filtered = this.all.filter(f =>
      (!term || `${f.name} ${f.location} ${f.type}`.toLowerCase().includes(term)) &&
      (!this.status || f.status === this.status));
    return filtered.sort((a, b) =>
      this.sortBy === 'name' ? a.name.localeCompare(b.name)
      : this.sortBy === 'complaints' ? b.openComplaints - a.openComplaints
      : a.cleanlinessScore - b.cleanlinessScore);
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../services/facility.service';
import { DashboardMetrics, Facility } from '../models/facility.model';

@Component({
  selector: 'app-dashboard', standalone: true, imports: [CommonModule, RouterLink],
  template: `
    <h2>Dashboard</h2>
    <section class="cards" *ngIf="metrics">
      <article>Total facilities<strong>{{ metrics.totalFacilities }}</strong></article>
      <article>Average cleanliness<strong>{{ metrics.averageCleanliness }}/10</strong></article>
      <article>Poor facilities<strong>{{ metrics.poorFacilities }}</strong></article>
      <article>Open complaints<strong>{{ metrics.openComplaints }}</strong></article>
    </section>
    <h3>Needs attention first</h3>
    <ul><li *ngFor="let f of worst">
      <a [routerLink]="['/facilities', f.id]">{{ f.name }}</a> — {{ f.cleanlinessScore }}/10 ({{ f.status }})
    </li></ul>`,
  styles: [`.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem}
    article{background:#fff;padding:1rem;border-radius:8px} strong{display:block;font-size:1.8rem}`],
})
export class DashboardComponent implements OnInit {
  metrics?: DashboardMetrics;
  worst: Facility[] = [];
  constructor(private facilities: FacilityService) {}
  ngOnInit(): void {
    this.facilities.getMetrics().subscribe(m => (this.metrics = m));
    this.facilities.getFacilities().subscribe(list =>
      (this.worst = [...list].sort((a, b) => a.cleanlinessScore - b.cleanlinessScore).slice(0, 3)));
  }
}

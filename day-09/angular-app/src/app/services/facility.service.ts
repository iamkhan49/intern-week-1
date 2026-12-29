import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { DashboardMetrics, Facility, Inspection } from '../models/facility.model';
import { environment } from '../../environments/environment';

/** Mock data so the dashboard still works before the Day 8/10 API is running. */
const MOCK_FACILITIES: Facility[] = [
  { id: 1, name: 'Central Library Washroom', type: 'washroom', location: 'Library, Floor 1', cleanlinessScore: 5.4, status: 'poor', openComplaints: 2 },
  { id: 2, name: 'Main Canteen', type: 'canteen', location: 'Main Block', cleanlinessScore: 7.8, status: 'good', openComplaints: 0 },
  { id: 3, name: 'Hostel Block A Washroom', type: 'washroom', location: 'Hostel A, Floor 2', cleanlinessScore: 4.6, status: 'poor', openComplaints: 2 },
  { id: 4, name: 'Engineering Block Lobby', type: 'lobby', location: 'Engineering Block', cleanlinessScore: 8.6, status: 'good', openComplaints: 0 },
  { id: 5, name: 'Sports Complex Changing Room', type: 'changing_room', location: 'Sports Complex', cleanlinessScore: 6.2, status: 'needs_attention', openComplaints: 1 },
  { id: 6, name: 'Auditorium Foyer', type: 'lobby', location: 'Auditorium', cleanlinessScore: 9.1, status: 'good', openComplaints: 0 },
];

const MOCK_INSPECTIONS: Inspection[] = [
  { id: 1, facilityId: 1, facilityName: 'Central Library Washroom', inspector: 'Sneha Deshmukh', cleanlinessScore: 5.4, odorScore: 4.5, wasteScore: 5.0, notes: 'Deep clean needed', inspectedAt: '2026-12-08' },
  { id: 2, facilityId: 3, facilityName: 'Hostel Block A Washroom', inspector: 'Sneha Deshmukh', cleanlinessScore: 4.6, odorScore: 3.8, wasteScore: 4.2, notes: 'Blocked drain', inspectedAt: '2026-12-08' },
  { id: 3, facilityId: 2, facilityName: 'Main Canteen', inspector: 'Rahul Patil', cleanlinessScore: 7.8, odorScore: 8.0, wasteScore: 7.5, notes: 'Satisfactory', inspectedAt: '2026-12-08' },
];

@Injectable({ providedIn: 'root' })
export class FacilityService {
  constructor(private http: HttpClient) {}

  getFacilities(): Observable<Facility[]> {
    // Real API first; if it is offline, fall back to mock data instead of breaking.
    return this.http.get<Facility[]>(`${environment.apiUrl}/facilities`).pipe(
      catchError(() => of(MOCK_FACILITIES)),
    );
  }

  getFacility(id: number): Observable<Facility | undefined> {
    return this.getFacilities().pipe(map(list => list.find(f => f.id === id)));
  }

  getInspections(): Observable<Inspection[]> {
    return this.http.get<Inspection[]>(`${environment.apiUrl}/inspections`).pipe(
      catchError(() => of(MOCK_INSPECTIONS)),
    );
  }

  submitInspection(payload: Omit<Inspection, 'id' | 'inspectedAt'>): Observable<Inspection> {
    return this.http.post<Inspection>(`${environment.apiUrl}/inspections`, payload).pipe(
      // Offline demo fallback: echo the submission back with a temporary id.
      catchError(() => of({ ...payload, id: Date.now(), inspectedAt: new Date().toISOString().slice(0, 10) })),
    );
  }

  getMetrics(): Observable<DashboardMetrics> {
    return this.getFacilities().pipe(map(list => ({
      totalFacilities: list.length,
      averageCleanliness: list.length
        ? Math.round((list.reduce((s, f) => s + f.cleanlinessScore, 0) / list.length) * 10) / 10 : 0,
      poorFacilities: list.filter(f => f.status === 'poor').length,
      openComplaints: list.reduce((s, f) => s + f.openComplaints, 0),
    })));
  }
}

export type FacilityStatus = 'good' | 'needs_attention' | 'poor';

export interface Facility {
  id: number; name: string; type: string; location: string;
  cleanlinessScore: number; status: FacilityStatus; lastCleanedAt?: string;
  openComplaints: number;
}

export interface Inspection {
  id: number; facilityId: number; facilityName?: string; inspector: string;
  cleanlinessScore: number; odorScore: number; wasteScore: number;
  notes?: string; inspectedAt: string;
}

export interface DashboardMetrics {
  totalFacilities: number; averageCleanliness: number;
  poorFacilities: number; openComplaints: number;
}

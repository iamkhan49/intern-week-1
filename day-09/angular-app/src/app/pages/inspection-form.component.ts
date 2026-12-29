import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FacilityService } from '../services/facility.service';
import { Facility } from '../models/facility.model';

@Component({
  selector: 'app-inspection-form', standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>New Inspection</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Facility
        <select formControlName="facilityId">
          <option [ngValue]="null">Choose…</option>
          <option *ngFor="let f of facilities" [ngValue]="f.id">{{ f.name }}</option>
        </select></label>
      <label>Inspector <input formControlName="inspector"></label>
      <label>Cleanliness (0-10) <input type="number" min="0" max="10" step="0.1" formControlName="cleanlinessScore"></label>
      <label>Odour (0-10) <input type="number" min="0" max="10" step="0.1" formControlName="odorScore"></label>
      <label>Waste (0-10) <input type="number" min="0" max="10" step="0.1" formControlName="wasteScore"></label>
      <label>Notes <textarea formControlName="notes"></textarea></label>
      <p class="error" *ngIf="form.invalid && form.touched">
        Fill every required field; scores must be between 0 and 10.</p>
      <button type="submit" [disabled]="form.invalid">Submit inspection</button>
      <p *ngIf="message">{{ message }}</p>
    </form>`,
  styles: [`label{display:block;margin:.7rem 0} input,select,textarea{display:block;width:100%;max-width:420px;padding:.45rem} .error{color:#b00020}`],
})
export class InspectionFormComponent implements OnInit {
  facilities: Facility[] = []; message = '';
  form = this.fb.group({
    facilityId: [null as number | null, Validators.required],
    inspector: ['', [Validators.required, Validators.minLength(2)]],
    cleanlinessScore: [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]],
    odorScore: [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]],
    wasteScore: [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]],
    notes: [''],
  });
  constructor(private fb: FormBuilder, private service: FacilityService) {}
  ngOnInit(): void { this.service.getFacilities().subscribe(list => (this.facilities = list)); }
  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.service.submitInspection({
      facilityId: v.facilityId!, inspector: v.inspector!,
      cleanlinessScore: v.cleanlinessScore!, odorScore: v.odorScore!,
      wasteScore: v.wasteScore!, notes: v.notes ?? '',
    }).subscribe(saved => {
      this.message = `Inspection saved (id ${saved.id}).`;
      this.form.reset();
    });
  }
}

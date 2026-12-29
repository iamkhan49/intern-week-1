'use strict';
/* Smart Facility Management Dashboard — no libraries.
   Data persists in localStorage; seed data below matches Day 8 SQL / Day 9 mock.
   predictHygieneRisk mirrors ../ml/hygiene-risk.js (Day 4 logic) inline so this
   folder works standalone on GitHub Pages with only relative paths. */

const STORAGE_KEY = 'smartFacilityDataV1';

function seedData() {
  return {
    facilities: [
      { id: 1, name: 'Central Library Washroom', type: 'washroom', location: 'Library, Floor 1', cleanliness: 5.4, odor: 4.5, waste: 5.0, footfall: 220, hoursSinceCleaning: 14 },
      { id: 2, name: 'Main Canteen', type: 'canteen', location: 'Main Block, Ground Floor', cleanliness: 7.8, odor: 8.0, waste: 7.5, footfall: 350, hoursSinceCleaning: 4 },
      { id: 3, name: 'Hostel Block A Washroom', type: 'washroom', location: 'Hostel A, Floor 2', cleanliness: 4.6, odor: 3.8, waste: 4.2, footfall: 140, hoursSinceCleaning: 26 },
      { id: 4, name: 'Engineering Block Lobby', type: 'lobby', location: 'Engineering Block', cleanliness: 8.6, odor: 9.0, waste: 8.4, footfall: 180, hoursSinceCleaning: 6 },
      { id: 5, name: 'Sports Complex Changing Room', type: 'changing_room', location: 'Sports Complex', cleanliness: 6.2, odor: 6.0, waste: 5.8, footfall: 90, hoursSinceCleaning: 9 },
      { id: 6, name: 'Auditorium Foyer', type: 'lobby', location: 'Auditorium', cleanliness: 9.1, odor: 9.2, waste: 9.0, footfall: 60, hoursSinceCleaning: 3 },
    ],
    inspections: [
      { id: 1, facilityId: 1, inspector: 'Sneha Deshmukh', cleanliness: 5.4, odor: 4.5, waste: 5.0, notes: 'Odour reported; deep clean needed', date: '2026-12-08' },
      { id: 2, facilityId: 3, inspector: 'Sneha Deshmukh', cleanliness: 4.6, odor: 3.8, waste: 4.2, notes: 'Blocked drain', date: '2026-12-08' },
      { id: 3, facilityId: 2, inspector: 'Rahul Patil', cleanliness: 7.8, odor: 8.0, waste: 7.5, notes: 'Kitchen area satisfactory', date: '2026-12-08' },
    ],
    complaints: [
      { id: 1, facilityId: 1, reporter: 'Kavita Rao', category: 'odour', description: 'Strong odour near entrance', priority: 'high', status: 'open', date: '2026-12-08' },
      { id: 2, facilityId: 1, reporter: 'Vikram Singh', category: 'waste', description: 'Overflowing bin', priority: 'medium', status: 'in_progress', date: '2026-12-08' },
      { id: 3, facilityId: 3, reporter: 'Kavita Rao', category: 'plumbing', description: 'Blocked drain', priority: 'high', status: 'open', date: '2026-12-08' },
      { id: 4, facilityId: 3, reporter: 'Vikram Singh', category: 'cleanliness', description: 'Floor not mopped', priority: 'medium', status: 'open', date: '2026-12-07' },
      { id: 5, facilityId: 5, reporter: 'Kavita Rao', category: 'safety', description: 'Wet changing-room floor', priority: 'high', status: 'in_progress', date: '2026-12-08' },
      { id: 6, facilityId: 2, reporter: 'Vikram Singh', category: 'waste', description: 'Litter near tables', priority: 'low', status: 'resolved', date: '2026-12-06' },
    ],
  };
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.facilities)) return saved;
  } catch (err) { /* corrupted storage -> fall back to seed */ }
  return seedData();
}
let data = loadData();
let selectedFacilityId = data.facilities[0] ? data.facilities[0].id : null;

function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function facilityById(id) { return data.facilities.find((f) => f.id === id); }
function openComplaints(facilityId) {
  return data.complaints.filter((c) => c.facilityId === facilityId && c.status !== 'resolved').length;
}
function statusOf(facility) {
  if (facility.cleanliness < 6) return 'poor';
  if (facility.cleanliness < 7.5) return 'needs_attention';
  return 'good';
}

/* Day 4 hygiene-risk logic (see ../ml/hygiene-risk.js): weighted score 0-100.
   Higher cleanliness/odor/waste scores are better; more complaints, footfall
   and hours since cleaning raise the risk. */
function predictHygieneRisk(input) {
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number(n) || 0));
  const cleanliness = clamp(input.cleanliness, 0, 10);
  const odor = clamp(input.odor, 0, 10);
  const waste = clamp(input.waste, 0, 10);
  const complaints = clamp(input.complaints, 0, 20);
  const footfall = clamp(input.footfall, 0, 500);
  const hours = clamp(input.hoursSinceCleaning, 0, 72);
  const score = Math.round(
    (10 - cleanliness) * 4 + (10 - odor) * 2.5 + (10 - waste) * 2.5 +
    Math.min(complaints, 10) * 1.5 + (footfall / 500) * 5 + (hours / 72) * 5);
  const label = score >= 55 ? 'High' : score >= 30 ? 'Medium' : 'Low';
  const reasons = [];
  if (cleanliness < 6) reasons.push('low cleanliness score');
  if (odor < 6) reasons.push('odour problem');
  if (waste < 6) reasons.push('waste not cleared');
  if (complaints >= 3) reasons.push('several open complaints');
  if (hours >= 24) reasons.push('not cleaned for over a day');
  return { score, label, reasons };
}
function riskOf(facility) {
  return predictHygieneRisk({ ...facility, complaints: openComplaints(facility.id) });
}

/* ---------- rendering ---------- */
const $ = (id) => document.getElementById(id);

function renderMetrics() {
  const total = data.facilities.length;
  const avg = total ? data.facilities.reduce((s, f) => s + f.cleanliness, 0) / total : 0;
  const poor = data.facilities.filter((f) => statusOf(f) === 'poor').length;
  const open = data.complaints.filter((c) => c.status !== 'resolved').length;
  const highRisk = data.facilities.filter((f) => riskOf(f).label === 'High').length;
  const cards = [
    [total, 'Facilities'], [avg.toFixed(1) + '/10', 'Average cleanliness'],
    [poor, 'Poor facilities'], [open, 'Open complaints'],
    [data.inspections.length, 'Inspections'], [highRisk, 'High hygiene risk'],
  ];
  $('metrics').innerHTML = cards.map(([value, label]) =>
    `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`).join('');
}

function drawBarChart() {
  const canvas = $('cleanliness-chart'); const ctx = canvas.getContext('2d');
  const { width, height } = canvas; ctx.clearRect(0, 0, width, height);
  const facilities = [...data.facilities].sort((a, b) => a.cleanliness - b.cleanliness);
  const chartH = height - 70; const barW = Math.min(70, (width - 60) / Math.max(facilities.length, 1) - 14);
  const colors = { good: '#1e7d46', needs_attention: '#b7791f', poor: '#b00020' };
  ctx.strokeStyle = '#999'; ctx.beginPath();
  ctx.moveTo(40, 10); ctx.lineTo(40, 10 + chartH); ctx.lineTo(width - 10, 10 + chartH); ctx.stroke();
  ctx.fillStyle = '#666'; ctx.font = '12px system-ui';
  ctx.fillText('10', 12, 20); ctx.fillText('0', 22, 10 + chartH);
  facilities.forEach((f, i) => {
    const h = (f.cleanliness / 10) * chartH;
    const x = 55 + i * (barW + 14); const y = 10 + chartH - h;
    ctx.fillStyle = colors[statusOf(f)]; ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = '#232323'; ctx.fillText(f.cleanliness.toFixed(1), x + barW / 2 - 10, y - 4);
    ctx.save(); ctx.translate(x + barW / 2, 16 + chartH); ctx.rotate(-0.5);
    ctx.textAlign = 'right'; ctx.fillText(f.name.split(' ').slice(0, 2).join(' '), 0, 0); ctx.restore();
  });
}

function drawStatusChart() {
  const canvas = $('status-chart'); const ctx = canvas.getContext('2d');
  const counts = { good: 0, needs_attention: 0, poor: 0 };
  data.facilities.forEach((f) => { counts[statusOf(f)] += 1; });
  const colors = { good: '#1e7d46', needs_attention: '#b7791f', poor: '#b00020' };
  const labels = { good: 'Good', needs_attention: 'Needs attention', poor: 'Poor' };
  const total = Math.max(data.facilities.length, 1);
  let angle = -Math.PI / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  Object.keys(counts).forEach((key) => {
    const slice = (counts[key] / total) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(180, 140);
    ctx.arc(180, 140, 110, angle, angle + slice); ctx.closePath();
    ctx.fillStyle = colors[key]; ctx.fill(); angle += slice;
  });
  ctx.beginPath(); ctx.arc(180, 140, 58, 0, Math.PI * 2);
  ctx.fillStyle = '#fff'; ctx.fill();
  ctx.fillStyle = '#232323'; ctx.font = 'bold 20px system-ui'; ctx.textAlign = 'center';
  ctx.fillText(String(data.facilities.length), 180, 147);
  $('status-legend').innerHTML = Object.keys(counts).map((key) =>
    `<li><i style="background:${colors[key]}"></i>${labels[key]}: ${counts[key]}</li>`).join('');
}

function visibleFacilities() {
  const term = $('search').value.trim().toLowerCase();
  const status = $('status-filter').value;
  const type = $('type-filter').value;
  const sort = $('sort').value;
  const list = data.facilities.filter((f) =>
    (!term || `${f.name} ${f.location} ${f.type}`.toLowerCase().includes(term)) &&
    (!status || statusOf(f) === status) && (!type || f.type === type));
  const by = {
    name: (a, b) => a.name.localeCompare(b.name),
    complaints: (a, b) => openComplaints(b.id) - openComplaints(a.id),
    risk: (a, b) => riskOf(b).score - riskOf(a).score,
    cleanliness: (a, b) => a.cleanliness - b.cleanliness,
  };
  return list.sort(by[sort] || by.cleanliness);
}

function renderFacilities() {
  const list = visibleFacilities();
  $('no-facilities').hidden = list.length > 0;
  $('facility-list').innerHTML = list.map((f) => {
    const risk = riskOf(f); const status = statusOf(f);
    return `<article class="facility">
      <h3>${escapeHtml(f.name)}</h3>
      <p>${escapeHtml(f.type)} · ${escapeHtml(f.location)}</p>
      <p>Cleanliness <strong>${f.cleanliness.toFixed(1)}/10</strong> ·
         Open complaints <strong>${openComplaints(f.id)}</strong></p>
      <p><span class="badge ${status}">${status.replace('_', ' ')}</span>
         <span class="badge ${risk.label.toLowerCase()}">Risk: ${risk.label} (${risk.score})</span></p>
      <button type="button" class="button" data-details="${f.id}">View details</button>
    </article>`;
  }).join('');
  document.querySelectorAll('[data-details]').forEach((btn) =>
    btn.addEventListener('click', () => { selectedFacilityId = Number(btn.dataset.details); renderDetails(); }));
}

function renderDetails() {
  const f = facilityById(selectedFacilityId);
  if (!f) { $('facility-details').innerHTML = '<p>Select a facility to see details.</p>'; return; }
  const risk = riskOf(f);
  const history = data.inspections.filter((i) => i.facilityId === f.id);
  const complaints = data.complaints.filter((c) => c.facilityId === f.id);
  $('facility-details').innerHTML = `
    <h3>${escapeHtml(f.name)}</h3>
    <p>${escapeHtml(f.type)} · ${escapeHtml(f.location)} · Daily footfall ${f.footfall} ·
       Hours since cleaning ${f.hoursSinceCleaning}</p>
    <p>Cleanliness ${f.cleanliness.toFixed(1)}/10 · Odour ${f.odor.toFixed(1)}/10 ·
       Waste ${f.waste.toFixed(1)}/10 · Status ${statusOf(f).replace('_', ' ')}</p>
    <p><strong>Hygiene risk: ${risk.label} (${risk.score}/100)</strong>
       ${risk.reasons.length ? '— ' + escapeHtml(risk.reasons.join(', ')) : ''}</p>
    <p>${history.length} inspection(s), ${complaints.length} complaint(s) on record.</p>`;
}

function renderRecords() {
  const name = (id) => { const f = facilityById(id); return f ? f.name : 'Unknown facility'; };
  $('inspection-list').innerHTML = [...data.inspections].reverse().slice(0, 8).map((i) =>
    `<li><strong>${escapeHtml(name(i.facilityId))}</strong> — ${i.cleanliness.toFixed(1)}/10
     <small>${escapeHtml(i.date)} · ${escapeHtml(i.inspector)} · ${escapeHtml(i.notes || '')}</small></li>`).join('')
    || '<li>No inspections yet.</li>';
  $('complaint-list').innerHTML = [...data.complaints].reverse().slice(0, 8).map((c) =>
    `<li><strong>${escapeHtml(name(c.facilityId))}</strong> — ${escapeHtml(c.description)}
     <span class="badge ${escapeHtml(c.priority)}">${escapeHtml(c.priority)}</span>
     <small>${escapeHtml(c.date)} · ${escapeHtml(c.reporter)} · ${escapeHtml(c.category)} · ${escapeHtml(c.status)}</small></li>`).join('')
    || '<li>No complaints yet.</li>';
}

function populateSelects() {
  const options = data.facilities.map((f) =>
    `<option value="${f.id}">${escapeHtml(f.name)}</option>`).join('');
  document.querySelectorAll('form select[name="facilityId"]').forEach((s) => { s.innerHTML = options; });
  const types = [...new Set(data.facilities.map((f) => f.type))];
  const current = $('type-filter').value;
  $('type-filter').innerHTML = '<option value="">All types</option>' +
    types.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
  $('type-filter').value = current;
}

function renderAll() {
  populateSelects(); renderMetrics(); drawBarChart(); drawStatusChart();
  renderFacilities(); renderDetails(); renderRecords();
}

/* ---------- forms ---------- */
function scoreError(label, value) {
  return (Number.isNaN(value) || value < 0 || value > 10)
    ? `${label} must be a number between 0 and 10.` : '';
}
function today() { return new Date().toISOString().slice(0, 10); }
function nextId(list) { return list.reduce((max, item) => Math.max(max, item.id), 0) + 1; }

$('inspection-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target; const error = form.querySelector('.form-error');
  const facilityId = Number(form.facilityId.value);
  const inspector = form.inspector.value.trim();
  const cleanliness = Number(form.cleanliness.value);
  const odor = Number(form.odor.value); const waste = Number(form.waste.value);
  const problem = !facilityById(facilityId) ? 'Choose a facility.'
    : inspector.length < 2 ? 'Enter the inspector name (at least 2 characters).'
    : scoreError('Cleanliness', cleanliness) || scoreError('Odour score', odor)
      || scoreError('Waste score', waste);
  if (problem) { error.textContent = problem; return; }
  error.textContent = '';
  data.inspections.push({ id: nextId(data.inspections), facilityId, inspector,
    cleanliness, odor, waste, notes: form.notes.value.trim(), date: today() });
  const facility = facilityById(facilityId);
  facility.cleanliness = cleanliness; facility.odor = odor; facility.waste = waste;
  facility.hoursSinceCleaning = 0; selectedFacilityId = facilityId;
  saveData(); form.reset(); renderAll();
});

$('complaint-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target; const error = form.querySelector('.form-error');
  const facilityId = Number(form.facilityId.value);
  const reporter = form.reporter.value.trim();
  const description = form.description.value.trim();
  const problem = !facilityById(facilityId) ? 'Choose a facility.'
    : reporter.length < 2 ? 'Enter your name (at least 2 characters).'
    : !form.category.value ? 'Choose a category.'
    : description.length < 5 ? 'Describe the problem in at least 5 characters.' : '';
  if (problem) { error.textContent = problem; return; }
  error.textContent = '';
  data.complaints.push({ id: nextId(data.complaints), facilityId, reporter,
    category: form.category.value, description, priority: form.priority.value,
    status: 'open', date: today() });
  selectedFacilityId = facilityId;
  saveData(); form.reset(); renderAll();
});

['search', 'status-filter', 'type-filter', 'sort'].forEach((id) =>
  $(id).addEventListener('input', renderFacilities));
$('reset-data').addEventListener('click', () => {
  data = seedData(); selectedFacilityId = data.facilities[0].id;
  saveData(); renderAll();
});

renderAll();

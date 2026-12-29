'use strict';
/* Smart Facility API — zero-dependency Node.js (built-in http only).
   Run: node server.js   (PORT env var, default 3000)
   In-memory data for the demo; database/schema.sql is the persistent design. */
const http = require('http');

const facilities = [
  { id: 1, name: 'Central Library Washroom', type: 'washroom', location: 'Library, Floor 1', cleanliness: 5.4, status: 'poor' },
  { id: 2, name: 'Main Canteen', type: 'canteen', location: 'Main Block', cleanliness: 7.8, status: 'good' },
  { id: 3, name: 'Hostel Block A Washroom', type: 'washroom', location: 'Hostel A, Floor 2', cleanliness: 4.6, status: 'poor' },
];
const inspections = [
  { id: 1, facilityId: 1, inspector: 'Sneha Deshmukh', cleanliness: 5.4, odor: 4.5, waste: 5.0, notes: 'Deep clean needed', date: '2026-12-08' },
];
const complaints = [
  { id: 1, facilityId: 1, reporter: 'Kavita Rao', category: 'odour', description: 'Strong odour near entrance', priority: 'high', status: 'open', date: '2026-12-08' },
];

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; if (raw.length > 100000) reject(new Error('Body too large')); });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}
const isScore = (v) => typeof v === 'number' && v >= 0 && v <= 10;
const nextId = (list) => list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
const today = () => new Date().toISOString().slice(0, 10);

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname.replace(/\/$/, '') || '/';
  if (req.method === 'OPTIONS') return send(res, 204, {});

  if (req.method === 'GET' && path === '/api/health') {
    return send(res, 200, { status: 'ok', service: 'smart-facility-api' });
  }
  if (req.method === 'GET' && path === '/api/facilities') return send(res, 200, facilities);
  if (req.method === 'GET' && path === '/api/inspections') return send(res, 200, inspections);
  if (req.method === 'GET' && path === '/api/complaints') return send(res, 200, complaints);

  const facilityMatch = path.match(/^\/api\/facilities\/(\d+)$/);
  if (req.method === 'GET' && facilityMatch) {
    const facility = facilities.find((f) => f.id === Number(facilityMatch[1]));
    return facility ? send(res, 200, facility)
      : send(res, 404, { error: 'Facility not found' });
  }

  if (req.method === 'POST' && path === '/api/facilities') {
    const b = await readBody(req);
    if (!b.name || !b.type || !b.location || !isScore(b.cleanliness)) {
      return send(res, 422, { error: 'name, type, location and cleanliness (0-10) are required' });
    }
    const facility = { id: nextId(facilities), name: String(b.name), type: String(b.type),
      location: String(b.location), cleanliness: b.cleanliness,
      status: b.cleanliness < 6 ? 'poor' : b.cleanliness < 7.5 ? 'needs_attention' : 'good' };
    facilities.push(facility);
    return send(res, 201, facility);
  }

  if (req.method === 'POST' && path === '/api/inspections') {
    const b = await readBody(req);
    const facility = facilities.find((f) => f.id === Number(b.facilityId));
    if (!facility) return send(res, 422, { error: 'facilityId must reference an existing facility' });
    if (!b.inspector || !isScore(b.cleanliness) || !isScore(b.odor) || !isScore(b.waste)) {
      return send(res, 422, { error: 'inspector and cleanliness/odor/waste scores (0-10) are required' });
    }
    const inspection = { id: nextId(inspections), facilityId: facility.id,
      inspector: String(b.inspector), cleanliness: b.cleanliness, odor: b.odor,
      waste: b.waste, notes: String(b.notes || ''), date: today() };
    inspections.push(inspection);
    facility.cleanliness = b.cleanliness;
    facility.status = b.cleanliness < 6 ? 'poor' : b.cleanliness < 7.5 ? 'needs_attention' : 'good';
    return send(res, 201, inspection);
  }

  if (req.method === 'POST' && path === '/api/complaints') {
    const b = await readBody(req);
    const facility = facilities.find((f) => f.id === Number(b.facilityId));
    if (!facility) return send(res, 422, { error: 'facilityId must reference an existing facility' });
    if (!b.reporter || !b.category || !b.description || String(b.description).length < 5) {
      return send(res, 422, { error: 'reporter, category and description (min 5 chars) are required' });
    }
    const priority = ['low', 'medium', 'high'].includes(b.priority) ? b.priority : 'medium';
    const complaint = { id: nextId(complaints), facilityId: facility.id,
      reporter: String(b.reporter), category: String(b.category),
      description: String(b.description), priority, status: 'open', date: today() };
    complaints.push(complaint);
    return send(res, 201, complaint);
  }

  const complaintMatch = path.match(/^\/api\/complaints\/(\d+)$/);
  if (req.method === 'PATCH' && complaintMatch) {
    const complaint = complaints.find((c) => c.id === Number(complaintMatch[1]));
    if (!complaint) return send(res, 404, { error: 'Complaint not found' });
    const b = await readBody(req);
    if (!['open', 'in_progress', 'resolved'].includes(b.status)) {
      return send(res, 422, { error: 'status must be open, in_progress or resolved' });
    }
    complaint.status = b.status;
    return send(res, 200, complaint);
  }

  return send(res, 404, { error: 'Route not found', path });
}

const server = http.createServer((req, res) => {
  handle(req, res).catch((err) => send(res, 400, { error: err.message }));
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  server.listen(port, () => console.log(`Smart Facility API listening on http://localhost:${port}`));
}
module.exports = server;

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
export const DEMO = import.meta.env.VITE_DEMO_MODE !== 'false';
export const getToken = () => localStorage.getItem('sd_token');

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${BASE}${path}`, { ...options, headers });
  if (response.status === 401) {
    localStorage.removeItem('sd_token');
    throw new Error('Session expired. Please log in again.');
  }
  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || `Request failed (${response.status})`);
  }
  if (response.status === 204) return null;
  return response.json();
}
async function enrichTracking(shipment) {
  const id = shipment.trackingNumber || shipment.id;
  if (!id) return shipment;
  try {
    const tracking = await request(`/api/tracking/${encodeURIComponent(id)}`);
    return { ...shipment, ...tracking, id, trackingNumber: id,
      origin: shipment.origin, destination: shipment.destination,
      receiverName: shipment.receiverName, date: shipment.date,
      eta: shipment.eta, packageDescription: shipment.packageDescription };
  } catch { return shipment; }
}
export const api = {
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password, role) => request('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password, role }) }),
  myShipments: async () => Promise.all((await request('/api/shipments/my')).map(enrichTracking)),
  allShipments: async () => Promise.all((await request('/api/shipments')).map(enrichTracking)),
  createShipment: async (payload) => {
    const shipment = await request('/api/shipments', { method: 'POST', body: JSON.stringify(payload) });
    return enrichTracking(shipment);
  },
  track: async (trackingNumber) => {
    const shipment = await request(`/api/shipments/${encodeURIComponent(trackingNumber)}`);
    const tracking = await request(`/api/tracking/${encodeURIComponent(trackingNumber)}`).catch(() => ({}));
    return { ...shipment, ...tracking, origin: shipment.origin, destination: shipment.destination };
  },
  updateTracking: (trackingNumber, payload) => request(`/api/tracking/${encodeURIComponent(trackingNumber)}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  notifications: () => request('/api/notifications/my')
};
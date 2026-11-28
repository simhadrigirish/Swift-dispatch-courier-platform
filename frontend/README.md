# SwiftDispatch frontend

Responsive React + Vite frontend for the PS013 Real-Time Logistics Telemetry & Courier Tracking Platform.

## Included
- Login page with role-aware customer/admin entry
- Customer dashboard: shipment summary, booking form, shipment tracking, timeline, notifications
- Admin dashboard: overview metrics, shipment table, status update/location update controls
- Responsive sidebar and mobile layout
- API helper with JWT Bearer token support
- Demo mode so the UI can be presented before backend services are connected

## Run
1. Install Node.js 18+.
2. Extract this folder and open a terminal inside it.
3. Run `npm install`
4. Copy `.env.example` to `.env` and keep `VITE_DEMO_MODE=true` for the demo.
5. Run `npm run dev` and open the URL printed by Vite.

## Connect your backend
Set `VITE_API_BASE_URL` to your API Gateway URL. Set `VITE_DEMO_MODE=false`.
The frontend currently expects these gateway endpoints; adjust `src/api.js` to match your controllers:
- `POST /api/auth/login` -> `{ token, role, name, email }`
- `GET /api/shipments/my` -> shipment array
- `POST /api/shipments` -> `{ senderName, senderPhone, receiverName, receiverPhone, pickupAddress, deliveryAddress, packageDescription }`
- `GET /api/shipments/{trackingNumber}` -> shipment object with `status`, `currentLocation`, `timeline[]`
- `GET /api/shipments` -> all shipments (admin)
- `PATCH /api/tracking/{trackingNumber}` -> `{ status, currentLocation, note }`
- `GET /api/notifications/my` -> notification array

If your Spring Boot endpoints differ, update the URL and payload mapping in `src/api.js`.
The gateway should validate/forward JWTs and route to the relevant microservices. Do not put JWT signing secrets in frontend code. The UI's demo login is only for demonstration and is not authentication.

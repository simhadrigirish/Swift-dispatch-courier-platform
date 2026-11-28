# SwiftDispatch PS013 — Full-stack starter

React/Vite frontend plus Spring Boot/Spring Cloud microservices.

## Components
- `discovery-server` — Eureka on 8761
- `api-gateway` — Spring Cloud Gateway on 8080, Eureka load-balanced routes, JWT validation
- `auth-service` — login and JWT issuance on 8081
- `shipment-service` — booking and customer/admin shipment queries on 8082
- `tracking-service` — checkpoint timeline and admin status updates on 8083
- `notification-service` — RabbitMQ consumer and notification API on 8084
- `common-security` — shared JWT validation and stateless Spring Security configuration
- `frontend` — React/Vite customer and admin UI
- MySQL schemas are created automatically for local development; RabbitMQ carries tracking events.

## Prerequisites
JDK 25+, Maven 3.9+, Node.js 18+, and Docker Desktop.

## Start dependencies
```bash
docker compose up -d
```
Local coursework database credentials are `root` / `root`. Do not use these credentials outside local development.

## Build backend
```bash
mvn clean test
mvn clean package -DskipTests
```
Start each service in a separate terminal from the project root:
```bash
mvn -pl discovery-server spring-boot:run
mvn -pl auth-service spring-boot:run -Dspring-boot.run.profiles=local
mvn -pl tracking-service spring-boot:run
mvn -pl notification-service spring-boot:run
mvn -pl shipment-service spring-boot:run
mvn -pl api-gateway spring-boot:run
```
The `local` auth profile uses an in-memory H2 database for the demo accounts, so it
does not require MySQL. Use the default profile instead when connecting to MySQL.
If the `-pl` command cannot resolve sibling modules before the first build, run `mvn clean package -DskipTests` once first, then start the services. Run only one service per terminal.

Eureka: http://localhost:8761  
RabbitMQ management: http://localhost:15672 (guest / guest)

## Run frontend
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```dotenv
VITE_API_BASE_URL=http://localhost:8080
VITE_DEMO_MODE=false
```
Then run `npm run dev` and open the URL Vite prints (usually http://localhost:5173).

## Demo accounts
- Admin: `admin@swiftdispatch.com` / `Admin123!`
- Customer: `customer@swiftdispatch.com` / `Demo123!`

Seeded by Auth Service for local demonstrations. Change/remove these credentials before any shared or public deployment.

## API contract
- `POST /api/auth/login` — `{ "email": "...", "password": "..." }`
- `POST /api/shipments` — customer booking payload
- `GET /api/shipments/my` — shipments owned by authenticated user
- `GET /api/shipments` — admin shipment directory
- `GET /api/shipments/{trackingNumber}` — shipment details with owner/admin check
- `GET /api/tracking/{trackingNumber}` — tracking timeline
- `PATCH /api/tracking/{trackingNumber}` — admin checkpoint update
- `GET /api/notifications/my` — notifications for authenticated user
- `GET /api/admin/summary` — admin statistics

## Integration notes to finish before production
1. Set `VITE_DEMO_MODE=false`; API adapter is in `frontend/src/api.js`.
2. Tracking initialization is currently a best-effort internal call without service-to-service credentials. Restrict it to private service networking or add internal authentication before deployment.
3. Notification event currently uses `updatedBy` as the notification recipient. Add the shipment owner's email to the event contract or resolve it from Shipment Service so alerts reach the actual customer.
4. Tracking timeline is a separate service endpoint; the frontend API adapter merges tracking data when available.
5. Tracking status is persisted by Tracking Service, but Shipment Service's summary fields need an event consumer/projection to remain synchronized. Add retry/outbox handling rather than swallowing messaging failures.
6. This coursework starter uses Hibernate `ddl-auto: update`; use schema migrations and managed secrets in production.
7. Restrict CORS to the deployed frontend origin before deployment.
8. Unit tests are included. Add integration tests with Testcontainers or Docker Compose for database persistence, gateway authorization, RabbitMQ delivery, and end-to-end booking/tracking.

## Security
All services share `JWT_SECRET`. The fallback is for local demonstration only. Use a strong environment secret and HTTPS in deployment. Gateway validation does not replace role checks and shipment ownership checks in services.

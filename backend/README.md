## Multi-Tenant Booking System

Backend service for a SaaS booking platform where each tenant (company) manages their own admins, users, spaces, availability, and bookings. The stack is **NestJS v11 + MongoDB** with tenant isolation enforced at the data layer.

### Features

- Tenant-scoped authentication for admins; end users can browse and book across any tenant
- Space management with configurable slot duration and buffers
- Weekly recurring availability rules validated against slot durations
- On-the-fly slot generation without persisting time slots
- Booking creation with conflict prevention for both space and user overlaps
- Booking cancellation and tenant-wide booking reporting for admins
- All generated slots and booking calculations run in the Cairo timezone (`Africa/Cairo`)

### First-Time Setup Without Seed

- Use `POST /auth/register` to create the first user. Provide `tenantSlug` + `tenantName` only when you want to create a new tenant alongside that user; otherwise omit them for a global account.
- Confirm the OTP via `PATCH /auth/confirm-email`
- Login through `POST /auth/login`; update the user's role to `admin` in MongoDB when you want elevated access, then re-login to receive a `System` token
- Regular users can omit `tenantSlug` altogether and still browse/book public spaces for any tenant via the public endpoints

### Project Setup

```bash
npm install
```

Copy `config/.env.dev.example` to `config/.env.dev` (create the example file if it does not exist yet) and configure:

- `DB_URI` – MongoDB connection string
- `SALT`, JWT secrets, and expiry values (`USER_ACCESS_SIGNATURE`, `ADMIN_ACCESS_SIGNATURE`, etc.)

### Running

```bash
# development
npm run start:dev

# production build then run
npm run build
npm run start:prod
```

### Authentication Overview

- `POST /auth/register` – creates a user, optionally creating/attaching a tenant when `tenantSlug` is supplied
- `PATCH /auth/confirm-email` – verifies the OTP delivered during registration
- `POST /auth/login` – logs in any confirmed user (tenant slug optional)
- `POST /auth/admin/login` – tenant-scoped admin login (`email`, `password`, `tenantSlug`)
- `POST /auth/users/signup` / `POST /auth/users/login` – legacy tenant-specific flows (optional)

Tokens return the correct `tokenType` header prefix (`System` for admins, `Bearer` for users). Include the prefix when calling protected routes, e.g. `Authorization: Bearer <token>`.

### Core Endpoints

- `GET /tenants` – public tenant listing
- `POST /spaces` – admin creates a space (tenant scoped)
- `PUT /spaces/:id/availability` – admin sets weekly rules
- `GET /spaces/:id/slots?date=YYYY-MM-DD` – tenant-scoped slots in Cairo local time
- `GET /tenants/:slug/spaces/:id/slots?date=YYYY-MM-DD` – public slots lookup (Cairo local time)
- `POST /bookings` – user books a slot
- `GET /bookings/me` – user booking history
- `GET /bookings` – admin view for tenant bookings
- `PATCH /bookings/:id/cancel` – cancel booking (user or admin)

### Testing

Add unit or e2e tests as the domain evolves. Current focus is on end-to-end validation in combination with the seed data.

### Frontend (Optional Bonus)

The API is designed to work smoothly with a React client using Fetch or Axios. Recommended flow:

- Tenant selection → user signup/login
- Admin dashboard for managing spaces and availability
- User view of daily slots with booking actions

### Notes

- MongoDB unique indexes enforce tenant scoping and prevent slot duplication.
- Availability rules are validated to avoid overlaps per day.
- Slots include configurable buffers; bookings only persist the start/end times while buffers control slot generation cadence.
- Extendable to support password reset/forgot flows or refresh token rotation if needed.

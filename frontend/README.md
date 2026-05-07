# Hotel for you. Frontend (React + Tailwind)

Production-style frontend starter generated from the provided Figma file structure and flows, with full mocked behavior and backend handoff contracts.

## Tech stack

- React 18 (JS)
- React Router 6
- Tailwind CSS
- Vite

## Run locally

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

## Demo auth data

- Sign in email: `demo@hotel4you.app`
- Sign in password: `DemoPass123!`
- Verify email mock code: `123456`
- Reset password mock code: `654321`

## Project structure

```text
src/
  components/
    auth/
    booking/
    hotel/
    layout/
    ui/
  hooks/
  layouts/
  mocks/
  pages/
  services/api/
  types/
  utils/
docs/
  api-contracts.json
```

## Implemented pages and flows

- Home / landing (hero + search + hotel grid + reviews + trust section + loyalty block)
- Search results with filters/sorting
- Hotel details with room selection and review section
- Booking flow + success screen
- Favorites
- Account/profile (editable profile, bookings, reviews)
- Auth flows:
  - sign up
  - verify email/code
  - sign in
  - sign out
  - forgot/reset password
  - session check and current user bootstrap

## API contracts and backend handoff

- Complete request contracts are in:
  - `docs/api-contracts.json`

This file includes per-request:
- method
- endpoint
- purpose
- request body
- query params
- headers
- auth requirements
- success response example
- error response example

Main groups covered:
- auth: sign up/sign in/sign out/refresh/session/get current user/update profile/reset/verify
- hotels: search/filter/details/reviews
- bookings: create/get mine/cancel
- favorites: list/add/remove
- reviews: create/get mine

## What is mocked

The app runs without a real backend using in-memory mocks:

- `src/mocks/*` holds seed hotels/users/bookings/reviews
- `src/services/api/mockBackend.js` implements all API operations
- `src/services/api/client.js` provides a typed (JSDoc) contract-based API client

Token/session behavior is simulated:
- access token + refresh token lifecycle
- session check on app startup
- protected endpoints for profile/bookings/favorites/reviews

## Backend endpoints to implement for real integration

Replace mocked handlers with real backend implementations for all operations in `docs/api-contracts.json`, especially:

- `auth.*` endpoints
- `hotels.*` endpoints
- `bookings.*` endpoints
- `favorites.*` endpoints
- `reviews.*` endpoints

The frontend service wrappers are already centralized in:
- `src/services/api/index.js`

## Figma assumptions and notes

The main Figma canvas metadata was read and used to reconstruct full flows and major pages/components. During extraction, the connected Figma MCP starter plan reached its call limit, so detailed per-node code extraction/screenshots were unavailable for some fine-grained visual tokens.

Assumptions made to keep delivery complete:

- Reused the observed design language and structure (header, hero search, grid cards, reviews, account screen, auth cards, booking completion state, footer link columns)
- Inferred ambiguous interactions from common booking UX patterns
- Preserved responsive behavior for desktop/tablet/mobile across all main flows

## Validation status

- `npm run build` passes successfully.
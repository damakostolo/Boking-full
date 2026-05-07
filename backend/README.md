# Hotel for You Express API

Prisma + Postgres backend for the booking app.

## Setup

```powershell
copy .env.example .env
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

For production/staging migrations use:

```powershell
npm run db:deploy
npm run db:seed
```

Default API URL: `http://localhost:5124`.

Demo users after `npm run db:seed`:

- `demo@hotel4you.app` / `DemoPass123!`
- `admin@hotel4you.app` / `AdminPass123!`

Test verification/reset codes:

- Email verification: `123456`
- Password reset: `654321`

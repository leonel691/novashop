## NovaShop (frontend + backend)

Ce dépôt contient :
- `frontend/` : Next.js (App Router) + Tailwind UI
- `backend/` : NestJS + Prisma (PostgreSQL) + endpoints REST `/api/v1`

### Démarrage en local (Docker)

Pré-requis : Docker + Docker Compose.

```bash
docker compose up --build
```

- Frontend : `http://localhost:3000`
- Backend API : `http://localhost:4000/api/v1`
- Swagger : `http://localhost:4000/docs`

### Données (seed)

Le backend contient un seed Prisma (`backend/prisma/seed.ts`).  
En environnement Docker, les tables sont créées via `prisma db push` au démarrage.

Pour seed manuellement :

```bash
cd backend
npm run seed
```

### Variables d’environnement

- Backend : voir `backend/.env.example`
- Frontend : copier `frontend/.env.example` vers `frontend/.env.local`, puis renseigner :
  - `NEXT_PUBLIC_API_BASE` (ex: `http://localhost:4000/api/v1`)
  - `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Dashboard Supabase → Settings → API)


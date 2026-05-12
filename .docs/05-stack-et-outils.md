# 05 — Stack et outils

## 1. Frontend
- Framework: Next.js 15 (App Router) + React 19.
- Langage: TypeScript strict.
- UI: Tailwind CSS + shadcn/ui + design tokens.
- Gestion d’état: TanStack Query (server state) + Zustand (client state léger).
- Formulaires: React Hook Form + Zod.
- i18n: next-intl (fr/en).
- SEO: metadata API, OpenGraph, sitemap, schema.org.
- CMS rendering: MDX + headless CMS pour pages contenu/blog.
- Design system: Storybook pour documenter et valider les composants UI.

## 2. Backend
- Runtime/API: Node.js 22 + NestJS.
- Style API: REST versionnée (`/api/v1`), endpoints idempotents quand nécessaire.
- Authentification: JWT access + refresh tokens, RBAC pour admin.
- ORM: Prisma.
- Async: BullMQ + Redis pour jobs arrière-plan.
- Temps réel: Socket.IO pour messagerie fournisseur et événements chatbot.
- Jobs CRM: workers dédiés pour orchestrations campagne et relances.
- Service FX: provider de taux de change (mise à jour périodique + cache).
- Analyse image: service vision/OCR pour pré-remplissage fiches produit.

## 3. Base de données
- PostgreSQL 16.
- Justification: robustesse transactionnelle, indexation avancée, JSONB, compatibilité Prisma, excellent coût/performance pour e-commerce.

## 4. Paiement, livraison, email, stockage
- Paiement principal local: MTN Mobile Money + Orange Money (webhooks/callbacks signés).
- Paiement complémentaire international: Stripe (cartes, Apple Pay, Google Pay).
- Livraison: intégration API transporteurs (Colissimo/Chronopost en phase 1).
- Email transactionnel: Resend.
- Stockage médias: Cloudinary (transformations images optimisées).
- CDN/WAF: Cloudflare.
- Tracking produit & analytics: PostHog (event tracking, funnels, dashboards) + GA4 (acquisition marketing).
- Intelligence conversationnelle: service LLM (assistant produit), avec garde-fous et prompts versionnés.
- Social growth: partage WhatsApp via deep links + liens UTM traqués.
- Support client: plateforme ticketing (Freshdesk ou Zendesk) interfacée à l’API.
- CRM marketing: Brevo (emails) + WhatsApp Business API pour campagnes automatisées.
- Devises: Open Exchange Rates/Fixer (ou provider équivalent) pour conversion locale.
- A/B testing: PostHog Experiments (ou outil équivalent) pour variantes UX.

## 5. Qualité et productivité
| Domaine | Outil choisi | Raison |
|---|---|---|
| Formatage | Prettier | Uniformiser le code et réduire le bruit en review |
| Linting | ESLint + typescript-eslint | Prévenir bugs et anti-patterns tôt |
| Tests | Vitest + Playwright + Supertest | Couvrir unité, API et parcours E2E |
| CI/CD | GitHub Actions | Automatiser lint/test/build/deploy |
| Gestion projet | GitHub Projects | Suivre backlog, priorités et livraison |
| BI / Dashboard | Metabase | Visualiser KPI business et exports décisionnels |
| Support client | Freshdesk/Zendesk | Ticketing, SLA, workflows support |
| CMS contenu | Strapi/Contentful | Publier pages SEO et articles blog |
| CRM marketing | Brevo + WhatsApp Business | Automatiser relances et fidélisation |
| Taux de change | Open Exchange Rates/Fixer | Conversion fiable des prix locaux |
| Analyse image | Cloudinary AI/Vision API | Pré-remplissage produit depuis images |
| Design system | Storybook | Qualité et cohérence UI/UX |
| A/B testing | PostHog Experiments | Optimiser conversion par expérimentation |

## 6. Environnements
- Local: Docker Compose (Postgres, Redis), variables `.env.local`.
- Staging: miroir proche production, données anonymisées, tests E2E automatiques.
- Production: infrastructure haute disponibilité, secrets via vault provider.
- Variables clés: `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `RESEND_API_KEY`, `CLOUDINARY_URL`, `APP_URL`, `POSTHOG_KEY`, `POSTHOG_HOST`, `GA4_MEASUREMENT_ID`, `WS_CORS_ORIGIN`, `LLM_API_KEY`, `MTN_MOMO_API_KEY`, `MTN_MOMO_API_SECRET`, `ORANGE_MONEY_API_KEY`, `ORANGE_MONEY_API_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `WHATSAPP_SHARE_BASE_URL`, `ADMIN_PORTAL_PATH`, `WHATSAPP_BUSINESS_TOKEN`, `BREVO_API_KEY`, `SUPPORT_WEBHOOK_SECRET`, `CMS_API_TOKEN`, `FX_API_KEY`, `DEFAULT_LOCAL_CURRENCY` (valeur: `XAF`), `IMAGE_ANALYSIS_API_KEY`, `AB_TESTING_PROJECT_KEY`.

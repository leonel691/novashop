# 07 — Modèle de données et API

## 1. Entités métier
User, Supplier, SupplierProfile, RoleUpgradeRequest, Address, Category, Product, ProductVariant, ProductMedia, Inventory, Cart, CartItem, Coupon, Order, OrderItem, Payment, Shipment, ReturnRequest, Review, AuditLog, TrackingEvent, SessionAnalytics, FunnelSnapshot, SupplierConversation, SupplierMessage, ChatbotSession, ChatbotMessage, DeliveryEstimate, SharedLinkEvent, SupportTicket, TicketMessage, KnowledgeBaseArticle, ContentArticle, CustomerSegment, MarketingCampaign, CampaignDispatch, ExchangeRate, ProductMediaRotationConfig, UserPreference, ExperimentAssignment.

## 2. Schéma de données (brouillon)
Relations clés:
- Un `User` possède plusieurs `Address`, `Order`, `Cart`.
- Un `Product` appartient à une `Category` et contient plusieurs `ProductVariant`.
- Un `Order` contient plusieurs `OrderItem`, un `Payment` principal et zéro/plusieurs `Shipment`.
- `Inventory` est piloté par `ProductVariant` (pas par produit parent).
- `TrackingEvent` alimente `SessionAnalytics` et `FunnelSnapshot` pour le dashboard.
- `SupplierConversation` regroupe les `SupplierMessage`.
- `ChatbotSession` regroupe les `ChatbotMessage` et les recommandations proposées.
- Un `User` a un rôle principal `simple_user`, `supplier` ou `admin`.
- `RoleUpgradeRequest` trace l’évolution `simple_user -> supplier`.
- `SupportTicket` regroupe les `TicketMessage` et respecte des SLA.
- `MarketingCampaign` cible des `CustomerSegment` et génère des `CampaignDispatch`.
- `ExchangeRate` pilote la conversion de devise affichée.
- `ProductMedia` suit un ordre d’affichage et peut être animé via `ProductMediaRotationConfig`.
- `UserPreference` stocke devise, thème et préférences onboarding.

### Exemple de structure à compléter
#### Product
- id: UUID (PK)
- name: VARCHAR(180) NOT NULL
- slug: VARCHAR(200) UNIQUE NOT NULL
- description: TEXT NOT NULL
- brand: VARCHAR(120)
- status: ENUM(`draft`,`active`,`archived`) DEFAULT `draft`
- category_id: UUID (FK -> Category.id)
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### ProductMedia
- id: UUID (PK)
- product_id: UUID (FK -> Product.id)
- media_url: TEXT NOT NULL
- alt_text: VARCHAR(220) NULL
- sort_order: INTEGER NOT NULL
- is_active: BOOLEAN DEFAULT TRUE
- created_at: TIMESTAMP NOT NULL

#### ExchangeRate
- id: UUID (PK)
- base_currency: CHAR(3) NOT NULL
- target_currency: CHAR(3) NOT NULL
- rate: NUMERIC(18,8) NOT NULL
- source_provider: VARCHAR(80) NOT NULL
- fetched_at: TIMESTAMP NOT NULL
- is_fallback: BOOLEAN DEFAULT FALSE

#### ProductMediaRotationConfig
- id: UUID (PK)
- product_id: UUID (FK -> Product.id)
- is_rotation_enabled: BOOLEAN DEFAULT TRUE
- interval_seconds: INTEGER DEFAULT 3
- pause_on_hover: BOOLEAN DEFAULT TRUE
- updated_at: TIMESTAMP NOT NULL

#### UserPreference
- id: UUID (PK)
- user_id: UUID NULL (FK -> User.id)
- session_id: VARCHAR(120) NULL
- preferred_currency: CHAR(3) DEFAULT `XAF`
- theme: ENUM(`light`,`dark`,`system`) DEFAULT `system`
- onboarding_completed: BOOLEAN DEFAULT FALSE
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### Order
- id: UUID (PK)
- user_id: UUID (FK -> User.id)
- order_number: VARCHAR(30) UNIQUE NOT NULL
- status: ENUM(`pending`,`paid`,`preparing`,`shipped`,`delivered`,`returned`,`refunded`)
- subtotal_amount: NUMERIC(12,2) NOT NULL
- discount_amount: NUMERIC(12,2) DEFAULT 0
- shipping_amount: NUMERIC(12,2) NOT NULL
- tax_amount: NUMERIC(12,2) NOT NULL
- total_amount: NUMERIC(12,2) NOT NULL
- currency: CHAR(3) NOT NULL
- payment_method: ENUM(`mtn_momo`,`orange_money`,`card`,`wallet`) NOT NULL
- payment_status: ENUM(`unpaid`,`authorized`,`paid`,`failed`,`refunded`)
- is_preorder: BOOLEAN DEFAULT FALSE
- preorder_deposit_rate: NUMERIC(5,2) DEFAULT 0
- otp_verified: BOOLEAN DEFAULT FALSE
- shipping_address_id: UUID (FK -> Address.id)
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### TrackingEvent
- id: UUID (PK)
- event_name: VARCHAR(80) NOT NULL (`page_view`, `add_to_cart`, `checkout_started`, `order_completed`, ...)
- user_id: UUID NULL (FK -> User.id)
- session_id: VARCHAR(120) NOT NULL
- occurred_at: TIMESTAMP NOT NULL
- source_channel: VARCHAR(40) (`seo`, `ads`, `social`, `direct`, `email`)
- device_type: VARCHAR(20) (`mobile`, `desktop`, `tablet`)
- country_code: CHAR(2)
- metadata: JSONB

#### FunnelSnapshot
- id: UUID (PK)
- period_start: TIMESTAMP NOT NULL
- period_end: TIMESTAMP NOT NULL
- visitors: INTEGER NOT NULL
- product_viewers: INTEGER NOT NULL
- cart_users: INTEGER NOT NULL
- checkout_users: INTEGER NOT NULL
- buyers: INTEGER NOT NULL
- conversion_rate: NUMERIC(6,4) NOT NULL
- created_at: TIMESTAMP NOT NULL

#### SupplierConversation
- id: UUID (PK)
- supplier_id: UUID (FK -> Supplier.id)
- admin_owner_id: UUID (FK -> User.id)
- context_type: ENUM(`product`,`order`,`shipment`,`other`)
- context_id: UUID NULL
- status: ENUM(`open`,`pending_supplier`,`resolved`) NOT NULL
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### SupplierMessage
- id: UUID (PK)
- conversation_id: UUID (FK -> SupplierConversation.id)
- sender_user_id: UUID NULL (FK -> User.id)
- sender_supplier_id: UUID NULL (FK -> Supplier.id)
- message_text: TEXT NOT NULL
- attachment_url: TEXT NULL
- is_read: BOOLEAN DEFAULT FALSE
- sent_at: TIMESTAMP NOT NULL

#### ChatbotSession
- id: UUID (PK)
- user_id: UUID NULL (FK -> User.id)
- session_id: VARCHAR(120) NOT NULL
- intent: VARCHAR(80) NULL
- budget_min: NUMERIC(12,2) NULL
- budget_max: NUMERIC(12,2) NULL
- preferred_delivery_days: INTEGER NULL
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### RoleUpgradeRequest
- id: UUID (PK)
- user_id: UUID (FK -> User.id)
- requested_role: ENUM(`supplier`) NOT NULL
- status: ENUM(`pending`,`approved`,`rejected`) NOT NULL
- reviewed_by_admin_id: UUID NULL (FK -> User.id)
- reviewed_at: TIMESTAMP NULL
- reason: TEXT NULL
- created_at: TIMESTAMP NOT NULL

#### SupplierProfile
- id: UUID (PK)
- user_id: UUID (FK -> User.id)
- display_name: VARCHAR(160) NOT NULL
- verification_status: ENUM(`pending`,`verified`,`rejected`) NOT NULL
- total_sales_amount: NUMERIC(12,2) DEFAULT 0
- total_orders: INTEGER DEFAULT 0
- public_rating: NUMERIC(3,2) DEFAULT 0
- unjustified_cancellations_count: INTEGER DEFAULT 0
- is_suspended: BOOLEAN DEFAULT FALSE
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### SupportTicket
- id: UUID (PK)
- user_id: UUID (FK -> User.id)
- order_id: UUID NULL (FK -> Order.id)
- category: ENUM(`payment`,`delivery`,`return`,`account`,`other`) NOT NULL
- priority: ENUM(`low`,`medium`,`high`,`urgent`) NOT NULL
- status: ENUM(`open`,`pending_user`,`pending_agent`,`resolved`,`closed`) NOT NULL
- sla_due_at: TIMESTAMP NOT NULL
- assigned_admin_id: UUID NULL (FK -> User.id)
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### KnowledgeBaseArticle
- id: UUID (PK)
- slug: VARCHAR(200) UNIQUE NOT NULL
- title: VARCHAR(220) NOT NULL
- body: TEXT NOT NULL
- category: VARCHAR(80) NOT NULL
- is_published: BOOLEAN DEFAULT FALSE
- created_at: TIMESTAMP NOT NULL
- updated_at: TIMESTAMP NOT NULL

#### MarketingCampaign
- id: UUID (PK)
- name: VARCHAR(180) NOT NULL
- channel: ENUM(`email`,`whatsapp`) NOT NULL
- trigger_type: ENUM(`scheduled`,`cart_abandonment`,`post_purchase`,`reactivation`) NOT NULL
- segment_id: UUID (FK -> CustomerSegment.id)
- status: ENUM(`draft`,`scheduled`,`running`,`completed`,`paused`) NOT NULL
- sent_count: INTEGER DEFAULT 0
- converted_count: INTEGER DEFAULT 0
- revenue_amount: NUMERIC(12,2) DEFAULT 0
- created_at: TIMESTAMP NOT NULL

## 3. Contrats API (MVP)
| Méthode | Endpoint | Description | Auth | Payload/Response |
|---|---|---|---|---|
| GET | /api/v1/products | Liste produits | Non | Query: `q, category, minPrice, maxPrice, color, size, sort, cursor, limit`. Response: liste paginée + `nextCursor` |
| GET | /api/v1/products/{slug} | Détail produit | Non | Response: produit, variantes, médias, stock, avis, recommandations |
| POST | /api/v1/cart/items | Ajouter au panier | Oui/Session | Body: `{variantId, quantity}`. Response: panier recalculé |
| PATCH | /api/v1/cart/items/{itemId} | Modifier quantité | Oui/Session | Body: `{quantity}`. Response: panier recalculé |
| POST | /api/v1/checkout | Créer intention de paiement | Oui | Body: `{addressId, shippingMethod, couponCode?}`. Response: `{orderDraftId, paymentClientSecret}` |
| POST | /api/v1/payments/webhooks/stripe | Webhook paiement | Non (signature) | Event Stripe signé, traitement idempotent |
| POST | /api/v1/payments/webhooks/mtn | Webhook MTN Mobile Money | Non (signature) | Confirmation paiement MTN et mise à jour commande |
| POST | /api/v1/payments/webhooks/orange | Webhook Orange Money | Non (signature) | Confirmation paiement Orange et mise à jour commande |
| GET | /api/v1/orders/{id} | Suivi commande | Oui | Response: statut, timeline, tracking, items, montants |
| GET | /api/v1/admin/analytics/overview | KPI dashboard | Admin | Query: `from,to,channel,device,country`. Response: visiteurs, conversion, achats, CA, panier moyen |
| GET | /api/v1/admin/analytics/funnel | Entonnoir conversion | Admin | Response: étapes funnel + taux par étape |
| GET | /api/v1/admin/analytics/top-products | Top produits | Admin | Response: vues, ajouts panier, achats, revenu |
| GET | /api/v1/admin/analytics/export | Export analytics | Admin | Query: filtres + format `csv|json` |
| POST | /api/v1/admin/suppliers/conversations | Créer conversation fournisseur | Admin | Body: `{supplierId, contextType, contextId?}` |
| GET | /api/v1/admin/suppliers/conversations/{id}/messages | Historique conversation | Admin/Supplier | Response paginée des messages |
| POST | /api/v1/admin/suppliers/conversations/{id}/messages | Envoyer message | Admin/Supplier | Body: `{messageText, attachmentUrl?}` |
| POST | /api/v1/chatbot/sessions | Démarrer session chatbot | Non/Oui | Body: préférences initiales optionnelles |
| POST | /api/v1/chatbot/sessions/{id}/messages | Message utilisateur | Non/Oui | Response: réponse bot + suggestions produits + estimation livraison |
| GET | /api/v1/chatbot/sessions/{id}/recommendations | Suggestions bot | Non/Oui | Response: liste classée selon budget, livraison, pertinence |
| POST | /api/v1/users/me/supplier-request | Demande devenir fournisseur | Simple user | Crée `RoleUpgradeRequest` en statut `pending` |
| GET | /api/v1/supplier/dashboard/overview | Dashboard fournisseur | Supplier | KPI ventes, transactions, stock, litiges |
| GET | /api/v1/share/whatsapp/product/{slug} | Générer lien partage WhatsApp | Non/Oui | Retourne deeplink WhatsApp + paramètres UTM |
| GET | /internal-admin/login | Connexion admin dédiée | Admin | Point d’entrée admin non exposé dans front public |
| POST | /api/v1/support/tickets | Créer ticket support | Simple user/Supplier | Body: `{category, orderId?, subject, message}` |
| GET | /api/v1/support/tickets/{id} | Détail ticket | Propriétaire/Admin | Messages + statut + SLA |
| POST | /api/v1/support/tickets/{id}/messages | Répondre ticket | Propriétaire/Admin | Ajout message + pièces jointes |
| GET | /api/v1/kb/articles | Base de connaissance | Non | Liste articles publiés filtrables |
| GET | /api/v1/content/blog | Articles blog | Non | Liste paginée avec metadata SEO |
| POST | /api/v1/admin/crm/campaigns | Créer campagne CRM | Admin | Body: canal, segment, trigger, contenu |
| POST | /api/v1/admin/crm/campaigns/{id}/launch | Lancer campagne | Admin | Démarre dispatch et tracking |
| GET | /api/v1/admin/crm/campaigns/{id}/metrics | KPI campagne | Admin | Ouvertures, clics, conversions, revenu |
| GET | /api/v1/pricing/convert | Conversion devise | Non/Oui | Query: `amount, from, to`; Response: montant converti + taux + `fetchedAt` |
| POST | /api/v1/supplier/products/media/upload | Upload images drag-and-drop | Supplier | Multipart multi-fichiers + prévisualisation et URLs |
| POST | /api/v1/supplier/products/media/analyze | Pré-remplir infos produit | Supplier | Body: `mediaUrls[]`; Response: suggestions nom/catégorie/couleur/description |
| PATCH | /api/v1/supplier/products/{id}/media-rotation | Configurer rotation images | Supplier/Admin | Body: `isRotationEnabled, intervalSeconds, pauseOnHover` |
| GET | /api/v1/search/suggestions | Suggestions recherche | Non/Oui | Query: `q`; Response: suggestions produits/catégories |
| POST | /api/v1/users/preferences | Sauvegarder préférences UI | Non/Oui | Body: `theme, preferredCurrency, onboardingAnswers` |
| GET | /api/v1/experiments/assignments | Assignation A/B | Non/Oui | Retourne variantes actives pour session |
| POST | /api/v1/orders/{id}/otp/verify | Vérifier OTP commande élevée | Oui | Active `otp_verified` pour commandes >= 200 000 XAF |
| POST | /api/v1/orders/{id}/preorder/deposit | Payer acompte précommande | Oui | Vérifie acompte >= 30% |

## 4. Règles API
- Versionnement par préfixe (`/api/v1`).
- Pagination cursor-based pour performance sur gros catalogues.
- Tri autorisé par whitelist (`price`, `createdAt`, `popularity`).
- Idempotency-Key obligatoire pour endpoints critiques de paiement.
- Rate limits:
  - Public: 120 req/min/IP
  - Auth: 10 req/min/IP
  - Checkout: 20 req/10 min/user
- Schémas de validation stricts et réponses erreurs uniformisées.
- Événements tracking validés par schéma versionné (`event_version`) pour éviter dérive de données.
- Endpoints messagerie et chatbot protégés par quotas anti-abus et anti-spam.
- Toute route `/internal-admin/*` est cachée du sitemap, des menus publics et protégée par RBAC + MFA.
- Les prix convertis sont uniquement informatifs jusqu’au checkout, où le montant final est fixé.

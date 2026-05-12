# 06 — Architecture technique

## 1. Vue d’ensemble
- Frontend Next.js SSR/ISR pour SEO + performance.
- API NestJS centralisant logique métier et exposition REST.
- PostgreSQL pour données transactionnelles, Redis pour cache/session/jobs.
- Services externes: MTN Mobile Money, Orange Money, Stripe (optionnel), Cloudinary (médias), transporteurs, Resend (emails), WhatsApp share links.
- CDN/WAF en frontal pour cache edge, sécurité et limitation bot.

## 2. Découpage applicatif
- `auth`: inscription, login, refresh, rôles.
- `access-control`: contrôle de l’accès au portail admin dédié.
- `catalog`: produits, catégories, variantes, recherche.
- `cart`: panier persistant, coupons, calculs.
- `checkout`: validation, taxes, frais livraison, création commande.
- `payment`: intents, webhooks, rapprochement paiements/commandes.
- `order`: cycle de vie commande, retours, remboursements.
- `admin`: gestion opérationnelle et merchandising.
- `notification`: emails et événements clients.
- `analytics`: ingestion événements, agrégation KPI, exposition dashboard.
- `supplier-chat`: conversations temps réel admin/fournisseur + historique.
- `supplier-dashboard`: analytics et opérations dédiées au fournisseur.
- `assistant`: chatbot de recommandation produit et guidance UX.
- `support`: ticketing, SLA, escalades et base de connaissance.
- `seo-content`: gestion contenus blog/landing/pages SEO.
- `crm`: segmentation, campagnes, automations et attribution revenu.
- `pricing-fx`: conversion des prix selon devise locale.
- `media-intelligence`: upload drag-and-drop, analyse d’image et rotation galerie.
- `ux-experimentation`: variantes A/B et personnalisation onboarding.

## 3. Flux critiques
### A. Création commande
1. Client lance checkout avec panier courant.
2. API valide prix, stock, coupon et adresse.
3. Création d’un `order_draft` et d’une intention de paiement (MTN/Orange/Stripe).
4. Confirmation côté client.
5. Réception webhook `payment_succeeded`, vérification signature.
6. Transaction DB: `order` confirmée, stock décrémenté, événements émis.
7. Envoi email confirmation + création suivi logistique.
8. Si commande >= 200 000 XAF, validation OTP avant confirmation finale.

### B2. Paiements locaux (MTN/Orange Money)
1. Client choisit MTN ou Orange Money au checkout.
2. API initie la transaction chez l’opérateur.
3. Client valide la demande sur son téléphone.
4. Callback/webhook opérateur confirme succès/échec.
5. Système applique idempotence et met à jour commande.

### B. Mise à jour stock
- Décrément stock à confirmation de paiement.
- Incrément stock en cas d’annulation avant préparation ou retour accepté.
- Protection contre survente via verrouillage optimiste et contrôle transactionnel.
- Alertes automatiques quand stock <= seuil de réapprovisionnement.
- Gestion stock précommande avec statut dédié et acompte validé (30% min).

### C. Tracking analytics et conversion
1. Frontend émet des événements standards sur chaque action clé.
2. API enrichit les événements (user_id, session_id, canal, device, geo).
3. Événements envoyés dans pipeline analytics (PostHog + stockage SQL agrégé).
4. Jobs planifiés calculent KPI (visiteurs, conversion, abandon, CA, panier moyen).
5. Dashboard admin lit les tables agrégées pour affichage rapide.
6. Exports BI accessibles depuis le back-office selon permissions.

### D. Messagerie fournisseur
1. Admin crée/ouvre une conversation liée à un contexte métier.
2. Messages échangés en temps réel via WebSocket.
3. Chaque message est persisté avec métadonnées (auteur, rôle, timestamp, pièces jointes).
4. Notifications envoyées au destinataire (in-app/email).
5. Conversation clôturée avec statut et résumé d’action.

### E. Chatbot conseiller intelligent
1. Utilisateur initie une discussion sur site.
2. Service assistant récupère contexte (catalogue, stock, préférences, budget).
3. Module livraison estime délai/coût selon distance.
4. Bot propose des choix priorisés avec justification.
5. Si confiance faible, transfert vers support humain.

### F. Évolution de rôle simple user -> fournisseur
1. Simple user soumet une demande fournisseur.
2. Admin vérifie conformité et valide/refuse.
3. Si validé, rôle `supplier` activé sans retirer `simple_user`.
4. Dashboard fournisseur disponible immédiatement.

### G. Service client structuré
1. Client crée un ticket depuis compte/commande/chatbot.
2. Moteur SLA assigne priorité et équipe.
3. Agent répond, échange et met à jour statut.
4. Si résolu, clôture avec motif + satisfaction client.
5. Les tickets alimentent la base de connaissance.
6. Les frais de retour sont calculés automatiquement selon le motif accepté.

### H. CRM marketing et relances
1. Moteur CRM segmente les utilisateurs chaque jour.
2. Triggers (abandon panier, post-achat, inactivité) créent des campagnes.
3. Envoi via email et WhatsApp Business selon consentement.
4. Tracking des conversions attribuées à chaque scénario.
5. Dashboard marketing affiche ROI par segment/campagne.

### I. Conversion devise locale
1. Détection devise locale (profil utilisateur ou géolocalisation).
2. Service FX récupère taux à intervalle régulier et les met en cache.
3. Frontend affiche prix convertis avec horodatage du taux.
4. Checkout fige la devise de paiement et le montant final.

### J. Upload intelligent et rotation d’images
1. Fournisseur glisse-dépose une ou plusieurs images.
2. Pipeline média optimise, vérifie et stocke les fichiers.
3. Service d’analyse propose des champs produit pré-remplis.
4. Fournisseur valide/corrige et publie.
5. Galerie produit active la rotation automatique selon configuration.

### K. Personnalisation UX et expérimentation
1. Nouveau visiteur passe un mini onboarding de préférences.
2. Le moteur personnalise la homepage (bloc recommandé en priorité).
3. Les variantes A/B (CTA, layout, tunnel) sont activées par segment.
4. Les métriques de conversion sont comparées automatiquement.

## 4. Gestion des erreurs
- Format standard:
  - `code` (ex: `PAYMENT_DECLINED`)
  - `message` (lisible utilisateur)
  - `details` (champ technique optionnel)
  - `request_id` (corrélation)
- Codes HTTP cohérents: 400/401/403/404/409/422/429/500.
- Journalisation centralisée des erreurs et mapping messages user-safe.

## 5. Décisions d’architecture (ADR simplifiées)
| Décision | Option retenue | Alternatives rejetées | Pourquoi |
|---|---|---|---|
| API publique | REST versionnée | GraphQL | Simplicité, cache HTTP natif, onboarding rapide |
| Base de données | PostgreSQL | MySQL, MongoDB | Transactions fortes + requêtes analytiques solides |
| Frontend | Next.js SSR/ISR | SPA pure | SEO et performances initiales supérieures |
| Queue système | BullMQ + Redis | SQS direct dès MVP | Plus simple pour démarrage tout en restant extensible |
| Paiement | Stripe | Adyen, PayPal-only | Time-to-market, docs excellentes, fiabilité |
| Paiements locaux | MTN + Orange Money | Cartes uniquement | Adoption locale supérieure et friction réduite |
| Analytics produit | PostHog + Metabase | Stack custom from scratch | Démarrage rapide + dashboard flexible |
| Messagerie temps réel | Socket.IO | Polling HTTP uniquement | UX instantanée et meilleure réactivité |
| Assistant IA | LLM + moteur de règles métier | FAQ statique | Conseils personnalisés et conversion améliorée |
| Accès admin | URL dédiée + RBAC + MFA | Admin visible dans front public | Réduction surface d’attaque et séparation claire |
| Service client | Ticketing avec SLA | Email manuel non structuré | Meilleure qualité support et suivi |
| SEO contenu | CMS headless | Contenu codé en dur | Vitesse de publication et scalabilité éditoriale |
| CRM | Automation multicanal | Campagnes manuelles | Meilleure rétention et revenus récurrents |
| Conversion devise | Provider FX + cache | Taux statiques manuels | Prix locaux précis et maintenables |
| Médias produit | Upload DnD + analyse image | Saisie 100% manuelle | Mise en ligne plus rapide et meilleure UX |
| Expérimentation UX | A/B testing intégré | Changements sans mesure | Décisions produit basées sur données |

## 6. Risques techniques
- Charge trafic élevée en promotion: autoscaling + CDN + cache agressif.
- Incohérence stock/paiement: événements idempotents + transactions DB.
- Dépendance API tierces: retries exponentiels + circuit breaker + files d’attente.
- Régression frontend sur mobile: tests E2E device + budget performance CI.
- Perte ou doublon d’événements analytics: idempotency key + validation schéma + monitoring data quality.
- Réponses chatbot inexactes: garde-fous métier, seuil de confiance et fallback support humain.
- Disponibilité variable des APIs MTN/Orange: mécanisme de reprise, statut intermédiaire et réconciliation asynchrone.
- Saturation support en pic: priorisation SLA, macros agents et self-service KB.
- Délivrabilité CRM faible: warmup domaine, réputation expéditeur, segmentation propre.
- Taux de change obsolète: refresh périodique + fallback dernier taux valide.
- Rotation image trop agressive: cadence adaptable et arrêt interaction utilisateur.
- Expériences A/B mal segmentées: garde-fous statistiques et seuil minimal d’échantillon.

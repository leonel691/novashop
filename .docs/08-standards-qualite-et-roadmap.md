# 08 — Standards qualité et roadmap

## 1. Standards de code
- Nommage clair en anglais technique (`productService`, `order-status.ts`).
- Architecture en modules avec séparation stricte domaine/infrastructure.
- Convention commits: Conventional Commits (`feat:`, `fix:`, `chore:`).
- PR obligatoire avec:
  - description du besoin
  - captures avant/après si UI
  - checklist sécurité/performance/tests
- Definition of Done:
  - code review approuvée
  - tests verts
  - docs impactées mises à jour
  - monitoring et logs cohérents sur la feature

## 2. Stratégie de tests
| Type de test | Outil | Objectif |
|---|---|---|
| Unitaires | Vitest | Vérifier la logique métier |
| Intégration | Supertest + Testcontainers | Vérifier interactions DB/API |
| E2E | Playwright | Vérifier parcours utilisateur |

Couverture minimale MVP:
- 80% lignes/fonctions sur modules critiques (auth, checkout, paiement).
- 70% global backend.
- Parcours E2E obligatoires: inscription, ajout panier, checkout, paiement, suivi commande.

## 3. Pipeline CI/CD
1. Lint + typecheck.
2. Tests unitaires et intégration.
3. Build frontend/backend.
4. Tests E2E sur environnement éphémère.
5. Déploiement staging automatique sur branche principale.
6. Déploiement production manuel avec approbation.

## 4. Sécurité opérationnelle
- Secrets centralisés (vault), jamais en dur dans le code.
- Rotation trimestrielle des clés API et secrets JWT.
- RBAC strict + MFA obligatoire sur comptes admin.
- Portail admin via URL dédiée non visible côté interface publique.
- Procédure incident:
  - détection
  - isolation
  - communication interne
  - correction
  - post-mortem documenté

## 5. Roadmap par phases
| Phase | Objectif | Livrables |
|---|---|---|
| Phase 1 | Cadrage & design système | Docs validées, user flows, maquettes UI |
| Phase 2 | MVP commerce local | Auth, catalogue, panier, checkout, paiements MTN/Orange Money |
| Phase 3 | Ops & rôles | Back-office admin, évolution simple user -> fournisseur, dashboard fournisseur |
| Phase 4 | Croissance | Dashboard analytics, messagerie fournisseurs, SEO & contenu, A/B tests |
| Phase 5 | Scale | Internationalisation, conversion devise locale, multi-entrepôt, optimisation coûts infra |
| Phase 6 | Expérience intelligente | Chatbot conseiller avancé, service client SLA, CRM marketing automatisé, UX personnalisée |

## 6. Backlog initial
- Must:
  - En tant que visiteur, je peux rechercher et filtrer les produits.
  - En tant que client, je peux ajouter/supprimer des articles du panier.
  - En tant que client, je peux payer ma commande via MTN Mobile Money ou Orange Money.
  - En tant que client, je peux suivre le statut de ma commande.
  - En tant qu’admin, je peux créer/éditer un produit avec variantes.
  - En tant qu’admin, je peux traiter une commande et mettre à jour son statut.
  - En tant qu’admin, je peux consulter un dashboard de tracking (visiteurs, conversion, achats, CA).
  - En tant qu’admin, je peux ouvrir une conversation avec un fournisseur et suivre l’historique.
  - En tant que simple user, je peux demander à devenir fournisseur.
  - En tant que fournisseur validé, je dispose d’un dashboard personnalisé sans perdre mes droits client.
  - En tant que client, je peux ouvrir un ticket support et suivre sa résolution.
  - En tant qu’utilisateur, je vois les prix convertis automatiquement dans ma devise locale.
  - En tant que client mobile, je navigue via une barre fixe en bas.
  - En tant que client, je bénéficie d’un checkout one-page fluide.
  - En tant que client, je valide un OTP pour les commandes >= 200 000 XAF.
  - En tant que client, je peux passer une précommande avec acompte de 30%.
- Should:
  - En tant que client, je peux appliquer un code promo.
  - En tant que client, je peux demander un retour depuis mon compte.
  - En tant qu’admin, je peux recevoir une alerte sur stock faible.
  - En tant que support, je peux consulter l’historique complet d’un client.
  - En tant qu’analyste, je peux filtrer les KPI par période, canal et appareil.
  - En tant que fournisseur, je peux répondre à un message admin avec pièces jointes.
  - En tant qu’admin, je me connecte via un portail dédié non visible pour les autres utilisateurs.
  - En tant qu’admin, je peux publier des articles blog/SEO via CMS.
  - En tant qu’admin marketing, je peux lancer des campagnes CRM email/WhatsApp segmentées.
  - En tant que fournisseur, je peux uploader mes images produit par drag-and-drop.
  - En tant que fournisseur, je peux pré-remplir automatiquement les infos produit depuis les images.
  - En tant que visiteur, je reçois des suggestions de recherche instantanées.
  - En tant que client, je peux choisir et garder mon thème clair/sombre.
  - En tant que client, je peux naviguer en FR ou EN.
  - En tant que client, je vois la note publique du fournisseur.
- Could:
  - En tant que client, je reçois des recommandations personnalisées.
  - En tant que client, je peux sauvegarder des produits en favoris.
  - En tant qu’analyste, je peux exporter les données analytics en CSV/JSON.
  - En tant que client, je peux discuter avec un chatbot qui me conseille selon budget, envies et délai/coût de livraison.
  - En tant qu’utilisateur, je peux partager des produits sur WhatsApp avec lien traqué.
  - En tant que client, je peux résoudre mes problèmes via une base de connaissance sans ticket.
  - En tant que client, je vois les images produit s’alterner automatiquement pour mieux visualiser la variété.
  - En tant que produit owner, je peux lancer des tests A/B sur CTA et layouts.
  - En tant que client, je peux activer le paiement à la livraison après la phase MVP.

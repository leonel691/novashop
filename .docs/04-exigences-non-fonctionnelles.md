# 04 — Exigences non fonctionnelles

## 1. Performance
- LCP < 2.2s sur mobile (p75), CLS < 0.1, INP < 200ms.
- Temps de réponse API lecture < 250ms (p95), écriture < 400ms (p95).
- Taux d’erreurs HTTP 5xx < 0.5% en charge nominale.
- Mise en cache CDN pour assets statiques et pages catalogue.
- Latence réponse chatbot < 2 secondes (p95) pour la majorité des requêtes.
- Temps de chargement galerie produit (première image) < 1 seconde (p95) sur mobile 4G.
- Temps d’affichage des suggestions de recherche < 200ms (p95) côté interface.

## 2. Sécurité
- HTTPS obligatoire (TLS 1.2+) sur tous les environnements publics.
- Hash mots de passe avec Argon2id.
- Protection XSS/CSRF/SQL injection via validation stricte et requêtes paramétrées.
- Rate limiting sur auth, panier, checkout et endpoints sensibles.
- MFA obligatoire pour les comptes admin.
- Signature et vérification systématique des webhooks.
- Chiffrement des messages fournisseur et contrôle d’accès strict par rôle.
- Filtrage contenu pour bloquer liens malveillants et pièces jointes non autorisées.
- Portail admin sur URL dédiée non indexée, non visible dans le front public.
- Contrôle d’accès admin en défense multiple: rôle `admin`, MFA, et journalisation de toutes les connexions.
- Rate limit IP strict sur auth/checkout/paiement.

## 3. Disponibilité
- Uptime cible: 99.9% mensuel.
- Backups DB automatiques: snapshot horaire + rétention 30 jours.
- RPO <= 15 minutes, RTO <= 60 minutes.
- Déploiement sans interruption via rolling strategy.

## 4. Scalabilité
- Capacité cible initiale: 3 000 utilisateurs concurrents.
- Support de 10 000 commandes/jour en pic promotionnel.
- Architecture stateless pour permettre scale horizontal API/front.
- Queues asynchrones pour emails, webhooks, exports et tâches lourdes.

## 5. Conformité et légal
- Conformité RGPD: consentement cookies granulaire, export/suppression données.
- Politique confidentialité, CGV/CGU, politique retours et remboursements.
- Journalisation des consentements marketing.
- Stockage minimal des données sensibles et durée de rétention définie.
- Conformité aux exigences opérateurs de paiement mobile (MTN/Orange Money) et traçabilité des transactions.

## 6. Observabilité
- Logs structurés JSON avec corrélation `request_id`.
- Monitoring métriques infra/app (CPU, RAM, latence, erreurs, queue lag).
- Alerting temps réel sur incidents critiques (paiement indisponible, erreur checkout).
- Traces distribuées sur parcours clés (search -> cart -> checkout -> payment).
- Qualité analytics:
  - Taux de perte événements tracking < 1%.
  - Délai de disponibilité dashboard < 5 minutes pour le quasi temps réel.
  - Écart max de calcul KPI < 0.5% entre dashboard et base de commandes.
- Qualité chatbot:
  - Taux de résolution autonome >= 60% des demandes simples.
  - Taux de transfert au support humain tracé et analysé.
- Qualité devise:
  - Rafraîchissement des taux de change au minimum toutes les 30 minutes.
  - Horodatage du taux visible dans les logs et audit de prix.

## 7. Accessibilité et UX
- Conformité WCAG 2.1 AA sur les parcours clés.
- Navigation clavier complète sur checkout, recherche et compte.
- Contrastes compatibles mode clair/sombre.
- Support bilingue FR/EN sur l’ensemble des parcours d’achat.

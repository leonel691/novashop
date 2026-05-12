# 02 — Spécifications produit

## 1. Rôles utilisateurs
- Visiteur non connecté: consulte le catalogue, recherche et découvre les produits.
- Simple user: compte client standard (achat, suivi commande, retours, chatbot, wishlist).
- Fournisseur: vendeur partenaire avec dashboard dédié (produits, transactions, opérations) et privilèges de simple user conservés.
- Admin: gestion complète de la plateforme (catalogue, paiements, fournisseurs, analytics, sécurité).

## 2. Parcours utilisateur principal
1. Arrivée via SEO, campagne ads ou réseaux sociaux.
2. Navigation catalogue avec recherche sémantique, filtres et tri.
3. Consultation fiche produit (images, variantes, stock, avis, délai livraison).
4. Ajout au panier et estimation frais/livraison.
5. Checkout one-page: identification, adresse, transporteur, paiement.
6. Validation paiement et confirmation immédiate.
7. Notification email de commande puis notification d’expédition.
8. Suivi colis et gestion post-achat (retour, échange, support).
9. Partage des produits sur WhatsApp pour recommandation ou publicité communautaire.

## 3. Fonctionnalités clés (MVP)
| Fonctionnalité | Description | Priorité |
|---|---|---|
| Catalogue | Recherche full-text, filtres multi-critères, tri pertinence/prix/nouveautés | Haute |
| Fiche produit | Galerie HD, zoom, variantes, disponibilité en temps réel, avis vérifiés | Haute |
| Panier | Ajout/suppression, quantités, code promo, persistance multi-session | Haute |
| Checkout | Adresse, méthode livraison, résumé taxes/frais, paiement sécurisé | Haute |
| Compte client | Profil, adresses, historique commandes, suivi retours | Moyenne |
| Back-office admin | CRUD produit, stock, commandes, promotions, statuts logistiques | Haute |
| Dashboard tracking | KPI temps réel: visiteurs, conversion, achats, abandon panier, CA | Haute |
| Messagerie fournisseurs | Chat direct équipe <-> fournisseurs avec historique, pièces jointes et statuts | Haute |
| Chatbot assistant client | Conseils produits selon envies, budget, distance de livraison et UX guidée | Haute |
| Paiements locaux | Encaissement via MTN Mobile Money et Orange Money | Haute |
| Dashboard fournisseur | Vue personnalisée des ventes, marges, stocks, litiges et performances | Haute |
| Partage WhatsApp | Partage produit/campagne en 1 clic avec liens traqués | Haute |
| Service client structuré | Tickets, SLA, base de connaissance, escalade bot -> humain | Haute |
| SEO & contenu | Pages optimisées, blog, maillage interne, stratégie mots-clés | Haute |
| CRM marketing | Segmentation, campagnes email/WhatsApp, relance panier, fidélité | Haute |
| Conversion devise locale | Affichage automatique des prix dans la monnaie locale de l’utilisateur | Haute |
| Upload fournisseur drag-and-drop | Import d’images produit par glisser-déposer avec pré-remplissage des infos | Haute |
| Rotation d’images produit | Plusieurs images alternent automatiquement sur fiche/liste produit | Moyenne |
| Design system UI | Tokens visuels, composants cohérents, mode clair/sombre | Haute |
| Onboarding intelligent | Quiz préférences pour personnaliser l’expérience initiale | Moyenne |
| Recherche instantanée | Suggestions en temps réel et tolérance aux fautes | Haute |
| Checkout frictionless | Tunnel one-page optimisé mobile et conversion | Haute |
| A/B testing UX | Tests contrôlés sur CTA, layouts et conversion | Moyenne |

## 4. Règles métier
- Réservation de stock au checkout pendant 15 minutes.
- Décrément stock uniquement après confirmation paiement.
- Codes promo cumulables uniquement si explicitement marqués "stackable".
- Frais de livraison offerts au-delà de 70 EUR.
- Retour autorisé sous 14 jours si état produit conforme.
- Annulation possible tant que le statut est "pending" ou "paid_non_fulfilled".
- Une commande remboursée partiellement met à jour les métriques de marge.
- Les produits locaux représentent la majorité du catalogue actif (minimum 70%).
- Les produits étrangers restent disponibles en assortiment complémentaire (maximum 30%).
- Les comptes "simple user" peuvent demander le statut fournisseur après vérification.
- Un compte fournisseur conserve l’ensemble des privilèges simple user.
- La devise d’affichage côté client suit la localisation (avec option manuelle de changement).
- Le prix final payé reste figé dans la devise de transaction choisie au checkout.
- Un produit peut contenir plusieurs images actives avec ordre/rotation configurable.
- Modèle fournisseur lancement: 0 frais, puis passage à commission (cible initiale 5%).
- Livraison gratuite non activée au lancement.
- Livraison urbaine cible: 24h.
- Précommande autorisée avec acompte minimum 30%.

## 5. Scénarios d’erreur attendus
- Paiement refusé: afficher motif générique, proposer un autre moyen de paiement.
- Rupture de stock en checkout: recalcul panier et proposition d’alternative.
- Adresse invalide: validation avec suggestion de correction.
- Coupon expiré ou non applicable: message explicite + règles affichées.
- Timeout API transporteur/paiement: statut "pending_verification" et retry automatisé.
- Échec MTN/Orange Money: reprise de paiement sur même commande sans double débit.
- Lien WhatsApp invalide: fallback vers lien court générique traqué.
- Taux de change indisponible: fallback sur dernier taux validé + horodatage visible.
- Upload image invalide/corrompue: rejet explicite + message d’erreur précis.
- Échec pré-remplissage produit: sauvegarde brouillon + édition manuelle autorisée.

## 6. Dashboard de tracking (admin)
- Périmètre dashboard:
  - Nombre de visiteurs (total, uniques, nouveaux vs récurrents).
  - Taux de conversion visiteur -> achat.
  - Pourcentage d’achats finalisés vs paniers créés.
  - Chiffre d’affaires (jour/semaine/mois) et panier moyen.
  - Taux d’abandon panier et abandons par étape checkout.
  - Produits les plus vus, ajoutés au panier, achetés.
- Filtres:
  - Période (24h, 7j, 30j, personnalisé).
  - Canal d’acquisition (SEO, Ads, Social, Direct).
  - Appareil (mobile, desktop, tablette) et pays.
- Visualisation:
  - Cartes KPI + courbes temporelles + entonnoir conversion.
  - Classements (top produits, top catégories, top campagnes).

## 7. Messagerie fournisseurs
- Canal privé entre administrateurs autorisés et fournisseurs.
- Fonctionnalités:
  - Conversations par sujet (produit, prix, stock, litige, livraison).
  - Messages temps réel, accusé de lecture, recherche dans l’historique.
  - Pièces jointes (bon de livraison, devis, photos).
  - Statuts de conversation (`open`, `pending_supplier`, `resolved`).
- Cas d’usage:
  - Négociation prix.
  - Confirmation réassort.
  - Suivi incidents qualité/logistique.
  - Validation catalogue fournisseur avant publication.

## 8. Chatbot conseiller (UX intelligente)
- Objectifs:
  - Guider l’utilisateur dans son choix produit.
  - Proposer des options selon style/envie, budget et usage.
  - Recommander les meilleures options selon distance de livraison et coût final.
- Capacités:
  - Questions guidées (préférences, taille, couleur, budget max, délai souhaité).
  - Recommandations personnalisées en temps réel.
  - Simulation coût total (produit + livraison) selon adresse/pays.
  - Comparaison de choix avec explications simples ("meilleur rapport qualité/prix", "livraison la plus rapide").

## 9. Évolution de rôle: simple user -> fournisseur
- Le simple user soumet une demande fournisseur depuis son compte.
- Vérification admin (identité, conformité, catégories autorisées).
- Activation du rôle fournisseur avec accès dashboard dédié.
- Le fournisseur garde toutes les capacités client (achats, retours, suivi, favoris).

## 10. Accès admin sécurisé
- Le portail admin est accessible uniquement via une URL dédiée non exposée dans l’interface publique.
- Les routes admin exigent rôle `admin` + MFA.
- Toute tentative d’accès non autorisée est journalisée et bloquée.

## 11. Service client structuré
- Support omnicanal: formulaire web, email, WhatsApp Business.
- Ticketing centralisé avec priorités (`low`, `medium`, `high`, `urgent`) et statuts (`open`, `pending_user`, `pending_agent`, `resolved`, `closed`).
- SLA:
  - première réponse < 15 minutes pour urgent,
  - < 2 heures pour standard.
- Base de connaissance publique (FAQ, retours, paiements, livraison).
- Escalade automatique du chatbot vers agent humain si le besoin n’est pas résolu.

## 12. SEO & contenu
- SEO technique:
  - sitemap dynamique,
  - robots.txt géré par environnement,
  - balises canonical et schema.org.
- SEO contenu:
  - pages catégories optimisées,
  - fiches produits enrichies,
  - blog orienté intention d’achat locale.
- Stratégie:
  - calendrier éditorial mensuel,
  - clustering mots-clés transactionnels/informationnels,
  - maillage interne vers pages à forte conversion.

## 13. CRM marketing
- Segmentation automatique: nouveaux clients, récurrents, inactifs, abandons panier.
- Campagnes:
  - email (bienvenue, relance panier, post-achat),
  - WhatsApp (promotions ciblées, nouveautés, suivi).
- Mécaniques de rétention:
  - coupons personnalisés,
  - points fidélité,
  - parrainage.
- Pilotage:
  - taux d’ouverture/clic/conversion par campagne,
  - revenu attribué par canal.

## 14. Conversion de devise locale
- Affichage automatique des prix dans la devise locale détectée (ex: XAF).
- Devise locale par défaut plateforme: XAF.
- Option utilisateur pour basculer de devise sans perdre son panier.
- Arrondi commercial cohérent par devise (règles définies).
- Historique des taux de change conservé pour audit.

## 15. Upload fournisseur en drag-and-drop
- Le fournisseur peut glisser-déposer plusieurs images dans le formulaire produit.
- Le système extrait automatiquement des informations proposées:
  - nom du produit suggéré,
  - catégorie probable,
  - couleur dominante et attributs visuels,
  - description courte suggérée.
- Le fournisseur valide ou corrige avant publication.
- Prévisualisation immédiate des images, compression et contrôle qualité.

## 16. Rotation automatique des images produit
- Chaque produit possède une galerie multi-images.
- En listing et/ou fiche, les images alternent automatiquement selon une cadence configurable (ex: toutes les 3 secondes).
- L’utilisateur peut aussi naviguer manuellement (swipe/clic miniatures).
- La rotation s’arrête au survol pour améliorer la lisibilité.

## 18. Décisions atelier produit (validées)
- Acquisition:
  - priorité: acquisition nouveaux clients;
  - leviers: WhatsApp/influence locale + ads + promotions de lancement;
  - budget marketing mensuel: 200 000 à 500 000 XAF.
- Catalogue:
  - stratégie de mise en avant: mix équilibré de toutes les catégories.
- Localisation:
  - langues lancement: français + anglais.
- Livraison:
  - partenaires livreurs locaux uniquement au lancement;
  - second passage de livraison: payant;
  - échec livraison: pas d’annulation automatique.
- Support:
  - 2 agents au lancement;
  - objectif réponse moyen: < 30 minutes.
- Fournisseurs:
  - validation demande fournisseur: < 24h;
  - documents requis: CNI + numéro mobile money + adresse;
  - publication produit immédiate sans validation admin préalable;
  - notation fournisseur visible publiquement;
  - suspension automatique après 5 annulations non justifiées.
- Paiement et risque:
  - MTN + Orange uniquement au lancement;
  - OTP requis pour commandes >= 200 000 XAF;
  - limitation stricte par IP, sans blocage automatique du compte.
- Commande et retours:
  - stock confirmé + précommande;
  - frais de retour: selon motif;
  - remboursement cible après validation retour: 48h;
  - cash on delivery prévu après stabilisation MVP.
- CRM:
  - pas de parrainage au lancement;
  - campagnes WhatsApp sans limite fixe au lancement.

## 17. Décisions UI/UX validées
- Style visuel global: coloré et dynamique.
- Couleur primaire: violet néon.
- Thème: mode clair + mode sombre natif.
- Navigation mobile: barre fixe en bas.
- Fiche produit: rotation auto des images toutes les 3 secondes (avec pause interaction).
- Checkout: one-page complet.
- Support visible: widget aide (chatbot + agent) en bas à droite.
- Homepage personnalisée: bloc "Recommandé pour vous" en premier.

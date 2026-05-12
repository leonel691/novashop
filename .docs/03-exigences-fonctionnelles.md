# 03 — Exigences fonctionnelles

## Format recommandé
Toutes les exigences utilisent des IDs traçables (FR-XXX), liés aux tickets d’implémentation et aux tests d’acceptation.

| ID | Exigence | Critère d’acceptation |
|---|---|---|
| FR-001 | Un utilisateur peut créer un compte | Compte créé, email de vérification envoyé, statut `email_verified` mis à jour après clic |
| FR-002 | Un client peut ajouter un produit au panier | Panier mis à jour immédiatement et persisté côté serveur |
| FR-003 | Un client peut payer sa commande | Commande confirmée uniquement après webhook de paiement valide |
| FR-004 | L’admin peut gérer les produits | CRUD complet avec validation des champs requis et audit log |
| FR-005 | Le client peut filtrer et trier les produits | Les résultats reflètent les critères choisis sans rechargement complet |
| FR-006 | Le client suit sa commande | Timeline de statuts disponible dans l’espace client |
| FR-007 | L’admin gère le stock | Ajustement manuel/import CSV et alerte seuil bas |
| FR-008 | Le client peut demander un retour | Demande créée avec statut et motif, visible dans l’espace client |
| FR-009 | Le système envoie des emails transactionnels | Emails envoyés pour création, paiement, expédition, remboursement |
| FR-010 | Le simple user peut devenir fournisseur | Demande créée, validée par admin, rôle mis à jour sans perte de privilèges client |
| FR-011 | Le système collecte les événements utilisateurs clés | Chaque événement est tracé avec timestamp, user/session, source et metadata |
| FR-012 | L’admin consulte un dashboard analytics | Dashboard affiche visiteurs, conversion, achats et CA par période |
| FR-013 | Le système calcule les taux de conversion | Conversion globale et par étape checkout disponibles |
| FR-014 | L’admin filtre les analytics | Filtres fonctionnels par période, canal, appareil, pays |
| FR-015 | L’admin exporte les données analytics | Export CSV/JSON conforme au périmètre filtré |
| FR-016 | L’admin peut chatter avec un fournisseur | Conversation créée, messages échangés en temps réel et historisés |
| FR-017 | Le fournisseur reçoit et répond aux messages | Notifications et accusés de lecture gérés correctement |
| FR-018 | Le chatbot conseille un utilisateur | Suggestions de produits cohérentes avec préférences et budget |
| FR-019 | Le chatbot prend en compte la distance de livraison | Recommandations ajustées selon délai/coût de livraison estimé |
| FR-020 | Le chatbot améliore le parcours UX | Diminution des abandons sur pages produit et panier mesurable via KPI |
| FR-021 | Le checkout supporte MTN Mobile Money | Paiement confirmé via callback/webhook et statut commande mis à jour |
| FR-022 | Le checkout supporte Orange Money | Paiement confirmé via callback/webhook et statut commande mis à jour |
| FR-023 | Les utilisateurs partagent les produits sur WhatsApp | Bouton partage disponible sur fiche produit, panier et confirmation |
| FR-024 | Le fournisseur dispose d’un dashboard personnalisé | Vue ventes, transactions, stocks, litiges, performance disponible |
| FR-025 | L’accès admin se fait via URL dédiée sécurisée | Route non exposée publiquement, accès bloqué sans rôle admin + MFA |
| FR-026 | Le système gère un support client par ticket | Ticket créé, assigné, suivi avec historique et SLA |
| FR-027 | Le chatbot escalade vers un humain si nécessaire | Conversation transférée avec contexte complet |
| FR-028 | Le système publie une base de connaissance | Articles accessibles, recherchables et catégorisés |
| FR-029 | La plateforme applique une stratégie SEO technique | Sitemap, canonical, metadata et schema générés correctement |
| FR-030 | La plateforme gère un blog e-commerce | Création/publication d’articles avec tags et SEO metadata |
| FR-031 | Le système segmente les clients automatiquement | Segments mis à jour quotidiennement selon comportement |
| FR-032 | Le système envoie des campagnes CRM | Campagnes email/WhatsApp planifiées et traçables |
| FR-033 | Le système relance les paniers abandonnés | Relance envoyée avec délai configurable et tracking conversion |
| FR-034 | Le système suit la performance CRM | Dashboard campagne avec taux ouverture, clic, conversion et revenu |
| FR-035 | Le système convertit les prix en devise locale | Prix affichés selon devise locale avec taux horodaté |
| FR-036 | Le fournisseur upload des images en drag-and-drop | Upload multiple fluide avec prévisualisation et validation |
| FR-037 | Le système pré-remplit les infos produit depuis les images | Nom/catégorie/couleur suggérés et éditables avant enregistrement |
| FR-038 | Un produit supporte la rotation automatique d’images | Galerie multi-images alternée selon intervalle configuré |
| FR-039 | Le front applique un design system cohérent | Composants et styles unifiés en mode clair/sombre |
| FR-040 | Le système propose un onboarding de préférences | Quiz court appliqué pour personnaliser l’accueil |
| FR-041 | La recherche affiche des suggestions instantanées | Résultats suggérés en < 200ms côté UI |
| FR-042 | Le mobile utilise une navigation basse fixe | Barre de navigation toujours accessible au pouce |
| FR-043 | Le système supporte les tests A/B UX | Variantes activables avec métriques de conversion |
| FR-044 | Le système gère la précommande avec acompte | Précommande validée si acompte >= 30% |
| FR-045 | Le système applique OTP pour commandes élevées | OTP obligatoire à partir de 200 000 XAF |
| FR-046 | Le système publie la note fournisseur | Note visible côté client sur fiche fournisseur/produit |
| FR-047 | Le système suspend un fournisseur en dérive | Suspension automatique après 5 annulations non justifiées |
| FR-048 | Le système calcule les frais de retour selon motif | Règles de frais appliquées automatiquement |
| FR-049 | Le système supporte FR + EN | Interface disponible en français et anglais |
| FR-050 | Le système sauvegarde checkout récurrent | Adresse et moyen de paiement sauvegardés pour réachat |

## Exigences par module
### A. Authentification et compte
- Inscription email + mot de passe avec politique forte.
- Connexion sécurisée avec gestion de session JWT + refresh tokens.
- Réinitialisation mot de passe par lien à durée limitée.
- Gestion profil: nom, téléphone, adresses, préférences marketing.
- Suppression de compte conforme RGPD.
- Workflow de demande fournisseur et validation manuelle admin.

### B. Catalogue et recherche
- Navigation par catégories hiérarchiques.
- Recherche textuelle tolérante aux fautes.
- Filtres: prix, taille, couleur, disponibilité, marque, note.
- Tri: pertinence, prix asc/desc, nouveautés, meilleures ventes.
- Pagination cursor-based et suggestions produits similaires.
- Affichage prix localisé avec conversion de devise côté front.
- Galerie multi-images avec rotation automatique et contrôle utilisateur.
- Barre de recherche avec auto-complétion et correction orthographique légère.

### C. Commandes et paiement
- Création commande atomique à partir du panier.
- Intégration paiements locaux MTN Mobile Money et Orange Money.
- Intégration complémentaire carte/wallet via prestataire externe.
- Webhooks signés pour synchronisation statuts de paiement.
- Gestion statuts commande: pending, paid, preparing, shipped, delivered, returned, refunded.
- Génération facture PDF et notifications automatiques.
- OTP de sécurité au-delà de 200 000 XAF.
- Support de la précommande avec acompte de 30%.

### D. Administration
- Gestion catalogue: produits, variantes, médias, catégories, prix.
- Gestion stocks: seuils d’alerte, historique mouvements.
- Gestion commandes: recherche, filtrage, changement statut, remboursement.
- Gestion promotions: codes promo, périodes, conditions d’éligibilité.
- Gestion rôles: `simple_user`, `supplier`, `admin`.
- Validation des demandes fournisseurs.
- Accès via portail admin dédié non exposé.
- Suspension fournisseur automatique après seuil d’annulations.
- Paramétrage des devises actives et des règles d’arrondi.

### E. Analytics et tracking
- Tracking des événements: `page_view`, `product_view`, `add_to_cart`, `checkout_started`, `payment_succeeded`, `order_completed`.
- Agrégation journalière et horaire des KPI business.
- Calcul des funnels: visite -> vue produit -> panier -> checkout -> achat.
- Dashboard admin avec widgets KPI, graphiques et segments.
- Exports analytiques pour exploitation marketing et BI.

### F. Messagerie fournisseurs
- Création de conversations admin/fournisseur par contexte (`product_id`, `order_id`, `shipment_id`).
- Messagerie temps réel (WebSocket) avec historique paginé.
- Pièces jointes sécurisées et quotas de taille.
- Statuts de conversation et assignation interne côté admin.
- Disponible uniquement pour rôles `supplier` et `admin`.

### G. Chatbot assistant client
- Assistant conversationnel disponible sur pages catalogue, produit, panier.
- Recommandations basées sur:
  - préférences explicites (style, couleur, taille),
  - budget,
  - disponibilité produit,
  - distance de livraison et coût estimé.
- Passage fluide du bot vers support humain en cas d’incertitude.

### H. Partage et acquisition WhatsApp
- Génération de liens partageables courts avec tracking UTM.
- Boutons WhatsApp sur pages à fort impact conversion.
- Attribution des visites/conversions générées via partages.

### I. Service client
- Création de tickets par client (commande, paiement, livraison, retour, autre).
- Routage automatique des tickets (priorité et équipe cible).
- SLA paramétrables avec alertes de dépassement.
- Escalade chatbot -> agent humain avec reprise de contexte.
- Base de connaissance self-service reliée aux tickets.

### J. SEO et contenu
- Génération des balises SEO par page produit/catégorie/blog.
- Gestion CMS des contenus (articles, guides, landing pages).
- Routage SEO-friendly (`slug`) et redirections 301 gérées.
- Monitoring de positions et trafic organique par page cible.

### K. CRM marketing
- Segmentation comportementale et transactionnelle.
- Orchestration campagnes email/WhatsApp par scénarios.
- Automations: bienvenue, relance panier, cross-sell, réactivation.
- Mesure ROI par campagne et par segment.
- Mode lancement: pas de parrainage.

### L. Produits médias & devise
- Conversion de devise via service de taux avec fallback.
- Upload fournisseur par drag-and-drop multi-fichiers.
- Suggestion automatique des champs produit à partir d’analyse d’image.
- Rotation d’images configurable par produit (intervalle, ordre, activation).

### M. UI/UX et expérience
- Design system avec tokens (couleurs, typo, spacing, ombres, rayon).
- Mode clair/sombre natif avec persistance de préférence.
- Onboarding intelligent pour personnaliser les recommandations.
- Checkout one-page optimisé mobile-first.
- Framework A/B testing pour valider les améliorations UX.

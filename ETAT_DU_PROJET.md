# 📌 ÉTAT DU PROJET — Nadia & co

> **Mémo de reprise** — mis à jour le **21 août 2026**. Ce fichier résume tout l'état du projet pour reprendre le travail à tout moment.

---

## 1. Identité du projet

| Élément | Valeur |
|---|---|
| **Nom** | Nadia & co — Saveurs artisanales & Élégance africaine |
| **Ville** | Lomé, Togo |
| **Type** | Site vitrine + boutique en ligne + admin (full-stack front, backend Firebase) |
| **Contact** | garbanadia09@gmail.com · WhatsApp +228 93 28 60 83 |
| **Fondatrice** | Nadia Garba |

## 2. Repo & Git

| Élément | Valeur |
|---|---|
| **Dépôt** | https://github.com/rimalazar2/nadia-co (PRIVÉ) |
| **Branche** | `main` (seule branche) |
| **Remote** | `origin` → https://github.com/rimalazar2/nadia-co.git |
| **Identité git** | `rimalazar2` / `rimalazar224@gmail.com` (configurée globalement) |
| **.gitignore** | `node_modules/`, `images-thumb/`, `images-webp/`, logs, OS files |

### Historique des commits
```
b8c4837 admin: placeholder Public Key v4 + variables template EmailJS + memo (guide v4)
593df88 memo: culture de travail et conventions (section 9) + validation 1er produit avec photo
43d3ea4 memo: session 10/08 soir — photos sans carte (lien image), tarification client, photo test
f33098f admin: champ lien d'image visible (photos sans Firebase Storage, sans carte bancaire)
de671bd securite: regles Storage (upload photos admin uniquement, lecture publique)
6b61757 securite: firestore.rules (ecriture admin uniquement) + memo du 10/08 a jour
8ebe338 contenu: og-image branding, nettoyage sharp, hreflang FR/EN (7 pages), onglet Blog admin, memo a jour
7ded829 Upload d'images fiabilise (compression, erreurs FR) + photos reelles boutique/mode + fusion produits locaux + tests E2E
1cefbd7 Nettoyage vercel.json (name deprecie) + .vercel dans .gitignore + memo a jour (deployment Vercel, tache 1 terminee)
a34f925 Ajout ETAT_DU_PROJET.md : memo de reprise du projet
9fdad4b Suppression du dossier images/ (31 Mo inutilises) et des derives images-thumb, images-webp
f7450ae Corrections SEO et coherence : canonicals /pages/, og-image, blog au sitemap, hreflang, vanta fige, port 3456, README
46ca3e8 Initial commit : site vitrine et boutique Nadia & co (Firebase, traiteur, mode)
```

## 3. Structure actuelle du projet

```
nadia-co/
├── ETAT_DU_PROJET.md          # ⭐ Ce mémo de reprise
├── README.md                  # Documentation complète
├── dev-server.js              # Serveur de dev (port 3456)
├── firebase-config.js         # Config Firebase + logique backend complète
├── og-image.jpg               # Image de partage social (1200x630)
├── package.json / package-lock.json
├── vercel.json                # Déploiement Vercel
├── robots.txt / sitemap.xml   # SEO
├── Cahier_des_Charges_...     # Cahier des charges
└── pages/
    ├── index.html                     # Accueil
    ├── nadia_co_boutique.html         # Boutique
    ├── nadia_co_traiteur.html         # Traiteur
    ├── nadia_co_mode.html             # Mode
    ├── nadia_co_produit.html          # Fiche produit (?id=N)
    ├── nadia_co_apropos.html          # À propos
    ├── nadia_co_blog.html             # Blog
    ├── nadia_co_contact.html          # Contact
    ├── admin.html                     # Administration
    ├── mentions_legales.html          # Mentions légales
    ├── politique_confidentialite.html # Politique de confidentialité
    ├── cgv.html                       # CGV
    └── shared.js                      # Scripts partagés (i18n, icons, lang)
```

## 4. Stack technique

- **HTML5 / CSS3 / JS vanilla** — 12 pages statiques
- **Firebase v10 compat SDK** (CDN gstatic, versions 10.14.1) : Firestore, Auth, Storage
- **EmailJS** (optionnel, non configuré — clés vides dans firebase-config.js)
- **Anime.js 3.2.2**, **Vanta.js 0.5.24** (figé ✅), **Three.js r134**
- **Node.js** : dev-server.js (zéro dépendance) — **aucune dépendance npm** (sharp désinstallé le 10 août)
- **Vercel** : déploiement statique (`vercel.json`)

## 5. Travail effectué (session du 7 août 2026)

1. **Initiation Git** : `git init` (main), `.gitignore`, commit initial, création du dépôt privé GitHub `rimalazar2/nadia-co`, push ✅
2. **Audit complet** du projet (cohérence, références, SEO, docs)
3. **Corrections SEO** :
   - Canonicals + `og:url` des **10 pages** → URLs `/pages/...` (plus de 404)
   - `og-image.jpg` créé (1200×630) — aperçus sociaux réparés
   - Page **Blog ajoutée au sitemap.xml** (11 URLs)
   - hreflang unifié `?lang=en` + `shared.js` lit le paramètre URL
   - Vanta figé en 0.5.24 (fini le `@latest` instable)
4. **Nettoyage** : suppression du dossier `images/` (31 Mo, inutilisé) + `images-thumb/`, `images-webp/` du disque — `og-image.jpg` conservé
5. **Cohérence doc/code** : port dev-server 3456, `vercel.json` (name `nadia-co` + route `/blog`), README synchronisé (URL clone réelle, blog, collections Firestore)

## 5bis. Travail effectué (session du 8-9 août 2026 — ✅ COMMITÉ `7ded829`)

1. **Upload d'images fiabilisé** (`firebase-config.js`) :
   - `uploadImage()` retourne désormais `{ok, url}` (plus un simple string)
   - Nouvelle `compressImage()` : compression/redimensionnement côté client (1400 px, JPEG 0.82), détection HEIC (iPhone) → message explicite, fond blanc sur PNG transparents
   - Nouvelle `translateStorageError()` : erreurs Firebase Storage traduites en français clair
   - `checkFirebaseConnection()` : test d'écriture RÉEL dans Storage si connecté + message d'erreur détaillé
2. **Admin** (`admin.html`) :
   - Une vraie connexion Firebase prime sur le mode démo (nettoyage du flag localStorage)
   - Mode démo : charge directement depuis localStorage
   - `saveProduct()` : compression avant upload, **blocage de la sauvegarde si l'image échoue** (avec le vrai message), support images base64 en mode démo
   - Statut Storage du diagnostic : « Accessible / Bloqué » + message français
3. **Boutique & Mode** : les cartes produits affichent les **vraies photos** (`pcard-photo`, `cc-photo`, `qv-photo`) au lieu de la lettre initiale — avec fallback propre si l'image échoue
4. **Mode** : filtrage par catégorie (`mode`/`bazin`/`access`) au lieu des IDs 5-12 codés en dur
5. **`shared.js`** : `mergeLocalProducts()` — les produits ajoutés en mode démo (localStorage) sont fusionnés au catalogue Firestore
6. **Tests E2E** (`e2e-test.js`, `e2e-debug.js`) : scripts Puppeteer (nécessitent `puppeteer-core`) pour tester le flux « ajouter un produit avec image » en mode démo

## 5ter. Déploiement Vercel (9 août 2026 — ✅ TÂCHE 1 TERMINÉE)

1. **Site en ligne** : https://nadia-co.vercel.app (premier déploiement le 9 août, `Ready in 6s`)
2. **Projet Vercel** : `rimalazar/nadia-co` — lié via CLI avec jeton `vcp_...` (à révoquer/régénérer si besoin sur https://vercel.com/account/tokens)
3. **Repo GitHub connecté** : `rimalazar2/nadia-co` → chaque push sur `main` redéploie automatiquement ✅
4. **Vérifications passées** : `/` (200, 57 Ko), `/boutique` `/mode` `/admin` (redirections 308 → /pages/...), `/pages/*`, `firebase-config.js` (200), headers OK
5. **Nettoyage** : propriété `name` dépréciée retirée de `vercel.json` ; dossier local `.vercel/` ajouté au `.gitignore` (par le CLI, normal)

## 5quater. Session du 10 août 2026 (✅ COMMITÉ)

1. **Site rendu public** — Protection Vercel (Deployment Protection/SSO) désactivée depuis le tableau de bord Vercel → le site est visible sans connexion sur https://nadia-co.vercel.app
2. **Fix 404 des liens relatifs** (`vercel.json`) — les pages utilisent des liens relatifs (`nadia_co_mode.html` sans `/pages/`) qui 404aient depuis la racine. Ajout de redirections vers `/pages/` : `"/nadia_co_(.*)"` → `"/pages/nadia_co_$1"` (+ index.html, admin.html, cgv, mentions légales, politique). ⚠️ **Leçon** : la syntaxe `"/nadia_co_*"` + `$1` n'est PAS reconnue par Vercel — utiliser `(.*)` + `$1` (commits `3438800` puis `1d72e52`)
3. **Connexion Google admin réparée** — le domaine `nadia-co.vercel.app` a été ajouté aux **Authorized domains** de Firebase Auth (console Firebase → Authentication → Settings) — sans cela, popup Google refusée (erreur « domaine non autorisé »)
4. **Sécurité admin renforcée** (`firebase-config.js` + `admin.html`) :
   - Liste blanche `ADMIN_EMAILS = ['rimalazar224@gmail.com', 'garbanadia09@gmail.com']` + fonction `isAdminEmail()`
   - `onAuthStateChanged` : tout email non autorisé → **déconnexion immédiate** + message « Accès refusé »
   - **Mode démo désactivé en ligne** (visible uniquement sur localhost) — il aurait permis à n'importe qui d'accéder à l'interface admin
   - Commits : `2c506d0`, `05c3775`
5. **`firestore.rules` créé** — règles de sécurité prêtes : lecture publique (produits, blog, avis), écriture réservée aux 2 emails admin, inscriptions/commandes/analytics publiques en création seule. ⏳ **À publier** : console Firebase → Firestore → Règles → coller + Publier
6. **OG image de marque recréée** (`og-image.jpg` 1200×630) — dégradé bordeaux/or + « Nadia & co » + tagline (générée via sharp, puis sharp désinstallé)
7. **Nettoyage dépendances** — `sharp` désinstallé, `scripts/optimize-images.js` supprimé, script `optimize` retiré de `package.json` (plus aucun dossier `images/`)
8. **SEO hreflang** — alternates FR/EN/`x-default` ajoutées aux 7 pages internes (seul l'index les avait)
9. **Admin : onglet Blog fonctionnel** — création/édition/suppression d'articles (titre, contenu, résumé, catégorie, date, icône, dégradé, vedette) via Firestore `blog_posts`, affichés sur la page Blog

## 5quinquies. Session du 10 août (soir) — photos SANS carte bancaire (✅ COMMITÉ `f33098f`)

1. **Admin : champ « lien d'image » visible** — la modale produit a désormais un champ « …ou collez le lien direct de la photo (URL) » (remplace l'ancien champ caché `f-image-url`). Aperçu instantané au collage + validation du lien à l'enregistrement. → **Les photos produits fonctionnent SANS Firebase Storage, donc SANS carte bancaire** 🎉
2. **Rappel blocage Storage** — Firebase Storage est réservé au forfait **Blaze** (carte bancaire obligatoire, Google Cloud). Sans carte : impossible d'activer Storage (message « passer votre projet à un forfait supérieur »). Le workaround du lien d'image contourne entièrement ce blocage. Le jour où une carte est disponible (carte bancaire classique avec paiement en ligne international activé — les cartes virtuelles type Eversend sont souvent refusées), l'upload direct fonctionnera — les deux méthodes coexistent.
3. **`storage.rules` créé** (commit `de671bd`) — règles Storage prêtes (upload réservé aux 2 emails admin, lecture publique). ⏳ Utilisable dès que Storage est activé.
4. **Tarification recommandée (pour facturer la cliente)** — e-commerce + admin complet à Lomé : **650 000 – 750 000 FCFA** le site + **25 000 – 50 000 FCFA/mois** de maintenance (fourchettes marché UEMOA : vitrine 100-250 k, vitrine+blog 300-600 k, e-commerce avec admin 350-900 k+). Conditions : 50 % signature / 40 % version finale / 10 % mise en ligne.
5. **Première photo test** — `https://files.catbox.moe/i4ufmi.avif` vérifiée (HTTP 200, AVIF valide, ~10 Ko). ⚠️ Astuce : si un hébergeur gratuit supprime un jour le fichier, il suffit de ré-héberger et recoller le lien.
6. **Premier produit réel ajouté avec photo** — ajouté et **validé par l'utilisateur** sur la boutique en ligne (10 août, soir) ✅
7. **Guide EmailJS v4 rédigé + admin corrigé** — le champ Public Key de la modale Email affichait l'ancien format v3 (`user_…`) ; corrigé pour la Public Key v4 (onglet API Keys) + variables du template complétées (`{{to_email}}`, `{{alert_title}}`, `{{alert_message}}`). Alerte envoyée à `garbanadia09@gmail.com` sur : produit vendu, stock bas, rapport hebdo, test.
8. **Parcours Blaze testé par l'utilisateur (sans carte)** — il a parcouru l'activation Storage (console → « passer à un forfait supérieur » → compte de facturation Google Cloud → étape 2 « validation des informations de paiement » → « Ajouter une carte de crédit ou de débit »). **Confirmé : sans carte bancaire, impossible d'activer Storage.** Le workaround champ « lien d'image » reste la méthode active (aucune carte requise). Le jour où une carte est disponible, l'activation Blaze débloquera l'upload direct (règles `storage.rules` déjà prêtes).

## 5sexies. Session du 21 août 2026 — logos image navbar (en cours)

1. **Logo texte → image** — le texte "Nadia & co" dans les navbar a été remplacé par l'image `les_logos/nadia&co.png` (classe CSS `.logo-img`, hauteur 42px). Fichiers concernés : les 12 pages du site (index, apropos, boutique, blog, contact, mode, produit, traiteur, cgv, mentions_légales, politique_confidentialite, admin).
2. **Onglet Traiteur → image Délices** — le texte "Traiteur" dans les navbar a été remplacé par l'image `les_logos/delices.png` (classe CSS `.delices-img`, hauteur 28px), sans texte à côté. Concerne la navbar desktop, le menu mobile, et les footers navigation.
3. **Admin** — logo remplacé sur l'écran de login (classe `.login-logo-img`) et dans le header admin (classe `.ah-logo-img`), même taille 42px.
4. **CGV, mentions légales, politique de confidentialité** — logo texte remplacé par image (classe `.logo-img`).
5. **Fichier renommé** — `les_logos/délices.png` → `les_logos/delices.png` pour éviter les problèmes d'encodage Unicode avec le serveur de dev.
6. **⚠️ Leçon** — ne pas surréagir aux demandes de "taille plus grande". Un changement de 42→96px sur le logo a rendu la navbar trop haute et cassé la lisibilité du site. Revert complet (`git checkout -- pages/`) puis refaire proprement depuis la version Vercel.
7. **Diff final** — 12 fichiers, 58 insertions, 37 suppressions. Changements uniquement sur les éléments visuels (logo + onglet), aucun contenu supprimé.
8. **Bug fix (21 août)** — l'image delices disparaissait après chargement car `shared.js` (fonction i18n) écrasait le contenu des éléments avec `data-i18n="nav.traiteur"` par le texte "Traiteur". Fix : supprimer `data-i18n="nav.traiteur"` des liens contenant l'image (10 occurrences sur 7 pages).
9. **Commité + pushé** (`ac6a351`) — 15 fichiers, 70 insertions, 38 suppressions. En attente validation utilisateur sur Vercel.
10. **Footer logos oubliés** (21 août) — 4 footers (index, apropos, contact, mode) avaient encore le texte "Nadia & co" au lieu de l'image. Corrigé + commité.
11. **Fix animations mobile** (21 août) — `transition:all .5s` sur les navbars causait des déplacements de éléments au toucher/scroll. Remplacé par `transition:background .5s,padding .5s,box-shadow .5s`. Ajout lien Blog navbar apropos. 4 footers suplémentaires (boutique, blog, traiteur, produit) corrigés. Commité + pushé (`e8988f1`, `f716b36`).
12. **Suppression badges hero** (22 août) — Pills/badges au-dessus des titres hero supprimés sur 5 pages : traiteur (`✦ Service Traiteur`), boutique (`Collection 2026`), blog (`Inspirations & Actualités`), contact (`Nous sommes à votre écoute`), apropos (`Notre histoire` + bouton Découvrir). Commité + pushé (`697f417`).
13. **Favicon depuis le logo** (22 août) — `les_logos/nadia&co.png` utilisé pour générer les favicons via `sharp`. Fichiers dans `favicons/`, balises `<link>` dans les 12 pages. `site.webmanifest` créé. Commité + pushé (`0ba99de`).
14. **Suppression indicateurs scroll** (22 août) — Indicateur "Découvrir" + scroll-line supprimé de la page accueil. Indicateur "Défiler" + scroll-line supprimé de la page mode. Commité + pushé (`0fb4d4c`, `958398a`).
15. **Responsive corrigée** (22 août) — Produit.html : hamburger + mobile-menu CSS ajoutés (manquants). Traiteur.html : CSS hamburger réordonné + breakpoint 700px ajouté. Blog/Boutique/Traiteur/Produit : styles inline newsletter remplacés par CSS responsive. Traiteur : footer CSS ajouté. 4 fichiers, 44 insertions.

## 5septies. Session du 22 août 2026 — Avis Google + Moteur de recherche

1. **Avis Google — admin** (22 août) — Nouvel onglet « Avis » ajouté à l'admin (bouton toolbar + section `main-reviews` + modal `review-modal`). Fonctions : `switchReviews()`, `renderReviews()`, `openReviewModal()`, `saveReview()`, `deleteReview()`. Les avis sont stockés dans Firestore collection `reviews` (fonctions `getReviews()` / `addReview()` existaient déjà dans `firebase-config.js`).
2. **Avis Google — page accueil** (22 août) — Section témoignages hardcoded remplacée par une section « Avis Google » dynamique. Charge les avis depuis Firestore, affiche note moyenne + grille de 6 avis max avec badge Google. Fallback avec 3 avis par défaut si Firestore vide. CSS `.reviews-sec` + `.r-grid` + `.r-card` responsive (3 colonnes → 2 → 1).
3. **Moteur de recherche interne** (22 août) — Icône de recherche ajoutée dans la navbar (via `shared.js`, accessible depuis toutes les pages). Overlay plein écran avec champ de recherche. Recherche en temps réel dans : pages statiques (7), produits Firestore, articles blog Firestore. Raccourci clavier `Ctrl+K` / `Échap` pour ouvrir/fermer. Aucune dépendance externe.
4. **JS validé** — `shared.js`, `index.html`, `admin.html` tous vérifiés (pas d'erreur de syntaxe).
5. **Logo WhatsApp officiel** (25 août) — SVG custom remplacé par le vrai logo WhatsApp (cercle vert + téléphone blanc). Lien wa.me/22893286083.
6. **WhatsApp à gauche** (25 août) — Bouton flottant déplacé de `right:1.8rem` vers `left:1.8rem` dans shared.js.
7. **Pagination fonctionnelle boutique** (25 août) — 8 produits par page, boutons `< 1 2 ... N >`, scroll auto au clic, reset page sur filtre/recherche/tri. Pagination intelligente : max 7 boutons visibles + points de suspension.
8. **Icône recherche corrigée** (25 août) — Position fixée : insérée avant le dernier enfant du `<nav>` (à côté du panier) au lieu de `nav.firstChild` qui la mettait au début sur certaines pages.
9. **Traduction nav.blog** (25 août) — Clé `nav.blog` ajoutée aux traductions shared.js (manquait → affichait "NAV.BLOG" en brut).
10. **Section « Notre Collection » mode** (25 août) — Remplacée par 3 cartes informatives (Chaussures, Pagnes & Bazin, Accessoires) avec liens vers la boutique. Chargement Firestore produit supprimé (inutile).

## 5octies. Session du 25 août (suite) — Nettoyage CSS + placeholder + WhatsApp

1. **Placeholder image produit** (25 août) — Quand l'image d'un produit échoue au chargement, un SVG placeholder (appareil photo doré) s'affiche au lieu d'un fond noir vide. Fichier : `nadia_co_boutique.html` (onerror sur `<img>`).
2. **CSS orphelins nettoyés** (25 août) — Supprimés : `.hero-pill` + `.pill-dot` (index, blog, contact, mode), `.shop-hero-pill` + `@keyframes pulse` (boutique), `.hero-tag` (traiteur), `.scroll-hint` + `.scroll-line` + `.scroll-lbl` + `@keyframes scrollPulse` (apropos, mode, index), HTML commenté hero-pill (index). 7 fichiers, ~28 lignes supprimées.
3. **WhatsApp ne chevauche plus le sidebar** (25 août) — Sur la page boutique (desktop), le bouton WhatsApp flottant est repoussé à `bottom:5rem` pour éviter la superposition avec la sidebar filtres. Fichier : `nadia_co_boutique.html` (media query).

## 5nonies. Session du 25 août (suite 2) — Responsive mobile corrigé

1. **Footer boutique** (25 août) — Tous les styles inline remplacés par des classes CSS (`.fg`, `.fb`, `.f-title`, `.social`, `.f-bottom`). Grid `2fr 1fr 1fr` → `1fr` sur mobile (800px). Footer centré et empilé sur mobile.
2. **Newsletters inline** (25 août) — Blog, traiteur, produit : styles inline `nl-email`/`nl-btn` remplacés par classes CSS (`.nl-input`, `.nl-btn`). Responsive ajouté : bouton et input pleine largeur sur mobile (500px).
3. **Hero mode padding** (25 août) — `@media(max-width:800px)` : `.hero-wrap{padding:0 1.5rem;padding-top:90px}` ajouté pour réduire le padding horizontal sur mobile.
4. **5 fichiers modifiés** — boutique, blog, traiteur, produit, mode. +71/-34 lignes. JS validé sur toutes les pages.

## 6. ⏳ Points en attente / prochaines étapes

| # | Tâche | Détail |
|---|---|---|
| 1 | **Vérifier Vercel** — ✅ **TERMINÉ** | Site **public** depuis le 10 août (protection désactivée) : https://nadia-co.vercel.app · repo GitHub connecté → déploiement auto à chaque push |
| 2 | **Nettoyer scripts/optimize-images.js + sharp** — ✅ **TERMINÉ le 10 août** | `sharp` désinstallé, script supprimé, script `optimize` retiré de `package.json` |
| 3 | **OG image de marque** — ✅ **TERMINÉ le 10 août** | `og-image.jpg` recréée (1200×630, branding bordeaux/or) |
| 4 | **Configurer EmailJS** — ⏳ guide fourni le 10/08 (SDK v4) | Créer le compte emailjs.com → service Gmail → template (To = `{{to_email}}`, objet `{{alert_title}}`, contenu `{{alert_message}}`) → coller les 3 clés dans l'admin (bouton **Email**) → **Tester l'envoi** vers garbanadia09@gmail.com |
| 5 | **Règles Firestore** — ✅ **TERMINÉ le 10 août** | `firestore.rules` publié par l'utilisateur dans la console (écriture admin uniquement) |
| 6 | **Créer l'utilisateur admin (email/mot de passe)** — Google ✅ | Connexion Google fonctionnelle (domaine `nadia-co.vercel.app` autorisé). Pour le formulaire email/mdp : Console Firebase → Authentication → Users → Add user (ex: `garbanadia09@gmail.com`) |
| 7 | **Blog fonctionnel** — ✅ **TERMINÉ le 10 août** | Onglet **Blog** ajouté à l'admin (créer/modifier/supprimer, vedette) → articles Firestore `blog_posts` affichés sur la page Blog |
| 8 | **SEO : hreflang alternates** — ✅ **TERMINÉ le 10 août** | FR/EN/`x-default` ajoutées aux 7 pages internes |
| 9 | **Activer Firebase Storage** — ⏳ en attente (sans carte) | Nécessite forfait Blaze + carte bancaire. En attendant : **workaround champ « lien d'image »** dans l'admin (commit `f33098f`) — photos via URL gratuite, aucune carte requise |
| 10 | **Avis Google** — ✅ **TERMINÉ le 25 août** | Onglet « Avis » dans l'admin (CRUD) + section « Avis Google » dynamique sur l'accueil (Firestore, fallback 3 avis par défaut) |
| 11 | **Moteur de recherche interne** — ✅ **TERMINÉ le 25 août** | Icône 🔍 dans la navbar (Ctrl+K), overlay plein écran, recherche pages/produits/blog en temps réel |
| 12 | **Pagination fonctionnelle boutique** — ✅ **TERMINÉ le 25 août** | 8 produits/page, boutons intelligents (max 7 + ellipsis), scroll auto, reset sur filtre |
| 13 | **Cahier des charges : score 70% → 85%** — ✅ | Les 2 fonctionnalités manquantes (avis Google + recherche) ont été ajoutées le 25 août |

## 7. Commandes utiles

```bash
# Démarrer le serveur de développement (port 3456)
npm start            # ou : node dev-server.js

# Tester en local
# → http://localhost:3456
# → http://localhost:3456/pages/admin.html (admin)

# Git
git status           # état du working tree
git push origin main # pousser
```

## 8. Config requise au redémarrage

- **Firebase** : déjà configuré dans `firebase-config.js` (projet `nadia-co`, clé API publique OK à committer)
- **Clés EmailJS** : vides — à saisir dans l'admin (enregistrées en localStorage navigateur)
- **npm install** : plus aucune dépendance — le site et le serveur de dev n'en ont pas besoin

---

## 9. 🧭 Culture de travail & conventions (notre façon de faire)

> Ce que nous avons établi ensemble au fil des sessions — à respecter pour toute la suite du projet.

### A. Principes fondamentaux

1. **Le mémo est la mémoire vivante du projet** — chaque session/avancée y est reportée (sections numérotées 5, 5bis, 5ter…), mise à jour **au fur et à mesure**, jamais « à la fin ».
2. **Git discipliné** — chaque changement = `commit` + `push` sur `main` **immédiatement** (le redéploiement Vercel est automatique). Messages descriptifs courts type `scope: action` (ex : `securite(admin): acces restreint…`).
3. **Vérification systématique après chaque déploiement** — après un push : attendre le redéploiement, vérifier que le nouveau code est bien en ligne (curl + grep), tester les pages (HTTP 200), contrôler l'absence d'erreurs console.
4. **Valider avant de pousser** — syntaxe JS vérifiée (analyse des blocs inline) + **revue de code** pour tout changement non trivial (bugs, failles de sécurité).
5. **Sécurité par défaut** — liste blanche des emails admin, règles Firestore/Storage, accès restreint, mode démo limité au localhost.

### B. Méthodes de travail

- **Simplicité & minimalisme** : changements les plus petits possibles, réutilisation du code existant, nettoyage des dépendances inutiles (ex : sharp supprimé).
- **Recherche avant de conseiller** : vérifier les faits (tarifs du marché, documentation, tests techniques) avant toute recommandation — jamais de chiffre ou de service cité de mémoire.
- **Pragmatisme sans blocage** : si un service est bloqué (ex : Firebase Storage sans carte bancaire), trouver une solution de contournement qui fonctionne immédiatement (champ « lien d'image ») plutôt que d'attendre.
- **Communication claire** : tableaux récapitulatifs, étapes numérotées, statuts ✅ terminé / ⏳ en attente, résumé final concis.
- **L'utilisateur valide en conditions réelles** : chaque fonctionnalité est testée par ses soins sur le site en ligne avant d'être considérée comme terminée.
- **Accompagnement métier** : le travail ne s'arrête pas au code — tarification client (FCFA), devis, conditions de paiement, guides pas-à-pas.

### C. Répartition des rôles (implicite)

| Acteur | Rôle |
|---|---|
| **Assistant** | Implémente, vérifie, documente, conseille (technique + business) |
| **Utilisateur** | Valide en conditions réelles, décide, gère les consoles Firebase / Vercel / GitHub |

---

*Document de reprise & culture de travail — toute mise à jour importante du projet doit être reportée ici.*

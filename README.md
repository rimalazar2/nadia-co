# Nadia & co

**Saveurs artisanales & Élégance africaine — Lomé, Togo**

Site web vitrine et boutique en ligne pour Nadia & co, référence togolaise en gastronomie artisanale et mode de prestige. Projet full-stack avec Firebase, animations immersives et design luxueux.

---

## Fonctionnalités

### Boutique en ligne
- Catalogue de **12 produits** (amuse-bouches, chaussures, pagnes bazin, accessoires)
- Recherche, filtres par catégorie, tri par prix/nouveauté
- Vue grille/liste avec animations fluides
- Panier persistant (localStorage + sync Firestore)

### Traiteur événementiel
- Menu interactif avec visuels et fiches détaillées
- Sélection par catégorie (apéritifs, canapés, verrines, sucré)
- Formulaire de devis personnalisé
- Occasions : mariages, anniversaires, événements pro, baptêmes, réceptions

### Mode & Accessoires
- Galerie immersive avec animations reveal
- Collections : chaussures, pagnes bazin, foulards bogolan, accessoires
- Affichage des prix au survol, wishlist

### Administration complète

**Connexion & Sécurité**
- Authentification par email/mot de passe
- Connexion Google (popup)
- Interface sécurisée avec déconnexion

**Gestion des produits (CRUD)**
- Ajout, modification, suppression de produits
- Upload d'images vers Firebase Storage avec barre de progression
- Marquer comme vendu / réactiver
- Gestion des stocks (rupture, stock bas)
- Recherche et filtres (Tous / Actifs / Vendus / Rupture)

**Newsletter**
- Consultation des abonnés avec statistiques
- Export CSV
- Suppression d'abonnés

**Alertes & Notifications**
- Panneau de notifications (Firestore)
- Alertes automatiques (stock bas, rupture, vente)
- Notifications en temps réel avec indicateur visuel

**Module EmailJS**
- Configuration complète depuis l'admin (Public Key, Service ID, Template ID)
- Barre de statut en temps réel (configuré / incomplet)
- Indicateur visuel dans le header admin (pastille verte/grise)
- Envoi d'alertes email automatiques (stocks bas, ventes)
- Bouton de test d'envoi avec feedback
- Guide pas à pas intégré

**Tableau de bord des emails**
- Statistiques : total envoyés, succès, échecs, dernières 24h
- Historique détaillé des 50 derniers envois
- Badges de statut (succès/échec/alerte)
- Tags par type d'email
- Effacement de l'historique

**Rapport hebdomadaire automatique**
- Activation/désactivation du rapport automatique
- Choix du jour et de l'heure d'envoi
- Envoi automatique à J+Heure configurée (fenêtre de 3h)
- Envoi manuel avec feedback
- Statistiques détaillées du rapport

**Template email personnalisable**
- Éditeur HTML intégré dans l'admin
- Barre des variables disponibles : `{{report_week}}`, `{{report_total}}`, `{{report_success}}`, `{{report_failed}}`, etc.
- Aperçu en direct avec données de démonstration
- Bouton "Rétablir le template par défaut"
- Template par défaut professionnel avec branding Nadia & co
- Sauvegarde persistante dans localStorage

**Analytics & Diagnostic**
- Tableau de bord Analytics (pages visitées, produits vus, commandes)
- Diagnostic Firebase en un clic (Firestore, Auth, Storage)
- Mode hors-ligne automatique (fallback localStorage)
- Rapport détaillé des statuts de connexion

### Fonctionnalités transverses
- **Bilingue** Français/Anglais avec switch en temps réel
- **SEO** : meta descriptions, Open Graph, Twitter Cards, JSON-LD, sitemap, robots.txt
- **Animations** : Anime.js, Vanta.js (brouillard 3D), Three.js
- **Design luxe** : curseur personnalisé, dégradés, micro-interactions
- **WhatsApp** : bouton flottant à impulsion lumineuse animée
- **Newsletter** : inscription avec compteur d'abonnés
- **Responsive** : adapté mobile, tablette et desktop

---

## Stack technique

| Technologie | Utilisation |
|-------------|-------------|
| **HTML5** | Structure des pages |
| **CSS3** | Design luxe, animations, responsive |
| **JavaScript (vanilla)** | Logique métier front-end |
| **Firebase v10 (compat)** | Backend complet |
| **Firestore** | Base de données NoSQL |
| **Firebase Auth** | Authentification admin |
| **Firebase Storage** | Upload d'images |
| **EmailJS** | Envoi d'emails transactionnels (alertes, rapports) |
| **Anime.js** | Animations avancées |
| **Vanta.js** | Effet fog 3D en hero |
| **Three.js** | Rendu 3D Vanta |
| **Google Fonts** | Cormorant Garamond, Jost, Inter, Syne |
| **Material Icons** | Icônes Google (fonts.googleapis.com/icon) |
| **Node.js** | Serveur de développement local |
| **Sharp** | Optimisation d'images (script `optimize-images.js`) |

---

## Démarrage rapide

### Prérequis
- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- Node.js (pour le serveur de développement)

### Installation

```bash
# 1. Cloner le projet
git clone https://github.com/rimalazar2/nadia-co.git
cd nadia-co

# 2. Lancer le serveur de développement (recommandé)
npm start
# → disponible sur http://localhost:3456

# 3. Alternative : serveur statique simple
npx http-server -p 3000
# ou avec Python
python3 -m http.server 3000
```

Le serveur de développement (port 3456) gère automatiquement le routage des pages et le rechargement.

Pour régénérer les images optimisées (`images-thumb/` et `images-webp/` — ignorées par git) :

```bash
npm run optimize
```

### Configuration Firebase

1. Créez un projet sur [console.firebase.google.com](https://console.firebase.google.com)
2. Activez **Firestore Database** (mode test)
3. Activez **Authentication** (Email/Mot de passe + Google)
4. Activez **Storage** (pour les images)
5. Copiez votre configuration dans `firebase-config.js` :

```javascript
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "VOTRE_PROJECT.firebaseapp.com",
  projectId: "VOTRE_PROJECT_ID",
  storageBucket: "VOTRE_PROJECT.appspot.com",
  messagingSenderId: "VOTRE_SENDER_ID",
  appId: "VOTRE_APP_ID"
};
```

6. Créez un utilisateur admin : **Console Firebase → Authentication → Ajouter un utilisateur**

### Configuration EmailJS (optionnelle)

1. Créez un compte gratuit sur [emailjs.com](https://www.emailjs.com/)
2. Ajoutez un service email (Gmail, Outlook, etc.)
3. Créez un template avec les variables : `{{alert_title}}`, `{{alert_message}}`, `{{to_html}}`
4. Dans l'admin → bouton **Email** → renseignez les 3 clés
5. Activez le rapport hebdomadaire dans l'onglet **Emails**

### Personnalisation du template email du rapport

L'admin permet de personnaliser le code HTML du rapport hebdomadaire, directement depuis l'interface.

#### Comment ça fonctionne

Le rapport hebdomadaire est un template HTML stocké dans le navigateur (localStorage). Les variables `{{...}}` sont automatiquement remplacées par les données réelles du rapport au moment de l'envoi. Le HTML généré est transmis à EmailJS via la variable `{{to_html}}`.

**Configuration EmailJS requise :**
Sur votre template EmailJS (sur [emailjs.com](https://www.emailjs.com/)), utilisez la variable `{{to_html}}` dans le corps HTML de votre template pour afficher le contenu personnalisé du rapport.

Exemple de template EmailJS minimal :
```html
<div>
  {{to_html}}
</div>
```

#### Accéder à l'éditeur

1. Connectez-vous à l'admin
2. Allez dans l'onglet **Emails**
3. Dans la carte **Rapport hebdomadaire**, cliquez sur **Personnaliser le template**

#### Variables disponibles

| Variable | Description | Exemple de valeur |
|----------|-------------|-------------------|
| `{{report_week}}` | Numéro de semaine | `Semaine 42` |
| `{{report_range}}` | Plage de dates | `14 octobre — 20 octobre 2026` |
| `{{report_total}}` | Total d'emails envoyés | `28` |
| `{{report_success}}` | Emails réussis | `25` |
| `{{report_failed}}` | Emails en échec | `3` |
| `{{report_rate}}` | Taux de succès | `89%` |
| `{{report_top_type}}` | Type d'email principal | `out_of_stock` |
| `{{report_top_count}}` | Nombre du type principal | `12` |
| `{{report_details}}` | Liste détaillée des 10 derniers envois | `• [✓] Produit vendu — 19 oct` |
| `{{report_date}}` | Date de génération | `20 octobre 2026 à 09:00` |
| `{{site_name}}` | Nom du site | `Nadia & co` |

#### Fonctionnalités de l'éditeur

- **Éditeur monospace** avec fond sombre pour une lecture confortable
- **Aperçu en direct** avec des données de démonstration (cliquez sur le bouton Aperçu)
- **Rétablir le template par défaut** — restaure instantanément le template d'origine
- **Sauvegarde persistante** — le template est conservé dans localStorage
- **Validation intelligente** — avertit si la variable obligatoire `{{report_total}}` est absente
- **Indicateur de statut** — signale si le template est personnalisé ou par défaut

#### Template par défaut

Le template inclus par défaut produit un email professionnel avec :

```
┌─────────────────────────────────────┐
│          Nadia & co                 │
│    Rapport hebdomadaire — Semaine 42 │
├─────────────────────────────────────┤
│                                     │
│   Bonjour Nadia,                    │
│   Résumé de votre activité email    │
│   pour la semaine du ...            │
│                                     │
│   ┌──────┬──────┬──────┬──────┐    │
│   │  28  │  25  │   3  │ 89%  │    │
│   │Emails│Succès│Échecs│Taux  │    │
│   └──────┴──────┴──────┴──────┘    │
│                                     │
│   out_of_stock — Type principal     │
│                                     │
│   DÉTAIL DES 10 DERNIERS ENVOIS     │
│   • [✓] Produit vendu — 19 oct     │
│   • [✓] Stock bas — 19 oct         │
│   • [✗] Alerte stock — 18 oct      │
│                                     │
│   Généré le 20 octobre 2026         │
│          Nadia & co                 │
├─────────────────────────────────────┤
│  © 2026 Nadia & co                  │
│  Accéder au tableau de bord  →      │
└─────────────────────────────────────┘
```

#### Astuces de personnalisation

- **Ajoutez votre logo** : remplacez les textes par une balise `<img>` avec l'URL de votre logo
- **Modifiez les couleurs** : changez les dégradés `#6B0F1A` et les couleurs `#C9943A`
- **Ajoutez des boutons CTA** : insérez des liens stylisés vers votre boutique
- **Structure responsive** : le template utilise `max-width:600px` pour un affichage optimal sur mobile
- **Testez avant d'envoyer** : utilisez le bouton **Aperçu** pour valider votre design

---

## Structure du projet

```
nadia-co/
├── dev-server.js           # Serveur de développement local (port 3456)
├── firebase-config.js      # Configuration Firebase + logique backend complète
├── robots.txt              # Règles SEO robots
├── sitemap.xml             # Plan du site SEO
├── README.md               # Documentation
├── package.json            # Dépendances Node
├── vercel.json             # Configuration déploiement Vercel
├── Cahier_des_Charges...   # Cahier des charges
├── scripts/
│   └── optimize-images.js  # Optimisation d'images
└── pages/
    ├── index.html               # Accueil
    ├── nadia_co_boutique.html   # Boutique
    ├── nadia_co_mode.html       # Mode
    ├── nadia_co_traiteur.html   # Traiteur
    ├── nadia_co_produit.html    # Détail produit
    ├── nadia_co_apropos.html    # À propos
    ├── nadia_co_blog.html       # Blog / Actualités
    ├── nadia_co_contact.html    # Contact
    ├── admin.html               # Administration
    ├── mentions_legales.html    # Mentions légales
    ├── politique_confidentialite.html # Politique de confidentialité
    ├── cgv.html                 # Conditions générales de vente
    └── shared.js                # Scripts partagés
```

---

## Pages

| Page | Description | Lien |
|------|-------------|------|
| **Accueil** | Hero immersif, marquee, collections | `index.html` |
| **Boutique** | Catalogue complet avec filtres et recherche | `nadia_co_boutique.html` |
| **Traiteur** | Menus, occasions, processus, devis | `nadia_co_traiteur.html` |
| **Mode** | Chaussures, pagnes, accessoires | `nadia_co_mode.html` |
| **Produit** | Fiche détaillée d'un produit | `nadia_co_produit.html?id=N` |
| **À propos** | Histoire et valeurs de Nadia & co | `nadia_co_apropos.html` |
| **Blog** | Actualités, tendances mode africaine, recettes, vie de l'entreprise | `nadia_co_blog.html` |
| **Contact** | Coordonnées et formulaire | `nadia_co_contact.html` |
| **Admin** | Administration complète (produits, newsletter, analytics, emails) | `admin.html` |
| **Mentions légales** | Informations légales et éditeur du site | `mentions_legales.html` |
| **Confidentialité** | Politique de protection des données personnelles | `politique_confidentialite.html` |
| **CGV** | Conditions générales de vente | `cgv.html` |

---

## API Firestore

Le projet utilise Firestore avec les collections suivantes :

| Collection | Documents | Description |
|------------|-----------|-------------|
| `products` | `{id, name, desc, price, stock, cat, ...}` | Produits de la boutique |
| `subscribers` | `{email, date, subscribedAt}` | Abonnés newsletter |
| `orders` | `{items, total, status, createdAt}` | Commandes clients |
| `user_carts` | `{items, updatedAt}` | Paniers utilisateurs |
| `alerts` | `{type, title, message, read, createdAt}` | Alertes & notifications |
| `analytics_pages` | `{page, date, sessionId}` | Vues de pages |
| `analytics_products` | `{productId, productName, timestamp}` | Vues de produits |
| `analytics_pages_daily` | `{page, date, count}` | Stats pages agrégées |
| `analytics_products_daily` | `{productId, productName, count}` | Stats produits agrégées |
| `analytics_actions` | `{action, details, timestamp}` | Actions utilisateurs |
| `blog_posts` | `{title, content, createdAt}` | Articles du blog |
| `reviews` | `{rating, comment, createdAt}` | Avis clients |
| `users` | `{email, ...}` | Comptes utilisateurs |

### Diagnostics & Fallback

Le projet inclut un système de diagnostic Firebase automatique :
- Firebase inaccessible → mode hors-ligne (localStorage)
- Firebase partiel → fonctionnalités limitées
- Firebase OK → fonctionnement normal

---

## Déploiement

### Sur Vercel (recommandé)

Le projet est pré-configuré avec `vercel.json` :

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel --prod
```

Le site est automatiquement déployé sur `https://nadia-co.vercel.app`.

### Sur Netlify

1. Connectez votre dépôt GitHub à Netlify
2. Répertoire de publication : `.` (racine du projet)
3. Commandes de build : aucune (sites statiques)

---

## Auteurs

- **Nadia Garba** — Fondatrice & Chef d'entreprise
- Contact : [garbanadia09@gmail.com](mailto:garbanadia09@gmail.com)
- WhatsApp : [+228 93 28 60 83](https://wa.me/22893286083)

---

## Licence

© 2026 Nadia & co — Tous droits réservés.

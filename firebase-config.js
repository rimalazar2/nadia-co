/* ═══════════════════════════════════════════════════════════════════
   firebase-config.js — Nadia & co
   Firebase v10 compat SDK · Firestore · Auth · Stockage
   ═══════════════════════════════════════════════════════════════════ */

// ─── CONFIGURATION FIREBASE ───
const firebaseConfig = {
  apiKey: "AIzaSyCOfY8I-HIlXouPya0C3fM_h4CQAfrfkJw",
  authDomain: "nadia-co.firebaseapp.com",
  projectId: "nadia-co",
  storageBucket: "nadia-co.firebasestorage.app",
  messagingSenderId: "18436780030",
  appId: "1:18436780030:web:641d9dbee77583fbc15aaf"
};

// ─── INITIALISATION ───
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// ─── PRODUITS PAR DÉFAUT (fallback + seed) ───
const DEFAULT_PRODUCTS = [
  // TRAITEUR / AMUSE-BOUCHES
  { id: 1,  cat: 'food',   name: 'Plateau Aperitif Prestige',          desc: 'Assortiment raffiné de bouchées chaudes et froides pour cocktails et réceptions haut de gamme',  price: 15000, tag: 'hot',  bg: 'linear-gradient(135deg,#3D0008,#6B1A0F)', cl: 'Amuse-bouches', stock: 8,  status: 'active' },
  { id: 2,  cat: 'food',   name: 'Mini Bouchees Cocktail',             desc: 'Petits feuilletés faits maison aux garnitures variées, présentation premium',               price: 8000,  tag: 'new', bg: 'linear-gradient(135deg,#4D1008,#7B2A1F)', cl: 'Amuse-bouches', stock: 15, status: 'active' },
  { id: 3,  cat: 'food',   name: 'Canapes Prestige',                   desc: 'Canapés aux saveurs variées : saumon, avocat, viandes et fromages affinés',                 price: 12000, tag: '',    bg: 'linear-gradient(135deg,#3D1500,#6B3A0F)', cl: 'Amuse-bouches', stock: 10, status: 'active' },
  { id: 4,  cat: 'food',   name: 'Verrines Gourmandes',                desc: 'Verrines sucrées-salées élégantes, présentées avec raffinement',                           price: 10000, tag: 'promo',bg: 'linear-gradient(135deg,#0A1A3D,#0F3A6B)', cl: 'Amuse-bouches', stock: 0,  status: 'active', old: 13000 },

  // MODE / CHAUSSURES
  { id: 5,  cat: 'mode',   name: 'Escarpins Elegance',                 desc: 'Talons raffinés pour femme active, cuir premium aux finitions impeccables',                price: 35000, tag: 'new', bg: 'linear-gradient(135deg,#1A0A0D,#3D2008)', cl: 'Chaussures', stock: 3,  status: 'active' },
  { id: 6,  cat: 'mode',   name: 'Sandales Artisanales',               desc: 'Sandales faites main alliant confort et style africain, cuir souple',                     price: 22000, tag: '',    bg: 'linear-gradient(135deg,#2A0A1D,#5D2038)', cl: 'Chaussures', stock: 6,  status: 'active' },
  { id: 7,  cat: 'mode',   name: 'Mocassins Prestige',                 desc: 'Mocassins en cuir véritable homme/femme, finition artisanale soignée',                     price: 28000, tag: 'hot', bg: 'linear-gradient(135deg,#1A0A0D,#2D1A08)', cl: 'Chaussures', stock: 4,  status: 'active' },

  // PAGNES & BAZIN
  { id: 8,  cat: 'bazin',  name: 'Bazin Riche',                       desc: 'Bazin de qualité supérieure, couleurs éclatantes et durables, collection 2026',             price: 18000, tag: 'new', bg: 'linear-gradient(135deg,#0A0D1A,#0F2040)', cl: 'Pagnes & Bazin', stock: 12, status: 'active' },
  { id: 9,  cat: 'bazin',  name: 'Foulard Bogolan Premium',            desc: 'Foulard bogolan authentique, motifs traditionnels maliens, pièce unique',                  price: 9500,  tag: '',    bg: 'linear-gradient(135deg,#1A0A0A,#3D0F0F)', cl: 'Pagnes & Bazin', stock: 0,  status: 'active' },
  { id: 10, cat: 'bazin',  name: 'Set Wax 6 Yards',                    desc: 'Tissu Wax imprimé 6 yards, motifs exclusifs collection 2026, couleurs solaires',           price: 25000, tag: 'hot', bg: 'linear-gradient(135deg,#1A1A0A,#3D3D0F)', cl: 'Pagnes & Bazin', stock: 7,  status: 'active' },

  // ACCESSOIRES
  { id: 11, cat: 'access', name: 'Collier Perles Royales',              desc: 'Collier de perles artisanales africaines, pièce unique aux reflets dorés',                 price: 14000, tag: 'new', bg: 'linear-gradient(135deg,#1A0A1A,#3D0F3D)', cl: 'Accessoires',  stock: 5,  status: 'active' },
  { id: 12, cat: 'access', name: 'Sac a Main Cuir',                    desc: 'Sac élégant en cuir véritable, design africain moderne, finition prestige',                price: 32000, tag: '',    bg: 'linear-gradient(135deg,#1A150A,#3D2D0A)', cl: 'Accessoires',  stock: 2,  status: 'active' },
];

// ─── FONCTIONS PRODUITS ───

/**
 * Seed les produits par défaut dans Firestore si la collection est vide
 */
async function seedProducts() {
  try {
    const snapshot = await db.collection('products').limit(1).get();
    if (snapshot.empty) {
      const batch = db.batch();
      DEFAULT_PRODUCTS.forEach(p => {
        const ref = db.collection('products').doc(String(p.id));
        batch.set(ref, {
          ...p,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      await batch.commit();
      console.log('Produits par défaut seedes dans Firestore (' + DEFAULT_PRODUCTS.length + ' produits)');
    }
  } catch (e) {
    console.warn('Erreur seedProducts :', e.message);
  }
}

/**
 * Récupère tous les produits depuis Firestore
 */
async function getProducts() {
  try {
    const snapshot = await db.collection('products')
      .orderBy('id', 'asc')
      .get();
    const products = [];
    snapshot.forEach(doc => {
      // _firestoreId = ID du document Firestore (nécessaire pour les mises à jour)
      products.push({ _firestoreId: doc.id, ...doc.data() });
    });
    return products;
  } catch (e) {
    console.warn('Erreur getProducts :', e.message);
    return [];
  }
}

// ─── FONCTIONS NEWSLETTER ───

/**
 * Ajoute un abonné à la newsletter
 */
async function addSubscriber(email) {
  try {
    const existing = await db.collection('subscribers')
      .where('email', '==', email.toLowerCase())
      .limit(1)
      .get();
    
    if (!existing.empty) {
      return { success: false, message: 'already_subscribed' };
    }
    
    await db.collection('subscribers').add({
      email: email.toLowerCase(),
      date: new Date().toISOString().split('T')[0],
      subscribedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    return { success: true };
  } catch (e) {
    console.warn('Erreur addSubscriber :', e.message);
    throw e;
  }
}

/**
 * Récupère tous les abonnés newsletter
 */
async function getSubscribers() {
  try {
    const snapshot = await db.collection('subscribers')
      .orderBy('subscribedAt', 'desc')
      .get();
    const subs = [];
    snapshot.forEach(doc => {
      subs.push({ id: doc.id, ...doc.data() });
    });
    return subs;
  } catch (e) {
    console.warn('Erreur getSubscribers :', e.message);
    return [];
  }
}

// ─── FONCTIONS ADMIN (produits) ───

/**
 * Ajoute ou met a jour un produit dans Firestore
 */
async function saveProduct(product) {
  try {
    const id = product.id || Date.now();
    // Ne pas sauvegarder _firestoreId dans Firestore (c'est un champ interne seulement)
    const { _firestoreId, ...cleanProduct } = product;
    await db.collection('products').doc(String(id)).set({
      ...cleanProduct,
      id: id,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    return { success: true, id };
  } catch (e) {
    console.warn('Erreur saveProduct :', e.message);
    throw e;
  }
}

/**
 * Supprime un produit de Firestore
 */
async function deleteProduct(id) {
  try {
    await db.collection('products').doc(String(id)).delete();
    return { success: true };
  } catch (e) {
    console.warn('Erreur deleteProduct :', e.message);
    throw e;
  }
}

// ─── FONCTIONS ADMIN (newsletter) ───

/**
 * Supprime un abonné newsletter
 */
async function deleteSubscriber(docId) {
  try {
    await db.collection('subscribers').doc(docId).delete();
    return { success: true };
  } catch (e) {
    console.warn('Erreur deleteSubscriber :', e.message);
    throw e;
  }
}

// ─── AUTH (simple email/password pour l'admin) ───

/**
 * Connecte l'utilisateur admin avec email/mot de passe
 */
async function signInAdmin(email, password) {
  try {
    const result = await auth.signInWithEmailAndPassword(email, password);
    return { success: true, user: result.user };
  } catch (e) {
    console.warn('Erreur signInAdmin :', e.code, e.message);
    return { success: false, error: e.message, code: e.code };
  }
}

/**
 * Déconnecte l'utilisateur
 */
async function signOutAdmin() {
  try {
    await auth.signOut();
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

/**
 * Connecte l'utilisateur avec Google (popup)
 */
async function signInWithGoogle() {
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const result = await auth.signInWithPopup(provider);
    return { success: true, user: result.user };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

// ─── EMAILS ADMINISTRATEURS AUTORISÉS ───

const ADMIN_EMAILS = ['rimalazar224@gmail.com', 'garbanadia09@gmail.com'];

/**
 * Vérifie si un email est autorisé à accéder à l'administration
 */
function isAdminEmail(email) {
  if (!email) return false;
  return ADMIN_EMAILS.indexOf(String(email).trim().toLowerCase()) !== -1;
}

// ─── FONCTIONS PANIER (Firestore) ───

/**
 * Sauvegarde le panier d'un utilisateur connecté
 */
async function saveCart(userId, cartItems) {
  try {
    await db.collection('user_carts').doc(userId).set({
      items: cartItems,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (e) {
    console.warn('Erreur saveCart :', e.message);
    throw e;
  }
}

/**
 * Récupère le panier d'un utilisateur connecté
 */
async function loadCart(userId) {
  try {
    const doc = await db.collection('user_carts').doc(userId).get();
    if (doc.exists) {
      return doc.data().items || [];
    }
    return [];
  } catch (e) {
    console.warn('Erreur loadCart :', e.message);
    return [];
  }
}

// ─── COMMANDES ───

/**
 * Enregistre une commande dans Firestore
 */
async function saveOrder(orderData) {
  try {
    const ref = await db.collection('orders').add({
      ...orderData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      status: 'pending'
    });
    return { success: true, id: ref.id };
  } catch (e) {
    console.warn('Erreur saveOrder :', e.message);
    throw e;
  }
}

/**
 * Récupère toutes les commandes
 */
async function getOrders() {
  try {
    const snapshot = await db.collection('orders')
      .orderBy('createdAt', 'desc')
      .get();
    const orders = [];
    snapshot.forEach(doc => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return orders;
  } catch (e) {
    console.warn('Erreur getOrders :', e.message);
    return [];
  }
}

/**
 * Met à jour le statut d'une commande
 */
async function updateOrderStatus(orderId, status) {
  try {
    await db.collection('orders').doc(orderId).update({
      status,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (e) {
    console.warn('Erreur updateOrderStatus :', e.message);
    throw e;
  }
}

// ─── ALERTES & NOTIFICATIONS ───

/**
 * Crée une alerte (stock bas, nouvelle commande, etc.)
 */
async function createAlert(type, title, message, data) {
  try {
    const alert = {
      type,
      title,
      message,
      data: data || {},
      read: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      date: new Date().toISOString()
    };
    await db.collection('alerts').add(alert);
    return { success: true };
  } catch (e) {
    console.warn('Erreur createAlert :', e.message);
    return { success: false };
  }
}

/**
 * Récupère les alertes récentes
 */
async function getAlerts(limit = 20) {
  try {
    const snapshot = await db.collection('alerts')
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    const alerts = [];
    snapshot.forEach(doc => alerts.push({ id: doc.id, ...doc.data() }));
    return alerts;
  } catch (e) {
    console.warn('Erreur getAlerts :', e.message);
    return [];
  }
}

/**
 * Marque une alerte comme lue
 */
async function markAlertRead(alertId) {
  try {
    await db.collection('alerts').doc(alertId).update({
      read: true,
      readAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (e) {
    console.warn('Erreur markAlertRead :', e.message);
    return { success: false };
  }
}

/**
 * Supprime une alerte
 */
async function deleteAlert(alertId) {
  try {
    await db.collection('alerts').doc(alertId).delete();
    return { success: true };
  } catch (e) {
    console.warn('Erreur deleteAlert :', e.message);
    return { success: false };
  }
}

/**
 * Envoie un email via EmailJS (si configuré)
 */
const EMAILJS_CONFIG = {
  publicKey: '',
  serviceId: '',
  templateId: ''
};

async function sendEmailAlert(alert) {
  let result;
  if (!EMAILJS_CONFIG.publicKey || !window.emailjs) {
    console.log('EmailJS non configuré - alerte sauvegardée dans Firestore');
    result = { success: false, reason: 'not_configured' };
  } else {
    try {
      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          to_email: 'garbanadia09@gmail.com',
          from_name: 'Nadia & co - Alertes',
          alert_type: alert.type,
          alert_title: alert.title,
          alert_message: alert.message,
          alert_date: new Date().toLocaleString('fr-FR')
        },
        EMAILJS_CONFIG.publicKey
      );
      result = { success: true };
    } catch (e) {
      console.warn('Erreur sendEmailAlert :', e.message);
      result = { success: false, error: e.message };
    }
  }
  // Enregistrer dans l'historique
  logEmailHistory({
    type: alert.type || 'unknown',
    title: alert.title || 'Sans titre',
    message: alert.message || '',
    success: result.success,
    reason: result.reason || null
  });
  return result;
}

/**
 * Enregistre un envoi d'email dans l'historique localStorage
 */
const EMAIL_HISTORY_KEY = 'nadia_email_history';

function logEmailHistory(entry) {
  try {
    const history = JSON.parse(localStorage.getItem(EMAIL_HISTORY_KEY) || '[]');
    history.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      ...entry,
      timestamp: Date.now(),
      date: new Date().toISOString()
    });
    // Garder max 200 entrées
    if (history.length > 200) history.length = 200;
    localStorage.setItem(EMAIL_HISTORY_KEY, JSON.stringify(history));
  } catch (e) {
    console.warn('Erreur logEmailHistory :', e.message);
  }
}

/**
 * Récupère l'historique des emails envoyés
 */
function getEmailHistory(limit = 50) {
  try {
    const history = JSON.parse(localStorage.getItem(EMAIL_HISTORY_KEY) || '[]');
    return history.slice(0, limit);
  } catch (e) {
    return [];
  }
}

/**
 * Efface l'historique des emails
 */
function clearEmailHistory() {
  try {
    localStorage.removeItem(EMAIL_HISTORY_KEY);
    return { success: true };
  } catch (e) {
    return { success: false };
  }
}

// ─── TEMPLATE EMAIL PERSONNALISÉ ───

const CUSTOM_TEMPLATE_KEY = 'nadia_email_template';

/**
 * Template HTML par défaut pour le rapport hebdomadaire
 */
function getDefaultTemplate() {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>
body{margin:0;padding:0;background:#f5f0fa;font-family:'Segoe UI',Arial,sans-serif}
.wrap{max-width:600px;margin:0 auto;padding:20px}
.header{background:linear-gradient(135deg,#6B0F1A,#8B1A28);border-radius:16px 16px 0 0;padding:32px 24px;text-align:center}
.header h1{color:#C9943A;font-size:22px;margin:0 0 4px;font-weight:700}
.header p{color:rgba(255,255,255,.7);font-size:13px;margin:0}
.body{background:#fff;padding:32px 24px;border:1px solid #e8e0f0;border-top:none}
.stats{display:flex;gap:12px;margin-bottom:24px}
.stat{flex:1;background:#faf8fc;border-radius:12px;padding:16px;text-align:center;border:1px solid #f0e8f8}
.stat-n{font-size:28px;font-weight:800;color:#1a0030}
.stat-l{font-size:11px;color:#7a6090;text-transform:uppercase;letter-spacing:1px;margin-top:4px}
.details{background:#faf8fc;border-radius:12px;padding:16px;border:1px solid #f0e8f8;font-size:13px;line-height:1.6;color:#333;white-space:pre-wrap}
.footer{background:#0d0508;border-radius:0 0 16px 16px;padding:20px 24px;text-align:center}
.footer p{color:rgba(255,255,255,.3);font-size:11px;margin:0}
.footer a{color:#C9943A;text-decoration:none;font-weight:600}
.tag{display:inline-block;background:rgba(201,148,58,.12);color:#8B6914;padding:2px 10px;border-radius:100px;font-size:11px;font-weight:600}
</style></head>
<body>
<div class="wrap">
  <div class="header">
    <h1>Nadia &amp; co</h1>
    <p>Rapport hebdomadaire — {{report_week}}</p>
  </div>
  <div class="body">
    <p style="color:#1a0030;font-size:14px;margin-bottom:20px">Bonjour Nadia,<br>Voici le résumé de votre activité email pour la semaine du <strong>{{report_range}}</strong>.</p>
    
    <div class="stats">
      <div class="stat">
        <div class="stat-n" style="color:#6B0F1A">{{report_total}}</div>
        <div class="stat-l">Emails</div>
      </div>
      <div class="stat">
        <div class="stat-n" style="color:#0A7A32">{{report_success}}</div>
        <div class="stat-l">Succès</div>
      </div>
      <div class="stat">
        <div class="stat-n" style="color:#D32F2F">{{report_failed}}</div>
        <div class="stat-l">Échecs</div>
      </div>
      <div class="stat">
        <div class="stat-n" style="color:#C9943A">{{report_rate}}</div>
        <div class="stat-l">Taux succès</div>
      </div>
    </div>

    <div style="margin-bottom:16px">
      <span class="tag">{{report_top_type}}</span>
      <span style="font-size:12px;color:#7a6090;margin-left:8px">Type d'email principal</span>
    </div>
    
    <div class="details">
      <strong style="display:block;margin-bottom:8px;font-size:12px;color:#6B0F1A;text-transform:uppercase;letter-spacing:1px">Détail des 10 derniers envois</strong>
      {{report_details}}
    </div>
    
    <p style="color:#7a6090;font-size:12px;margin-top:20px;text-align:center">Généré le {{report_date}} · Nadia &amp; co</p>
  </div>
  <div class="footer">
    <p>© 2026 Nadia &amp; co — <a href="https://nadia-co.vercel.app/">Accéder au tableau de bord</a></p>
  </div>
</div>
</body>
</html>`;
}

/**
 * Récupère le template personnalisé sauvegardé, ou le défaut
 */
function getCustomTemplate() {
  try {
    const saved = localStorage.getItem(CUSTOM_TEMPLATE_KEY);
    if (saved) return saved;
  } catch(e) {}
  return getDefaultTemplate();
}

/**
 * Sauvegarde un template personnalisé
 */
function saveCustomTemplate(html) {
  try {
    localStorage.setItem(CUSTOM_TEMPLATE_KEY, html);
    return { success: true };
  } catch(e) {
    return { success: false, error: e.message };
  }
}

/**
 * Rétablit le template par défaut
 */
function resetCustomTemplate() {
  try {
    localStorage.removeItem(CUSTOM_TEMPLATE_KEY);
    return { success: true };
  } catch(e) {
    return { success: false, error: e.message };
  }
}

/**
 * Applique les variables de rapport au template HTML
 */
function applyTemplateVars(template, report) {
  const vars = {
    '{{report_week}}': 'Semaine ' + report.weekNumber,
    '{{report_range}}': report.weekRange,
    '{{report_total}}': String(report.total),
    '{{report_success}}': String(report.success),
    '{{report_failed}}': String(report.failed),
    '{{report_rate}}': report.successRate + '%',
    '{{report_top_type}}': report.topTypeName,
    '{{report_top_count}}': String(report.topTypeCount),
    '{{report_details}}': report.details.replace(/\n/g, '<br>'),
    '{{report_date}}': new Date().toLocaleString('fr-FR', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }),
    '{{site_name}}': 'Nadia &amp; co'
  };
  let result = template;
  for (const [key, val] of Object.entries(vars)) {
    result = result.split(key).join(val);
  }
  return result;
}

// ─── RAPPORT HEBDOMADAIRE ───

const WEEKLY_REPORT_KEY = 'nadia_weekly_report';

function getWeeklyReportConfig() {
  try {
    const saved = localStorage.getItem(WEEKLY_REPORT_KEY);
    if (saved) return JSON.parse(saved);
  } catch(e) {}
  return { enabled: false, day: 1, hour: 9, lastSentWeek: null, lastSentDate: null };
}

function saveWeeklyReportConfig(config) {
  try {
    localStorage.setItem(WEEKLY_REPORT_KEY, JSON.stringify(config));
    return { success: true };
  } catch(e) {
    return { success: false };
  }
}

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function generateWeeklyReport() {
  const history = getEmailHistory(200);
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  weekStart.setHours(0,0,0,0);
  
  const weekEmails = history.filter(e => {
    const d = new Date(e.timestamp || e.date);
    return d >= weekStart;
  });
  
  const total = weekEmails.length;
  const success = weekEmails.filter(e => e.success).length;
  const failed = total - success;
  
  const types = {};
  weekEmails.forEach(e => { types[e.type] = (types[e.type] || 0) + 1; });
  const typeEntries = Object.entries(types).sort((a,b) => b[1]-a[1]);
  const topType = typeEntries[0];
  
  const weekNumber = getWeekNumber(now);
  const weekRange = weekStart.toLocaleDateString('fr-FR', { day:'numeric', month:'long' }) + ' — ' + now.toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' });
  
  const details = weekEmails.slice(0, 10).map(e => {
    const time = e.timestamp ? new Date(e.timestamp).toLocaleString('fr-FR', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }) : '—';
    return `• [${e.success ? '✓' : '✗'}] ${e.title || 'Sans titre'} — ${time}`;
  }).join('\n');
  
  return { total, success, failed, successRate: total ? Math.round(success/total*100) : 0, types: Object.fromEntries(typeEntries), topTypeName: topType ? topType[0] : 'Aucun', topTypeCount: topType ? topType[1] : 0, weekRange, weekNumber, details, generatedAt: now.toISOString() };
}

async function sendWeeklyReport() {
  const config = getWeeklyReportConfig();
  if (!EMAILJS_CONFIG.publicKey || !window.emailjs) {
    return { success: false, reason: 'EmailJS non configuré' };
  }
  const report = generateWeeklyReport();
  if (report.total === 0) {
    return { success: false, reason: 'Aucun email cette semaine' };
  }
  const weekLabel = 'Semaine ' + report.weekNumber;
  
  // Générer le HTML du rapport depuis le template personnalisé ou défaut
  const template = getCustomTemplate();
  const htmlContent = applyTemplateVars(template, report);
  
  try {
    await window.emailjs.send(
      EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId,
      {
        to_email: 'garbanadia09@gmail.com',
        from_name: 'Nadia & co - Rapport',
        alert_type: 'weekly_report',
        alert_title: 'Rapport hebdomadaire — ' + weekLabel,
        alert_message:
          'Résumé de la semaine du ' + report.weekRange + '\n\n' +
          'Total: ' + report.total + '\n' +
          'Succès: ' + report.success + ' (' + report.successRate + '%)\n' +
          'Échecs: ' + report.failed + '\n\n' +
          'Type principal: ' + report.topTypeName + ' (' + report.topTypeCount + ' envois)\n\n' +
          'Détails des 10 derniers:\n' + report.details,
        alert_date: new Date().toLocaleString('fr-FR'),
        report_week: weekLabel,
        report_total: String(report.total),
        report_success: String(report.success),
        report_failed: String(report.failed),
        report_rate: String(report.successRate) + '%',
        report_top_type: report.topTypeName,
        report_details: report.details,
        to_html: htmlContent
      },
      EMAILJS_CONFIG.publicKey
    );
    config.lastSentWeek = report.weekNumber;
    config.lastSentDate = new Date().toISOString();
    saveWeeklyReportConfig(config);
    logEmailHistory({ type:'weekly_report', title:'Rapport hebdomadaire — ' + weekLabel, message: report.total + ' emails · ' + report.successRate + '% succès', success: true });
    return { success: true, report };
  } catch (e) {
    console.warn('Erreur sendWeeklyReport :', e.message);
    return { success: false, error: e.message };
  }
}

function checkWeeklyReport() {
  const config = getWeeklyReportConfig();
  if (!config.enabled) return { shouldSend: false, reason: 'disabled' };
  const now = new Date();
  const currentDay = now.getDay();
  const currentHour = now.getHours();
  const currentWeek = getWeekNumber(now);
  if (currentDay !== config.day) return { shouldSend: false, reason: 'wrong_day' };
  if (currentHour < config.hour || currentHour >= config.hour + 3) return { shouldSend: false, reason: 'wrong_hour' };
  if (config.lastSentWeek === currentWeek) return { shouldSend: false, reason: 'already_sent' };
  return { shouldSend: true, config };
}


/**
 * Sauvegarde la config EmailJS
 */
function configureEmailJS(config) {
  EMAILJS_CONFIG.publicKey = config.publicKey || '';
  EMAILJS_CONFIG.serviceId = config.serviceId || '';
  EMAILJS_CONFIG.templateId = config.templateId || '';
  localStorage.setItem('nadia_emailjs_config', JSON.stringify(EMAILJS_CONFIG));
  if (EMAILJS_CONFIG.publicKey && !window.emailjs) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.onload = () => window.emailjs.init(EMAILJS_CONFIG.publicKey);
    document.head.appendChild(script);
  }
}

(function initEmailJS() {
  try {
    const saved = localStorage.getItem('nadia_emailjs_config');
    if (saved) {
      const config = JSON.parse(saved);
      Object.assign(EMAILJS_CONFIG, config);
    }
  } catch(e) {}
})();

// ─── ANALYTICS ───

/**
 * Enregistre une visite de page
 */
async function trackPageView(pageName) {
  const today = new Date().toISOString().split('T')[0];
  try {
    await db.collection('analytics_pages').add({
      page: pageName,
      date: today,
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      sessionId: Math.random().toString(36).slice(2, 8)
    });
    await db.collection('analytics_pages_daily').doc(today + '_' + pageName).set({
      page: pageName,
      date: today,
      count: firebase.firestore.FieldValue.increment(1)
    }, { merge: true });
  } catch (e) {}
}

/**
 * Enregistre une vue de produit
 */
async function trackProductView(productId, productName) {
  try {
    await db.collection('analytics_products').add({
      productId,
      productName,
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
    await db.collection('analytics_products_daily').doc(String(productId)).set({
      productId,
      productName,
      count: firebase.firestore.FieldValue.increment(1)
    }, { merge: true });
  } catch (e) {}
}

/**
 * Récupère les analytics pour le tableau de bord
 */
async function getAnalytics() {
  const result = { pages: [], products: [], orders: [], subscribers: 0, totalViews: 0 };
  try {
    const pageSnap = await db.collection('analytics_pages_daily')
      .orderBy('date', 'desc')
      .limit(30)
      .get();
    const pageMap = {};
    pageSnap.forEach(doc => {
      const d = doc.data();
      pageMap[d.page] = (pageMap[d.page] || 0) + d.count;
      result.totalViews += d.count;
    });
    result.pages = Object.entries(pageMap)
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count);
  } catch (e) {}

  try {
    const prodSnap = await db.collection('analytics_products_daily')
      .orderBy('count', 'desc')
      .limit(10)
      .get();
    result.products = [];
    prodSnap.forEach(doc => result.products.push(doc.data()));
  } catch (e) {}

  try {
    const orderSnap = await db.collection('orders').get();
    result.orders = [];
    orderSnap.forEach(doc => result.orders.push({ id: doc.id, ...doc.data() }));
  } catch (e) {}

  try {
    const subSnap = await db.collection('subscribers').get();
    result.subscribers = subSnap.size;
  } catch (e) {}

  return result;
}

/**
 * Enregistre une action utilisateur (ajout panier, achat, etc.)
 */
async function trackAction(action, details) {
  try {
    await db.collection('analytics_actions').add({
      action,
      details,
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      date: new Date().toISOString().split('T')[0]
    });
  } catch (e) {}
}

// ─── BLOG / ACTUALITÉS ───

/**
 * Récupère tous les articles du blog
 */
async function getBlogPosts() {
  try {
    const snapshot = await db.collection('blog_posts')
      .orderBy('createdAt', 'desc')
      .get();
    const posts = [];
    snapshot.forEach(doc => {
      posts.push({ id: doc.id, ...doc.data() });
    });
    return posts;
  } catch (e) {
    console.warn('Erreur getBlogPosts :', e.message);
    return [];
  }
}

/**
 * Ajoute un article de blog
 */
async function addBlogPost(postData) {
  try {
    const ref = await db.collection('blog_posts').add({
      ...postData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true, id: ref.id };
  } catch (e) {
    console.warn('Erreur addBlogPost :', e.message);
    throw e;
  }
}

/**
 * Met à jour un article de blog
 */
async function updateBlogPost(postId, data) {
  try {
    await db.collection('blog_posts').doc(postId).update({
      ...data,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (e) {
    console.warn('Erreur updateBlogPost :', e.message);
    throw e;
  }
}

/**
 * Supprime un article de blog
 */
async function deleteBlogPost(postId) {
  try {
    await db.collection('blog_posts').doc(postId).delete();
    return { success: true };
  } catch (e) {
    console.warn('Erreur deleteBlogPost :', e.message);
    throw e;
  }
}

// ─── AVIS CLIENTS ───

/**
 * Récupère les avis clients depuis Firestore
 */
async function getReviews() {
  try {
    const snapshot = await db.collection('reviews')
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get();
    const reviews = [];
    snapshot.forEach(doc => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    return reviews;
  } catch (e) {
    console.warn('Erreur getReviews :', e.message);
    return [];
  }
}

/**
 * Ajoute un avis client
 */
async function addReview(reviewData) {
  try {
    const ref = await db.collection('reviews').add({
      ...reviewData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true, id: ref.id };
  } catch (e) {
    console.warn('Erreur addReview :', e.message);
    throw e;
  }
}

// ─── SUPPRESSION DE COMPTE ───

/**
 * Supprime un utilisateur et ses données associées
 */
async function deleteUserAccount(userId) {
  try {
    await db.collection('user_carts').doc(userId).delete();
    const userDoc = await db.collection('users').doc(userId).get();
    if (userDoc.exists) {
      await db.collection('users').doc(userId).delete();
    }
    return { success: true };
  } catch (e) {
    console.warn('Erreur deleteUserAccount :', e.message);
    throw e;
  }
}

/**
 * Met à jour un produit (pour l'admin - mise à jour partielle)
 */
async function updateProduct(productId, data) {
  try {
    // Ne pas sauvegarder _firestoreId dans Firestore (c'est un champ interne seulement)
    const { _firestoreId, ...cleanData } = data;
    await db.collection('products').doc(String(productId)).update({
      ...cleanData,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { success: true };
  } catch (e) {
    console.warn('Erreur updateProduct :', e.message);
    throw e;
  }
}

/**
 * Ajoute un nouveau produit (pour l'admin)
 */
async function addProduct(data) {
  try {
    const result = await saveProduct(data);
    return result.id || result;
  } catch (e) {
    console.warn('Erreur addProduct :', e.message);
    throw e;
  }
}

/**
 * Upload d'image vers Firebase Storage
 * @param {File} file - Fichier image
 * @param {string} path - Chemin de stockage
 * @param {function} onProgress - Callback de progression (0-100)
 * @returns {Promise<{ok: boolean, url?: string, code?: string, message?: string}>}
 */
async function uploadImage(file, path, onProgress) {
  try {
    const storageRef = firebase.storage().ref();
    const fileRef = storageRef.child(path);
    
    const uploadTask = fileRef.put(file);
    
    // Suivi de progression
    if (typeof onProgress === 'function') {
      uploadTask.on('state_changed', function(snapshot) {
        const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        onProgress(pct);
      });
    }
    
    const snapshot = await uploadTask;
    const url = await snapshot.ref.getDownloadURL();
    return { ok: true, url: url };
  } catch (e) {
    const code = (e && (e.code || e.code_)) || 'storage/unknown';
    const message = translateStorageError(code, e && e.message);
    console.warn('Erreur uploadImage :', code, message);
    return { ok: false, code: code, message: message };
  }
}

/**
 * Traduit les erreurs Firebase Storage en messages compréhensibles
 * @param {string} code - Code d'erreur Firebase
 * @param {string} fallback - Message brut de repli
 */
function translateStorageError(code, fallback) {
  const map = {
    'storage/unauthorized': 'Accès refusé par les règles de sécurité Firebase Storage. Ouvrez la console Firebase → Storage → Règles et autorisez les utilisateurs connectés à écrire.',
    'storage/permission-denied': 'Accès refusé par les règles de sécurité Firebase Storage. Ouvrez la console Firebase → Storage → Règles et autorisez les utilisateurs connectés à écrire.',
    'permission-denied': 'Accès refusé par les règles de sécurité Firebase Storage (vérifiez les règles du bucket dans la console Firebase).',
    'storage/quota-exceeded': 'Quota de stockage dépassé sur Firebase Storage (5 Go offerts).',
    'storage/bucket-not-found': 'Bucket Storage introuvable — activez Firebase Storage dans la console Firebase.',
    'storage/object-not-found': 'Fichier introuvable sur Firebase Storage.',
    'storage/retry-limit-exceeded': 'Délai dépassé — vérifiez votre connexion internet et réessayez.',
    'storage/canceled': 'Upload annulé.',
    'storage/invalid-argument': 'Fichier invalide ou trop volumineux.'
  };
  return map[code] || fallback || ('Erreur d\'upload inconnue (' + code + '). Vérifiez les règles Firebase Storage.');
}

/**
 * Compresse et redimensionne une image côté client pour un upload rapide
 * @param {File} file - Fichier image
 * @param {number} maxDim - Dimension maximale (px)
 * @param {number} quality - Qualité JPEG (0-1)
 * @returns {Promise<Blob|null>} Blob compressé, ou null si inutile/impossible
 */
async function compressImage(file, maxDim, quality) {
  try {
    maxDim = maxDim || 1400;
    quality = quality || 0.82;
    // Formats non décodables par le navigateur (ex: HEIC d'iPhone) → échec explicite
    const name = (file && file.name) || '';
    const ext = name.split('.').pop().toLowerCase();
    if (['heic', 'heif'].indexOf(ext) !== -1) return { error: 'heic' };
    if (!file || !file.type || !String(file.type).startsWith('image/')) return null;
    
    const dataUrl = await new Promise(function(resolve, reject) {
      const reader = new FileReader();
      reader.onload = function() { resolve(reader.result); };
      reader.onerror = function() { reject(new Error('Lecture de l\'image impossible')); };
      reader.readAsDataURL(file);
    });
    
    const img = new Image();
    const decoded = await new Promise(function(resolve) {
      img.onload = function() { resolve(true); };
      img.onerror = function() { resolve(false); };
      img.src = dataUrl;
    });
    if (!decoded) return { error: 'format' };
    
    const w = img.naturalWidth || 0;
    const h = img.naturalHeight || 0;
    if (!w || !h) return null;
    
    const scale = Math.min(1, maxDim / Math.max(w, h));
    // Image déjà légère : on la garde telle quelle
    if (scale >= 1 && file.size < 400 * 1024) return null;
    
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const ctx = canvas.getContext('2d');
    // Fond blanc avant dessin pour éviter un fond noir sur les PNG transparents
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    
    const blob = await new Promise(function(resolve) {
      canvas.toBlob(resolve, 'image/jpeg', quality);
    });
    if (!blob || blob.size >= file.size) return null;
    return blob;
  } catch (e) {
    console.warn('Compression d\'image ignorée :', e.message);
    return null;
  }
}

// ─── EXPOSITION GLOBALE ───

window.firebaseApp = {
  auth,
  db,
  
  DEFAULT_PRODUCTS,
  seedProducts,
  getProducts,
  saveProduct,
  deleteProduct,
  addProduct,
  updateProduct,
  
  addSubscriber,
  getSubscribers,
  deleteSubscriber,
  
  signInAdmin,
  signOutAdmin,
  signInWithGoogle,
  isAdminEmail,
  loginUser: signInAdmin,
  logoutUser: signOutAdmin,
  
  saveCart,
  loadCart,
  
  saveOrder,
  getOrders,
  updateOrderStatus,
  
  deleteUserAccount,
  
  uploadImage,
  compressImage,
  
  trackPageView,
  trackProductView,
  trackAction,
  getAnalytics,
  
  createAlert,
  getAlerts,
  markAlertRead,
  deleteAlert,
  sendEmailAlert,
  configureEmailJS,
  getEmailHistory,
  clearEmailHistory,
  getWeeklyReportConfig,
  saveWeeklyReportConfig,
  generateWeeklyReport,
  sendWeeklyReport,
  checkWeeklyReport,
  getWeekNumber,
  getCustomTemplate,
  saveCustomTemplate,
  resetCustomTemplate,
  getDefaultTemplate,
  applyTemplateVars,
  
  // Blog
  getBlogPosts,
  addBlogPost,
  updateBlogPost,
  deleteBlogPost,
  
  // Reviews
  getReviews,
  addReview,
  
  // Diagnostics & Fallbacks
  checkFirebaseConnection,
  getFirebaseStatus,
  isFirebaseAvailable,
  resetFirebaseCache,
  getLocalProducts,
  saveLocalProducts
};

// ─── DIAGNOSTIC FIRESTORE ───

/**
 * Vérifie la connectivité Firebase et retourne un rapport détaillé
 * Utile pour diagnostiquer les problèmes de configuration
 */
async function checkFirebaseConnection() {
  const status = {
    initialized: false,
    firestore: false,
    auth: false,
    storage: false,
    storageMsg: '',
    projectExists: false,
    messages: [],
    level: 'ok' // 'ok' | 'warning' | 'error'
  };

  try {
    // Vérifier que Firebase est initialisé
    if (typeof firebase !== 'undefined' && firebase.app && firebase.app()) {
      status.initialized = true;
      status.messages.push('OK — Firebase SDK initialisé');
    } else {
      status.messages.push('ERREUR — Firebase SDK non initialisé');
      status.level = 'error';
      return status;
    }

    // Tester Firestore
    try {
      const testRef = db.collection('_health_check').doc('ping');
      await testRef.set({ timestamp: Date.now() }, { merge: true });
      await testRef.delete();
      status.firestore = true;
      status.projectExists = true;
      status.messages.push('OK — Firestore accessible (lecture/écriture OK)');
    } catch (e) {
      if (e.code === 'permission-denied') {
        status.firestore = false;
        status.projectExists = true;
        status.messages.push('ATTENTION — Firestore accessible mais règles de sécurité bloquent les écritures');
        if (status.level === 'ok') status.level = 'warning';
      } else if (e.code === 'unavailable' || e.message?.includes('NOT_FOUND')) {
        status.firestore = false;
        status.messages.push('ERREUR — Firestore indisponible — projet Firebase introuvable ou non configuré');
        status.level = 'error';
      } else {
        status.firestore = false;
        status.messages.push('ATTENTION — Firestore : ' + e.message);
        if (status.level === 'ok') status.level = 'warning';
      }
    }

    // Tester Auth
    try {
      const providers = await auth.fetchSignInMethodsForEmail('admin@nadia-co.com');
      status.auth = true;
      status.messages.push('OK — Firebase Auth accessible');
    } catch (e) {
      if (e.code === 'auth/invalid-api-key') {
        status.messages.push('ERREUR — Auth : clé API invalide — projet Firebase inexistant ou désactivé');
        status.level = 'error';
      } else if (e.code === 'auth/operation-not-allowed') {
        status.auth = true;
        status.projectExists = true;
        status.messages.push('ATTENTION — Auth accessible mais providers non activés (Email/Google)');
        if (status.level === 'ok') status.level = 'warning';    } else {
          status.auth = true;
          status.messages.push('OK — Auth accessible');
        }
    }

    // Tester Storage (écriture/lecture réelle si connecté)
    try {
      const testRef = firebase.storage().ref('_health_check.txt');
      if (auth.currentUser) {
        const testBlob = new Blob(['nadia-co-ok'], { type: 'text/plain' });
        await testRef.put(testBlob);
        await testRef.delete();
        status.storage = true;
        status.storageMsg = '';
        status.messages.push('OK — Firebase Storage accessible (écriture réelle vérifiée)');
      } else {
        status.storage = true;
        status.storageMsg = '';
        status.messages.push('OK — Firebase Storage configuré (test d\'écriture après connexion)');
      }
    } catch (e) {
      status.storage = false;
      const code = e && (e.code || e.code_);
      status.storageMsg = translateStorageError(code, e && e.message);
      if (code === 'storage/unauthorized' || code === 'storage/permission-denied' || code === 'permission-denied') {
        status.messages.push('ATTENTION — Storage : règles de sécurité bloquant l\'écriture. Ouvrez la console Firebase → Storage → Règles.');
        if (status.level === 'ok') status.level = 'warning';
      } else if (code === 'storage/bucket-not-found') {
        status.messages.push('ERREUR — Storage : bucket introuvable — activez Firebase Storage dans la console Firebase.');
        status.level = 'error';
      } else {
        status.messages.push('ATTENTION — Storage : ' + (e.message || code || 'erreur inconnue'));
        if (status.level === 'ok') status.level = 'warning';
      }
    }

  } catch (e) {
    status.messages.push('ERREUR — Erreur globale : ' + e.message);
    status.level = 'error';
  }

  // Message récapitulatif
  if (status.level === 'error') {
    status.messages.unshift('ERREUR — Firebase est inaccessible. Le site utilise le mode hors-ligne (localStorage).');
    status.messages.unshift('Astuce — Pour configurer Firebase : créez un projet sur https://console.firebase.google.com/');
  } else if (status.level === 'warning') {
    status.messages.unshift('ATTENTION — Firebase partiellement fonctionnel — certaines fonctionnalités peuvent être limitées.');
  } else {
    status.messages.unshift('OK — Firebase fonctionne correctement.');
  }

  return status;
}

/**
 * Retourne le statut Firebase mis en cache (évite de relancer le diagnostic)
 */
let _lastFirebaseStatus = null;

async function getFirebaseStatus() {
  if (!_lastFirebaseStatus) {
    _lastFirebaseStatus = await checkFirebaseConnection();
    // Cache le résultat pendant 30 secondes
    setTimeout(() => { _lastFirebaseStatus = null; }, 30000);
  }
  return _lastFirebaseStatus;
}

/**
 * Fallback localStorage pour les produits quand Firebase est indisponible
 */
const LOCAL_FALLBACK_KEY = 'nadia_products_cache';

function getLocalProducts() {
  try {
    const data = localStorage.getItem(LOCAL_FALLBACK_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalProducts(products) {
  try {
    localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(products));
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Vérifie si Firebase est disponible (initialisé et accessible)
 */
let _firebaseAvailable = null;

async function isFirebaseAvailable() {
  if (_firebaseAvailable !== null) return _firebaseAvailable;
  try {
    const status = await checkFirebaseConnection();
    _firebaseAvailable = status.firestore && status.initialized;
    return _firebaseAvailable;
  } catch (e) {
    _firebaseAvailable = false;
    return false;
  }
}

/**
 * Réinitialise le cache de disponibilité Firebase
 */
function resetFirebaseCache() {
  _firebaseAvailable = null;
  _lastFirebaseStatus = null;
}

console.log('Firebase configuré - Projet : nadia-co');

// Lancer un diagnostic automatique au chargement
setTimeout(() => {
  checkFirebaseConnection().then(status => {
    console.log('═══════════════════════════════════════');
    console.log('DIAGNOSTIC FIREBASE - Nadia & co');
    console.log('═══════════════════════════════════════');
    status.messages.forEach(m => console.log(m));
    console.log('═══════════════════════════════════════');
    
    if (status.level === 'error') {
      console.warn('Le site fonctionnera en mode local (localStorage)');
    }
  }).catch(e => {
    console.warn('Diagnostic Firebase non disponible:', e.message);
  });
}, 500);

/* ═══════════════════════════════════════════════════════════════════
   dev-server.js — Serveur de développement local Nadia & co
   Utilise uniquement les modules natifs Node.js (zéro dépendance)
   ═══════════════════════════════════════════════════════════════════ */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname; // Racine du projet

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.txt':  'text/plain; charset=utf-8',
  '.xml':  'application/xml',
  '.pdf':  'application/pdf',
};

const server = http.createServer((req, res) => {
  // CORS pour le développement local
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // Résoudre le chemin du fichier
  let reqPath = req.url.split('?')[0]; // Enlever query string
  if (reqPath === '/') reqPath = '/pages/index.html';
  
  // Rediriger les requêtes de pages .html vers le dossier pages/
  if (reqPath.endsWith('.html') && !reqPath.startsWith('/pages/') && !reqPath.startsWith('/firebase-config') && !reqPath.startsWith('/shared.js')) {
    // Vérifier si le fichier existe dans /pages/
    const pagesPath = '/pages' + reqPath;
    const fullPath = path.join(ROOT, pagesPath);
    if (fs.existsSync(fullPath)) {
      reqPath = pagesPath;
    }
  }

  const filePath = path.join(ROOT, reqPath);
  const ext = path.extname(filePath).toLowerCase();

  // Sécurité : empêcher l'accès en dehors du projet
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  // Servir le fichier
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(`<h1>404 — Page non trouvée</h1><p>${reqPath}</p>`);
      }
      res.writeHead(500);
      return res.end('Internal Server Error');
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  const urls = [
    `http://localhost:${PORT}/pages/index.html`,
    `http://localhost:${PORT}/pages/admin.html`,
    `http://localhost:${PORT}/pages/nadia_co_boutique.html`,
    `http://localhost:${PORT}/pages/nadia_co_traiteur.html`,
    `http://localhost:${PORT}/pages/nadia_co_mode.html`,
    `http://localhost:${PORT}/pages/nadia_co_apropos.html`,
    `http://localhost:${PORT}/pages/nadia_co_contact.html`,
    `http://localhost:${PORT}/pages/nadia_co_produit.html`,
    `http://localhost:${PORT}/pages/nadia_co_blog.html`
  ];

  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║   Nadia & co — Serveur de dev      ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║   http://localhost:${PORT}             ║`);
  console.log('╚══════════════════════════════════════════╝');
  console.log('');
  console.log('Pages disponibles :');
  urls.forEach(url => console.log(`   • ${url}`));
  console.log('');
  console.log('Appuyez sur Ctrl+C pour arrêter le serveur');
  console.log('');
});

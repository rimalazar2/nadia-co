/**
 * OPTIMIZE IMAGES — Nadia & co
 * Convert all JPG/JPEG/PNG images to WebP using sharp
 * Creates optimized versions with max width 800px
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const IMG_DIR = path.join(__dirname, '..', 'images');
const WEBP_DIR = path.join(__dirname, '..', 'images-webp');
const THUMB_DIR = path.join(__dirname, '..', 'images-thumb');

const CATEGORIES = [
  'bazin', 'chaussure-f', 'chaussure-h', 'collier-perle',
  'foulard', 'pagne', 'parfum', 'sac',
  'tapette-f', 'tapette-h', 'tricotage'
];

const EXTENSIONS = /\.(jpg|jpeg|png)$/i;

let converted = 0;
let errors = 0;

async function optimizeImage(filePath, outputPath, thumbPath) {
  try {
    const img = sharp(filePath);
    const metadata = await img.metadata();
    
    // Convert to WebP (full size, quality 80)
    await img
      .webp({ quality: 80, effort: 6 })
      .toFile(outputPath);
    
    // Create thumbnail (max 300px width, quality 70)
    await sharp(filePath)
      .resize({ width: Math.min(metadata.width || 800, 300), withoutEnlargement: true })
      .webp({ quality: 70, effort: 4 })
      .toFile(thumbPath);
    
    converted++;
    return true;
  } catch (err) {
    errors++;
    console.error(`  Error: ${path.basename(filePath)} — ${err.message}`);
    return false;
  }
}

async function main() {
  console.log('OPTIMIZING IMAGES FOR NADIA & CO\n');
  
  // Create output directories
  [WEBP_DIR, THUMB_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });
  
  // Process each category
  for (const cat of CATEGORIES) {
    const catDir = path.join(IMG_DIR, cat);
    const outCatDir = path.join(WEBP_DIR, cat);
    const thumbCatDir = path.join(THUMB_DIR, cat);
    
    if (!fs.existsSync(catDir)) {
      console.log(`Directory ${cat}/ not found, skipping.`);
      continue;
    }
    
    fs.mkdirSync(outCatDir, { recursive: true });
    fs.mkdirSync(thumbCatDir, { recursive: true });
    
    const files = fs.readdirSync(catDir)
      .filter(f => EXTENSIONS.test(f))
      .sort();
    
    if (files.length === 0) {
      console.log(`  ${cat}/ — ${' '.repeat(12)} 0 files (no images to convert)`);
      continue;
    }
    
    console.log(`  ${cat}/ — ${' '.repeat(Math.max(0, 12 - cat.length))} ${files.length} files`);
    
    // Convert each file
    const batchSize = 5;
    for (let i = 0; i < files.length; i += batchSize) {
      const batch = files.slice(i, i + batchSize);
      await Promise.all(batch.map(file => {
        const inputPath = path.join(catDir, file);
        const baseName = path.parse(file).name;
        const outputPath = path.join(outCatDir, baseName + '.webp');
        const thumbPath = path.join(thumbCatDir, baseName + '.webp');
        return optimizeImage(inputPath, outputPath, thumbPath);
      }));
    }
  }
  
  // Also handle root images (gadgets.jpeg)
  const rootFiles = fs.readdirSync(IMG_DIR)
    .filter(f => EXTENSIONS.test(f) && fs.statSync(path.join(IMG_DIR, f)).isFile());
  
  if (rootFiles.length > 0) {
    console.log(`\n  root/ — ${rootFiles.length} files`);
    for (const file of rootFiles) {
      const inputPath = path.join(IMG_DIR, file);
      const baseName = path.parse(file).name;
      await optimizeImage(
        inputPath,
        path.join(WEBP_DIR, baseName + '.webp'),
        path.join(THUMB_DIR, baseName + '.webp')
      );
    }
  }
  
  // Stats
  const originalSize = await getDirSize(IMG_DIR);
  const webpSize = await getDirSize(WEBP_DIR);
  
  console.log(`\nDone! ${converted} images converted, ${errors} errors`);
  console.log(`Original: ${(originalSize / 1024 / 1024).toFixed(1)} MB`);
  console.log(`WebP:     ${(webpSize / 1024 / 1024).toFixed(1)} MB`);
  if (originalSize > 0) {
    const pct = Math.round((1 - webpSize / originalSize) * 100);
    console.log(`Saved: ${pct}%`);
  }
  console.log(`Thumbnails in images-thumb/`);
}

async function getDirSize(dir) {
  let total = 0;
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) total += await getDirSize(fullPath);
      else if (entry.isFile()) total += fs.statSync(fullPath).size;
    }
  } catch (e) {}
  return total;
}

main().catch(console.error);

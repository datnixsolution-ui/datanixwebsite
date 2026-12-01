import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public');

const ALLOWED_ROOT_EXTS = new Set([
  '.html',
  '.xml',
  '.txt',
  '.ico',
  '.webmanifest'
]);

const STATIC_DIRS = ['assets', 'services'];

function copyFileSafe(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDirFiltered(srcDir, destDir, extBlacklist = new Set(['.php'])) {
  if (!fs.existsSync(srcDir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      count += copyDirFiltered(srcPath, destPath, extBlacklist);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!extBlacklist.has(ext)) {
        copyFileSafe(srcPath, destPath);
        count++;
      }
    }
  }
  return count;
}

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

let totalCopied = 0;

for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const ext = path.extname(entry.name).toLowerCase();
  if (ALLOWED_ROOT_EXTS.has(ext)) {
    copyFileSafe(path.join(ROOT, entry.name), path.join(OUT_DIR, entry.name));
    totalCopied++;
  }
}

for (const dir of STATIC_DIRS) {
  totalCopied += copyDirFiltered(path.join(ROOT, dir), path.join(OUT_DIR, dir));
}

// Include interactive admin preview and its static assets without exposing PHP admin files
const adminPreview = path.join(ROOT, 'admin', 'preview.html');
if (fs.existsSync(adminPreview)) {
  copyFileSafe(adminPreview, path.join(OUT_DIR, 'admin', 'preview.html'));
  totalCopied++;
}
totalCopied += copyDirFiltered(
  path.join(ROOT, 'admin', 'assets'),
  path.join(OUT_DIR, 'admin', 'assets')
);

console.log(`Vercel static build complete: copied ${totalCopied} public files to public/`);

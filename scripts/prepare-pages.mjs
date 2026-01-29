import { rm, mkdir, copyFile, readdir, stat } from 'fs/promises';
import { join } from 'path';

async function copyDir(src, dest) {
  await mkdir(dest, { recursive: true });
  const entries = await readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      await copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  const docs = 'docs';
  const dist = 'dist';
  try {
    await rm(docs, { recursive: true, force: true });
  } catch (e) {}
  try {
    await copyDir(dist, docs);
    console.log('Copied', dist, '→', docs);
  } catch (err) {
    console.error('Failed to copy dist to docs:', err);
    process.exit(1);
  }
}

main();

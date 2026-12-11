import fs from 'node:fs';
import path from 'node:path';

const SUPPORTED_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.json', '.md', '.html']);

export function formatFile(filePath) {
  const abs = path.resolve(filePath);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return false;
  const ext = path.extname(abs).toLowerCase();
  if (!SUPPORTED_EXT.has(ext)) return false;

  const original = fs.readFileSync(abs, 'utf8');
  let formatted = original;

  if (ext === '.json') {
    try {
      const parsed = JSON.parse(original);
      formatted = `${JSON.stringify(parsed, null, 2)}\n`;
    } catch {
      return false;
    }
  } else {
    formatted =
      original
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map((line) => line.replace(/[ \t]+$/g, ''))
        .join('\n')
        .replace(/\n*$/, '\n');
  }

  if (formatted !== original) {
    fs.writeFileSync(abs, formatted, 'utf8');
    return true;
  }
  return false;
}

const targets = process.argv.slice(2);
for (const target of targets) {
  formatFile(target);
}

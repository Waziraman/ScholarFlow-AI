import fs from 'node:fs';
import path from 'node:path';

const SRC_DIR = path.resolve(process.cwd(), 'src');
const EXTENSIONS = new Set(['.ts', '.tsx', '.css']);

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(SRC_DIR);
const issues = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(process.cwd(), file);

  if (/^(<<<<<<<|=======|>>>>>>>)/m.test(content)) {
    issues.push(`${rel}: unresolved merge conflict marker`);
  }
  if (/\bconsole\.log\s*\(/.test(content)) {
    issues.push(`${rel}: unexpected console.log statement`);
  }
  if (/:\s*any\b/.test(content)) {
    issues.push(`${rel}: explicit 'any' type detected`);
  }
}

if (issues.length > 0) {
  console.error('Lint failed with issues:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log(`Lint passed across ${files.length} source files.`);

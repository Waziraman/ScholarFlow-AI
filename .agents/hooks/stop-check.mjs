import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

function getNewestMtime(dirPath) {
  if (!fs.existsSync(dirPath)) return 0;
  let newest = 0;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      newest = Math.max(newest, getNewestMtime(full));
    } else {
      newest = Math.max(newest, fs.statSync(full).mtimeMs);
    }
  }
  return newest;
}

async function main() {
  const raw = fs.readFileSync(0, 'utf8').trim();
  const payload = raw ? JSON.parse(raw) : {};

  if (payload.continuationActive || payload.terminationReason !== 'NO_TOOL_CALL') {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  const workspaceRoot = payload.cwd || path.resolve(process.cwd(), '..');
  const pkgPath = path.join(workspaceRoot, 'package.json');
  const srcDir = path.join(workspaceRoot, 'src');
  const distIndex = path.join(workspaceRoot, 'dist', 'index.html');

  if (!fs.existsSync(pkgPath) || !fs.existsSync(srcDir)) {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  // Run lint + build automatically when dist is missing or older than src/
  const distTime = fs.existsSync(distIndex) ? fs.statSync(distIndex).mtimeMs : 0;
  const srcTime = getNewestMtime(srcDir);

  if (!fs.existsSync(distIndex) || srcTime > distTime) {
    try {
      execSync('npm run lint', { cwd: workspaceRoot, stdio: 'pipe', timeout: 20000 });
      execSync('npm run build', { cwd: workspaceRoot, stdio: 'pipe', timeout: 25000 });
    } catch (err) {
      const detail = err?.stderr?.toString()?.slice(0, 400) || err?.message || 'lint/build failed';
      process.stdout.write(
        JSON.stringify({
          decision: 'continue',
          reason: `Stop hook ran 'npm run lint && npm run build' and encountered errors. Fix before stopping: ${detail}`,
        })
      );
      return;
    }
  }

  process.stdout.write(JSON.stringify({}));
}

main().catch(() => {
  process.stdout.write(JSON.stringify({}));
});

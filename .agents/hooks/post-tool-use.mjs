import fs from 'node:fs';
import path from 'node:path';

const SECRET_PATTERNS = [
  /fc-[a-zA-Z0-9]{20,}/,
  /ctx7sk_[a-zA-Z0-9_-]{16,}/,
  /sk-[a-zA-Z0-9]{20,}/,
];

const FORMATTABLE_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.json', '.md', '.html']);

function appendAudit(line) {
  try {
    const logPath = path.resolve(process.cwd(), 'hooks', 'hook-audit.log');
    fs.appendFileSync(logPath, `${new Date().toISOString()} ${line}\n`, 'utf8');
  } catch {
    // Non-fatal logging failure
  }
}

function autoFormatFile(targetPath, originalContent) {
  const ext = path.extname(targetPath).toLowerCase();
  if (!FORMATTABLE_EXT.has(ext)) return { formatted: false, content: originalContent };

  let next = originalContent;
  if (ext === '.json') {
    try {
      next = `${JSON.stringify(JSON.parse(originalContent), null, 2)}\n`;
    } catch {
      return { formatted: false, content: originalContent };
    }
  } else {
    next =
      originalContent
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map((line) => line.replace(/[ \t]+$/g, ''))
        .join('\n')
        .replace(/\n*$/, '\n');
  }

  if (next !== originalContent) {
    fs.writeFileSync(targetPath, next, 'utf8');
    return { formatted: true, content: next };
  }
  return { formatted: false, content: originalContent };
}

async function main() {
  const raw = fs.readFileSync(0, 'utf8').trim();
  const payload = raw ? JSON.parse(raw) : {};
  const args = payload?.toolCall?.args || {};
  const targetPath = String(args.Path || '');

  if (!targetPath || !fs.existsSync(targetPath)) {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  const issues = [];
  const rawContent = fs.readFileSync(targetPath, 'utf8');

  // Auto-format edited source/config files cleanly
  const { formatted, content } = autoFormatFile(targetPath, rawContent);

  if (targetPath.toLowerCase().endsWith('.json')) {
    try {
      JSON.parse(content);
    } catch (err) {
      issues.push(`Invalid JSON in ${path.basename(targetPath)}: ${err.message}`);
    }
  }

  if (/^(<<<<<<<|=======|>>>>>>>)/m.test(content)) {
    issues.push(`Unresolved merge conflict marker detected in ${path.basename(targetPath)}.`);
  }

  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(content)) {
      issues.push(`Potential secret token pattern detected in ${path.basename(targetPath)}.`);
      break;
    }
  }

  appendAudit(
    `POST ${payload?.toolCall?.name || 'unknown'} path=${targetPath} formatted=${formatted} status=${issues.length ? 'WARN' : 'OK'}${issues.length ? ` issues=${issues.join('; ')}` : ''}`
  );

  if (issues.length > 0) {
    process.stdout.write(
      JSON.stringify({
        overwriteResult: `PostToolUse validation flagged issues in ${targetPath}:\n- ${issues.join('\n- ')}`,
      })
    );
    return;
  }

  process.stdout.write(JSON.stringify({}));
}

main().catch(() => {
  process.stdout.write(JSON.stringify({}));
});

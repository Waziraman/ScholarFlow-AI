import fs from 'node:fs';

const BLOCKED_COMMAND_PATTERNS = [
  /\brm\s+-rf\s+[\/\\](?:\s|$)/i,
  /\bdel\s+\/[sqf].*C:\\/i,
  /\bRemove-Item\b.*-Recurse.*C:\\/i,
  /\bformat\s+[a-z]:/i,
  /\bgit\s+push\s+--force\b/i,
  /playwright/i,
  /\bprintenv\b|\bGet-ChildItem\s+Env:/i,
];

const PROTECTED_PATH_PATTERNS = [
  /mcp_oauth_tokens\.json/i,
  /\.gemini[\\\/]config[\\\/]config\.json/i,
  /(^|[\\\/])\.env(\.[^\\\/]+)?$/i,
  /(^|[\\\/])(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb)$/i,
];

const SECRET_VALUE_PATTERNS = [
  /fc-[a-zA-Z0-9]{20,}/,
  /ctx7sk_[a-zA-Z0-9_-]{16,}/,
  /sk-[a-zA-Z0-9]{20,}/,
];

async function main() {
  const raw = fs.readFileSync(0, 'utf8').trim();
  const payload = raw ? JSON.parse(raw) : {};
  const toolName = payload?.toolCall?.name || '';
  const args = payload?.toolCall?.args || {};

  if (toolName === 'run_command') {
    const cmd = String(args.CommandLine || '');
    for (const pattern of BLOCKED_COMMAND_PATTERNS) {
      if (pattern.test(cmd)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason: `Blocked by workspace safety hook (matched ${pattern.source}).`,
          })
        );
        return;
      }
    }
    for (const protectedPath of PROTECTED_PATH_PATTERNS) {
      if (protectedPath.test(cmd)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason: 'Blocked shell access to protected .env, lock file, or credential path.',
          })
        );
        return;
      }
    }
  }

  if (toolName === 'write_file' || toolName === 'edit_file') {
    const targetPath = String(args.Path || '');
    for (const protectedPath of PROTECTED_PATH_PATTERNS) {
      if (protectedPath.test(targetPath)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason: `Blocked edit to protected .env, lock file, or credential path: ${targetPath}`,
          })
        );
        return;
      }
    }
    const textToScan = String(args.Content || args.Replacement || '');
    for (const secretPattern of SECRET_VALUE_PATTERNS) {
      if (secretPattern.test(textToScan)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason: 'Blocked write containing a potential hardcoded API key or token.',
          })
        );
        return;
      }
    }
  }

  process.stdout.write(JSON.stringify({ decision: 'allow' }));
}

main().catch(() => {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
});

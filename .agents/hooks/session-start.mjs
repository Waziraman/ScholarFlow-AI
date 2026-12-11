import fs from 'node:fs';
import path from 'node:path';

async function main() {
  const raw = fs.readFileSync(0, 'utf8').trim();
  const payload = raw ? JSON.parse(raw) : {};
  const workspaceRoot = payload.cwd || path.resolve(process.cwd(), '..');

  const checks = {
    agentsRules: fs.existsSync(path.join(workspaceRoot, '.agents', 'AGENTS.md')),
    mcpConfig: fs.existsSync(path.join(workspaceRoot, '.agents', 'mcp_config.json')),
    hooksConfig: fs.existsSync(path.join(workspaceRoot, '.agents', 'hooks.json')),
    packageJson: fs.existsSync(path.join(workspaceRoot, 'package.json')),
    distIndex: fs.existsSync(path.join(workspaceRoot, 'dist', 'index.html')),
  };

  const missingCore = Object.entries(checks)
    .filter(([key, ok]) => !ok && ['agentsRules', 'mcpConfig', 'hooksConfig'].includes(key))
    .map(([key]) => key);

  const summary = [
    `CSC Scholarship Agent environment check (Node ${process.version}):`,
    `rules=${checks.agentsRules ? 'ok' : 'missing'}`,
    `mcp=${checks.mcpConfig ? 'ok' : 'missing'}`,
    `hooks=${checks.hooksConfig ? 'ok' : 'missing'}`,
    `package.json=${checks.packageJson ? 'present' : 'not_initialized'}`,
    `dist=${checks.distIndex ? 'built' : 'not_built'}`,
    missingCore.length ? `missing=[${missingCore.join(', ')}]` : 'core=ready',
  ].join(' | ');

  process.stdout.write(
    JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage: summary,
          },
        },
      ],
    })
  );
}

main().catch(() => {
  process.stdout.write(JSON.stringify({}));
});

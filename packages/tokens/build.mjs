import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('.', import.meta.url));
const tokensDir = resolve(root, 'src/tokens');

async function getJsonFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = resolve(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await getJsonFiles(path)));
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      files.push(path);
    }
  }

  return files;
}

const files = await getJsonFiles(tokensDir);

const hasTokens = (await Promise.all(files.map((file) => readFile(file, 'utf8')))).some(
  (content) => content.trim().length > 0,
);

if (!hasTokens) {
  console.log('No tokens found. Skipping token generation.');
  process.exit(0);
}

execFileSync(
  'pnpm',
  ['exec', 'style-dictionary', 'build', '--config', 'style-dictionary.config.js'],
  { cwd: root, stdio: 'inherit' },
);

execFileSync('pnpm', ['exec', 'tsc', '-p', 'tsconfig.build.json'], {
  cwd: root,
  stdio: 'inherit',
});

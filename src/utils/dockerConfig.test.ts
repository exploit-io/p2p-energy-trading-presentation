import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const ROOT = process.cwd();

test('Docker configuration files exist with valid multi-stage Nginx SPA setup', () => {
  const dockerfile = fs.readFileSync(path.join(ROOT, 'Dockerfile'), 'utf8');
  const compose = fs.readFileSync(path.join(ROOT, 'docker-compose.yml'), 'utf8');
  const nginx = fs.readFileSync(path.join(ROOT, 'nginx.conf'), 'utf8');
  const ignore = fs.readFileSync(path.join(ROOT, '.dockerignore'), 'utf8');

  assert.match(dockerfile, /FROM node:22-alpine AS builder/);
  assert.match(dockerfile, /npm install .*--legacy-peer-deps/);
  assert.match(dockerfile, /RUN npm run build/);
  assert.match(dockerfile, /FROM nginx:1\.27-alpine AS runner/);
  assert.match(dockerfile, /EXPOSE 80/);

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(
    pkg.devDependencies?.esbuild,
    undefined,
    'package.json must not pin esbuild 0.25 which conflicts with vite 8.4+ peerOptional'
  );

  assert.match(compose, /dockerfile:\s*Dockerfile/);
  assert.match(compose, /3000.*:80/);

  assert.match(nginx, /try_files \$uri \$uri\/ \/index\.html;/);
  assert.match(ignore, /node_modules/);
  assert.match(ignore, /dist/);
});

test('Generated Docker project ZIP archive loads cleanly via JSZip with UNIX entries and core files', async () => {
  const zipPath = path.join(ROOT, 'public', 'p2p-energy-deck-docker.zip');
  assert.ok(fs.existsSync(zipPath), 'public/p2p-energy-deck-docker.zip must exist');
  const buf = fs.readFileSync(zipPath);
  assert.ok(buf.length > 5000, 'ZIP archive should contain project source files');
  assert.equal(buf[0], 0x50);
  assert.equal(buf[1], 0x4b);
  assert.equal(buf[2], 0x03);
  assert.equal(buf[3], 0x04);

  const loaded = await JSZip.loadAsync(buf);
  const dockerfileEntry = loaded.file('p2p-energy-deck/Dockerfile');
  const composeEntry = loaded.file('p2p-energy-deck/docker-compose.yml');
  const appEntry = loaded.file('p2p-energy-deck/src/App.tsx');
  const workflowEntry = loaded.file('p2p-energy-deck/.github/workflows/deploy-pages.yml');
  assert.ok(dockerfileEntry, 'Dockerfile entry must exist');
  assert.ok(composeEntry, 'docker-compose.yml entry must exist');
  assert.ok(appEntry, 'src/App.tsx entry must exist');
  assert.ok(workflowEntry, '.github/workflows/deploy-pages.yml entry must exist in ZIP');

  const extractedDockerfile = await dockerfileEntry.async('string');
  assert.match(extractedDockerfile, /FROM node:22-alpine AS builder/);

  const extractedWorkflow = await workflowEntry.async('string');
  assert.match(extractedWorkflow, /actions\/deploy-pages@v4/);
  assert.match(extractedWorkflow, /npm install .*--legacy-peer-deps/);
  assert.match(extractedWorkflow, /VITE_BASE_PATH:\s*\.\//);

  for (const [entryName, entry] of Object.entries(loaded.files)) {
    const mode = Number(entry.unixPermissions);
    if (entry.dir) {
      assert.equal(
        mode & 0o170000,
        0o040000,
        `Directory entry ${entryName} must have POSIX S_IFDIR bit set`
      );
    } else {
      assert.equal(
        mode & 0o170000,
        0o100000,
        `File entry ${entryName} must have POSIX S_IFREG bit set`
      );
    }
  }
});

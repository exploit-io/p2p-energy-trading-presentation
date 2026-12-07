import JSZip from 'jszip';

import dockerfileRaw from '../../Dockerfile?raw';
import dockerComposeRaw from '../../docker-compose.yml?raw';
import nginxConfRaw from '../../nginx.conf?raw';
import dockerignoreRaw from '../../.dockerignore?raw';
import readmeRaw from '../../README.md?raw';
import packageJsonRaw from '../../package.json?raw';
import tsconfigJsonRaw from '../../tsconfig.json?raw';
import viteConfigRaw from '../../vite.config.ts?raw';
import indexHtmlRaw from '../../index.html?raw';
import metadataJsonRaw from '../../metadata.json?raw';
import envExampleRaw from '../../.env.example?raw';
import deployPagesWorkflowRaw from '../../.github/workflows/deploy-pages.yml?raw';

const srcModules = import.meta.glob('/src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function collectProjectFiles(): Record<string, string> {
  const files: Record<string, string> = {
    Dockerfile: dockerfileRaw,
    'docker-compose.yml': dockerComposeRaw,
    'nginx.conf': nginxConfRaw,
    '.dockerignore': dockerignoreRaw,
    'README.md': readmeRaw,
    'package.json': packageJsonRaw,
    'tsconfig.json': tsconfigJsonRaw,
    'vite.config.ts': viteConfigRaw,
    'index.html': indexHtmlRaw,
    'metadata.json': metadataJsonRaw,
    '.env.example': envExampleRaw,
    '.github/workflows/deploy-pages.yml': deployPagesWorkflowRaw,
  };

  for (const [absKey, content] of Object.entries(srcModules)) {
    const relPath = absKey.replace(/^\//, '');
    if (typeof content === 'string') {
      files[relPath] = content;
    }
  }

  return files;
}

export async function buildProjectZipBlob(
  extraFiles?: Record<string, string>
): Promise<{ blob: Blob; fileCount: number; byteSize: number }> {
  const files = {
    ...collectProjectFiles(),
    ...(extraFiles ?? {}),
  };
  const zip = new JSZip();
  const rootFolder = zip.folder('p2p-energy-deck');
  if (!rootFolder) {
    throw new Error('Could not create root archive directory');
  }

  const addedDirs = new Set<string>();
  const ensureDir = (dirPath: string) => {
    if (!dirPath || dirPath === '.') return;
    const parts = dirPath.split('/');
    let acc = '';
    for (const part of parts) {
      acc = acc ? `${acc}/${part}` : part;
      if (!addedDirs.has(acc)) {
        rootFolder.file(`${acc}/`, null, { dir: true, unixPermissions: 0o040755 });
        addedDirs.add(acc);
      }
    }
  };

  const sortedPaths = Object.keys(files).sort();
  for (const relPath of sortedPaths) {
    const lastSlash = relPath.lastIndexOf('/');
    if (lastSlash > 0) {
      ensureDir(relPath.slice(0, lastSlash));
    }
    rootFolder.file(relPath, files[relPath], {
      unixPermissions: 0o100644,
      compression: 'DEFLATE',
    });
  }

  const blob = await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/zip',
    platform: 'UNIX',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  return {
    blob,
    fileCount: sortedPaths.length,
    byteSize: blob.size,
  };
}

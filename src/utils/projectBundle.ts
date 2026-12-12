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
import {
  buildSummaryMarkdown,
  buildTranscriptionMarkdown,
} from '../data/presentationDocuments';

const srcModules = import.meta.glob('/src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const PDF_EXPORT_FILENAMES = [
  'P2P-Energy-Trading-Slides-EN.pdf',
  'P2P-Energy-Trading-Slides-FA.pdf',
  'P2P-Energy-Summary-Transcript-EN.pdf',
  'P2P-Energy-Summary-Transcript-FA.pdf',
] as const;

export function isValidPdfBytes(bytes: Uint8Array): boolean {
  // Check standard "%PDF-" magic header (0x25 0x50 0x44 0x46 0x2D)
  return (
    bytes.byteLength >= 1024 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

export async function fetchVerifiedPdfBlob(href: string): Promise<{ blob: Blob; byteSize: number }> {
  const response = await fetch(href, {
    credentials: 'same-origin',
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while fetching PDF`);
  }
  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (!isValidPdfBytes(bytes)) {
    throw new Error('Downloaded response is not a valid PDF document');
  }
  const blob = new Blob([bytes], { type: 'application/pdf' });
  return { blob, byteSize: bytes.byteLength };
}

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
    'public/exports/Presentation-Summary-EN.md': buildSummaryMarkdown('en'),
    'public/exports/Presentation-Summary-FA.md': buildSummaryMarkdown('fa'),
    'public/exports/Presentation-Transcription-EN.md': buildTranscriptionMarkdown('en'),
    'public/exports/Presentation-Transcription-FA.md': buildTranscriptionMarkdown('fa'),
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
  let totalFileCount = sortedPaths.length;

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

  // Embed verified binary PDF exports so Docker and GitHub Pages builds include working PDFs
  ensureDir('public/exports');
  await Promise.all(
    PDF_EXPORT_FILENAMES.map(async (filename) => {
      try {
        const res = await fetch(`./exports/${filename}`, {
          credentials: 'same-origin',
          cache: 'no-store',
        });
        if (!res.ok) return;
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (!isValidPdfBytes(bytes)) return;
        rootFolder.file(`public/exports/${filename}`, bytes, {
          binary: true,
          unixPermissions: 0o100644,
          compression: 'STORE',
        });
        totalFileCount += 1;
      } catch {
        // Skip if unavailable in a non-browser test environment
      }
    })
  );

  const blob = await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/zip',
    platform: 'UNIX',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  return {
    blob,
    fileCount: totalFileCount,
    byteSize: blob.size,
  };
}

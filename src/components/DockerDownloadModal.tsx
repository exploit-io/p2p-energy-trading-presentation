import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, FileCode2, Package, X } from 'lucide-react';
import dockerfileRaw from '../../Dockerfile?raw';
import dockerComposeRaw from '../../docker-compose.yml?raw';
import nginxConfRaw from '../../nginx.conf?raw';
import dockerignoreRaw from '../../.dockerignore?raw';
import readmeRaw from '../../README.md?raw';
import deployPagesWorkflowRaw from '../../.github/workflows/deploy-pages.yml?raw';
import projectBundleRaw from '../utils/projectBundle.ts?raw';
import { buildProjectZipBlob } from '../utils/projectBundle';

interface DockerDownloadModalProps {
  onClose: () => void;
}

interface DockerFileEntry {
  id: string;
  filename: string;
  description: string;
  content: string;
}

const DOCKER_FILES: DockerFileEntry[] = [
  {
    id: 'dockerfile',
    filename: 'Dockerfile',
    description: 'Multi-stage Node 22 build + lightweight Nginx 1.27 Alpine production image',
    content: dockerfileRaw,
  },
  {
    id: 'compose',
    filename: 'docker-compose.yml',
    description: 'One-command container build & port 3000 mapping',
    content: dockerComposeRaw,
  },
  {
    id: 'nginx',
    filename: 'nginx.conf',
    description: 'SPA fallback routing, gzip compression, and immutable asset caching',
    content: nginxConfRaw,
  },
  {
    id: 'dockerignore',
    filename: '.dockerignore',
    description: 'Excludes node_modules, dist, logs, and temporary files from build context',
    content: dockerignoreRaw,
  },
  {
    id: 'gh-pages',
    filename: 'deploy-pages.yml',
    description: 'GitHub Actions workflow (.github/workflows/deploy-pages.yml) to auto-deploy slides to GitHub Pages',
    content: deployPagesWorkflowRaw,
  },
  {
    id: 'readme',
    filename: 'README.md',
    description: 'Quick-start guide for GitHub Pages Actions, Docker Compose, plain Docker, and local dev',
    content: readmeRaw,
  },
];

function triggerBlobDownload(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function triggerTextDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(filename, blob);
}

export const DockerDownloadModal: React.FC<DockerDownloadModalProps> = ({ onClose }) => {
  const [selectedId, setSelectedId] = useState<string>('dockerfile');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [zipStatus, setZipStatus] = useState<'idle' | 'building' | 'done' | 'error'>('idle');
  const [zipSummary, setZipSummary] = useState<string>('');

  const selectedFile = DOCKER_FILES.find((f) => f.id === selectedId) ?? DOCKER_FILES[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard API may be restricted in some iframe contexts
    }
  };

  const handleDownloadFullZip = async () => {
    try {
      setZipStatus('building');
      const { blob, fileCount, byteSize } = await buildProjectZipBlob({
        'src/utils/projectBundle.ts': projectBundleRaw,
      });
      triggerBlobDownload('p2p-energy-deck-docker.zip', blob);
      const kb = Math.max(1, Math.round(byteSize / 1024));
      setZipSummary(`${fileCount} files · ${kb} KB`);
      setZipStatus('done');
    } catch {
      setZipStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="docker-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-700 mb-0.5">
              Docker &amp; GitHub Pages Deployment Bundle
            </p>
            <h2 id="docker-modal-title" className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
              Download &amp; Deploy Presentation Files
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Primary Full-Archive Download Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 bg-slate-900 text-white rounded-lg shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                  Complete Project Archive (.zip)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Includes all 22 interactive slides, <span className="font-mono">.github/workflows/deploy-pages.yml</span> for GitHub Pages,{' '}
                  <span className="font-mono">Dockerfile</span>, <span className="font-mono">docker-compose.yml</span>, and <span className="font-mono">nginx.conf</span>.
                </p>
                {zipStatus === 'done' && (
                  <p data-testid="zip-download-status" className="text-xs font-medium text-emerald-700 mt-1.5">
                    ZIP archive generated and download started ({zipSummary}).
                  </p>
                )}
                {zipStatus === 'error' && (
                  <p data-testid="zip-download-status" className="text-xs font-medium text-rose-700 mt-1.5">
                    Could not build ZIP archive in browser. Try downloading individual files below.
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadFullZip}
              disabled={zipStatus === 'building'}
              data-testid="download-zip-button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>
                {zipStatus === 'building'
                  ? 'Building ZIP...'
                  : zipStatus === 'done'
                  ? 'Download ZIP Again'
                  : 'Download Full Project (.zip)'}
              </span>
            </button>
          </div>

          {/* Quick-Start Run Command */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-1">Run locally after unzipping (serves at http://localhost:3000)</p>
              <code className="font-mono text-xs sm:text-sm text-slate-900 block truncate">
                cd p2p-energy-deck &amp;&amp; docker compose up --build -d
              </code>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('cmd', 'cd p2p-energy-deck && docker compose up --build -d')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {copiedKey === 'cmd' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'cmd' ? 'Copied' : 'Copy Command'}</span>
            </button>
          </div>

          {/* Individual Docker File Inspector & Downloader */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="Docker configuration files">
                {DOCKER_FILES.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    role="tab"
                    aria-selected={file.id === selectedFile.id}
                    onClick={() => setSelectedId(file.id)}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                      file.id === selectedFile.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {file.filename}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(selectedFile.id, selectedFile.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  {copiedKey === selectedFile.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === selectedFile.id ? 'Copied' : 'Copy File'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerTextDownload(selectedFile.filename, selectedFile.content)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Download {selectedFile.filename}</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500 mb-2">{selectedFile.description}</p>
            <pre
              data-testid="docker-file-preview"
              className="bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed p-4 rounded-xl overflow-x-auto max-h-60"
            >
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

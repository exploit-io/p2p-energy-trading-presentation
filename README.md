# ⚡ Location-Aware P2P Energy Trading — Interactive Deck

🔗 **Live slides:** https://exploit-io.github.io/p2p-energy-trading-presentation/
📦 **Repo:** https://github.com/exploit-io/p2p-energy-trading-presentation

A 22-slide interactive presentation on **Khorasany, Dorri, Razzaghi & Jurdak (2021)** — *Lightweight Blockchain Framework for Location-Aware Peer-to-Peer Energy Trading* (IJEPES, Vol. 127). 📄🛰️

## 🚀 Run Locally

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
```

## 🐳 Docker

```bash
docker compose up --build -d   # http://localhost:3000
docker compose down
```

## 🌍 Deploy

Every push to `main` triggers `.github/workflows/deploy-pages.yml`, which builds with Vite and publishes to **GitHub Pages** via GitHub Actions. 🚢

> Make sure **Settings → Pages → Source** is set to **GitHub Actions**. ✅

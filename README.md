# ⚡ Location-Aware P2P Energy Trading — Interactive Deck

🔗 **Live slides:** https://exploit-io.github.io/p2p-energy-trading-presentation/

A 22-slide interactive presentation on **Khorasany, Dorri, Razzaghi & Jurdak (2021)** — *Lightweight Blockchain Framework for Location-Aware Peer-to-Peer Energy Trading* (IJEPES, Vol. 127). 📄🛰️

## 📦 Build

```bash
npm install --legacy-peer-deps   # install dependencies
npm run build                    # build static bundle into dist/
npm run preview                  # preview the production build
```

## 🐳 Docker

```bash
docker compose up --build -d     # http://localhost:3000
docker compose down
```

## 🧑‍💻 Development

```bash
npm run dev                      # http://localhost:3000
```

## 🚀 Deploy

Every push to `main` runs `.github/workflows/deploy-pages.yml`, building with Vite and publishing to **GitHub Pages**.

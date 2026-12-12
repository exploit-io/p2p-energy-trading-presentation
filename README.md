# Location-Aware P2P Energy Trading — Interactive Presentation Deck

An interactive 22-slide academic presentation explaining **Khorasany, Dorri, Razzaghi, & Jurdak (2021)**, *Lightweight Blockchain Framework for Location-Aware Peer-to-Peer Energy Trading* (IJEPES, Vol. 127).

## Deploy to GitHub Pages (GitHub Actions)

This repository includes `.github/workflows/deploy-pages.yml` ready for automatic deployment:

1. Push the extracted project folder to a GitHub repository (`main` or `master` branch):
   ```bash
   cd p2p-energy-deck
   git init && git add . && git commit -m "Deploy P2P energy trading slides"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The **Deploy Presentation Slides to GitHub Pages** workflow runs automatically and publishes your live slide deck URL.

## Run with Docker Compose

```bash
docker compose up --build -d
```

Then open **http://localhost:3000** in your browser. To stop the container:

```bash
docker compose down
```

## Run with Plain Docker

```bash
docker build -t p2p-energy-deck .
docker run -d --name p2p-energy-deck -p 3000:80 p2p-energy-deck
```

## Local Development (Without Docker)

```bash
npm install --legacy-peer-deps
npm run dev
```

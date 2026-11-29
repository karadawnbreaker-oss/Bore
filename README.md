# Bore — The Boredom Machine

Six interactive toys and a permanent ledger that runs entirely in your browser:

* **Flow Field** — generative paint studio (Perlin noise field)
* **Beat Machine** — 16-step drum machine, all sounds synthesised live
* **Gravity Well** — orbital sandbox; your cursor is a planet
* **Reflex Arcade** — 30-second reflex test
* **The Oracle** — decision-removal engine and plan
* **Life Organ** — cellular automaton sweep sequencer that sings
* **The Ledger** — stats, badges, gallery, daily dares and machine log

## Offline executable

Everything is client-side — no backend, no API calls, no external CDN resources.
Fonts use system font stacks, and the build bundles the whole app into a **single
self-contained HTML file**:

```sh
npm install
npm run build   # -> dist/index.html
```

Open `dist/index.html` in any browser — it works completely offline, with no
network connection. Your ledger, gallery, plan and stats persist in the
browser's localStorage.

Built with React 19, Vite, Tailwind CSS and the Web Audio API.

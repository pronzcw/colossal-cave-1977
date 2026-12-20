# Colossal Cave Adventure (1977 · 350-Point Classic)

[简体中文](./README.md) | **English**

[![Play Online](https://img.shields.io/badge/Play%20Online-GitHub%20Pages-2ea44f?style=flat-square)](https://pronzcw.github.io/colossal-cave-1977/)
[![Edition](https://img.shields.io/badge/1977%20Classic-350%20Points-blue?style=flat-square)](#350-point-scoring-breakdown)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero-brightgreen?style=flat-square)](#quick-start-local)
[![License](https://img.shields.io/badge/License-Apache%202.0-orange?style=flat-square)](./LICENSE)

> A faithful, zero-dependency, bilingual (**Chinese / English**) retro CRT & Teletype web edition of the landmark 1977 **350-point** *Colossal Cave Adventure* by **Will Crowther** and **Don Woods** — the game that gave birth to interactive fiction, adventure games, and virtual worlds.
>
> Inspired by GCORES (*机核*) *Game Empire* Season 3 Vol.1: *"Virtual Worlds (Part 1): 300-Million-Year-Old Limestone and Modern Video Games"* (**presented by Chongqing / 重轻主讲**).

### ▶ Play Immediately in Your Browser

**https://pronzcw.github.io/colossal-cave-1977/**

Works on both desktop and mobile browsers (zero download, zero installation, local browser save slots).

---

## Key Features

1. **100% Faithful 1977 Crowther & Woods 350-Point Edition**
   - Driven directly by the canonical public-domain 1977 `advent.dat` dataset and PDP-10 Fortran rules.
   - All **140 classic rooms & travel table conditions**, all **55 objects** (including all **15 classic treasures**), all **199 original messages**, all **285 vocabulary entries**, and all **9 Adventurer class ratings** (up to `ADVENTURER GRANDMASTER`).
   - All iconic puzzles & NPCs intact: bird/rod/snake, crystal bridge, Twopit beanstalk, oil & rusty door, giant clam & pearl, Ming vase & velvet pillow, bare-handed dragon, troll bridge & `FEE FIE FOE FOO`, cave bear & golden chain, 5 knife-throwing dwarves, treasure-stealing pirate & All-Alike Maze chest, Plover/Dark-Room emerald puzzle, lamp battery & vending machine, Witt's End *Spelunker Today* +1 bonus, cave closing, and the Repository `BLAST` endgame.
   - Verified end-to-end by an automated **350/350 Grandmaster walkthrough test suite**.

2. **Seamless Bilingual Experience (ZH / EN / Side-by-Side)**
   - Switch between **简体中文**, **English (1977 Original)**, and **Bilingual** at any time — the entire terminal transcript re-renders retroactively on the fly.
   - Spoiler-free Chinese translation that strictly preserves the 1977 blind-exploration experience.
   - Supports authentic 1977 English commands (including classic 5-character truncation & shorthands like `N/S/E/W/U/D/L/INV/SCORE/SAVE/LOAD`), natural Chinese commands (e.g., `进建筑`, `拿提灯`, `开灯`, `解锁铁栅栏`), and mixed bilingual input.

3. **Authentic 1977 Terminal Aesthetics + Optional Modern Assistant**
   - Three vintage display themes: **P39 Phosphor Green CRT**, **P3 Amber CRT**, and **LA36 Teletype Tractor-Feed Paper**, plus optional synthesized teletype key-click audio.
   - Command history (`↑` / `↓`), neutral `Tab` autocomplete, multi-slot `localStorage` save/load, transcript `.txt` export, and mobile WebView keyboard/touch support.
   - **Modern Assistant Drawer is collapsed by default** to preserve the authentic 1977 experience. Press `F2` (or click **ASSISTANT**) to toggle live score/350, lamp battery meter, inventory, an interactive **fog-of-war auto-discovered SVG topology map**, 15-treasure tracker, and an explicitly labeled optional spoiler hint (zero score penalty).

---

## Quick Start (Local)

Zero external dependencies (`npm install` is not required; requires Node.js 18+ only for local server / CLI / tests):

```bash
# Start local retro web server (opens http://127.0.0.1:1977/ automatically)
npm start

# Or on Windows: double-click start.bat

# Play directly in your terminal (CLI mode)
npm run cli              # Default Chinese
node play-cli.mjs --en   # Original 1977 English
node play-cli.mjs --bilingual

# Run the automated 350/350 Grandmaster verification suite
npm test
```

---

## 350-Point Scoring Breakdown

| Category | Max Points | Notes |
| :--- | :---: | :--- |
| Base score | 2 | Awarded automatically |
| 15 Classic Treasures | 218 | +2 on discovery; +10 / +12 / +14 when safely left in the Brick Building |
| Survival (0 deaths) | 30 | 3 lives; −10 per death |
| Completion bonus | 4 | Awarded when finishing without quitting |
| Getting well into the cave | 25 | Reaching Hall of Mists or deeper |
| Cave closing | 25 | Triggered underground after locating all 15 treasures |
| Repository endgame | 45 | Perfect `BLAST` solution in the closed Repository |
| Witt's End bonus | 1 | Leaving *"Spelunker Today"* at Witt's End |
| Hint penalties | 0 | Answer `N` to initial instructions (−5) and decline scored hints for 350/350 |
| **Total** | **350** | **`ADVENTURER GRANDMASTER`** |

---

## Project Structure

```text
colossal-cave-1977/
├── index.html                # Static web entry point (subpath-safe for GitHub Pages)
├── .nojekyll                 # Bypass Jekyll on GitHub Pages
├── start.bat                 # Windows one-click local launcher
├── server.js                 # Zero-dependency local HTTP server (port 1977)
├── play-cli.mjs              # Pure command-line interface (CLI) launcher
├── public/
│   ├── style.css             # Green CRT / Amber CRT / Teletype paper themes & mobile CSS
│   └── app.js                # Terminal UI, save/load manager, interactive SVG map & SFX
├── src/
│   ├── data/
│   │   ├── advent-data.js    # Canonical 1977 public-domain advent.dat dataset
│   │   └── zh-cn.js          # Complete spoiler-free Chinese localization (140 rooms / 55 objects / 199 messages)
│   └── engine/
│       ├── rng.js            # Seedable deterministic PRNG (for reproducible tests & saves)
│       ├── game.js           # Faithful 1977 350-point core game engine
│       ├── parser.js         # Bilingual EN/ZH parser & 3-mode structured renderer
│       └── hints-modern.js   # Optional zero-penalty hints for the assistant drawer
└── tests/
    └── walkthrough-350.mjs   # Full 350/350 walkthrough + fidelity + bilingual + save/load + subpath HTTP tests
```

---

## Credits & License

This is a free, open-source, non-commercial historical tribute, unaffiliated with any modern commercial remake.

- **Original 1977 Game & Data (Public Domain)**: Originally created by **Will Crowther** (1976) and expanded to the classic 350-point edition by **Don Woods** (1977). The canonical `advent.dat` dataset and original English texts are in the Public Domain.
- **Canonical Engine Reference (Apache-2.0)**: The JavaScript engine logic (`src/engine/game.js`) was ported with reference to **Brandon Rhodes**'s faithful Python port of the 1977 PDP-10 Fortran implementation: [`brandon-rhodes/python-adventure`](https://github.com/brandon-rhodes/python-adventure) (Copyright 2010–2015 Brandon Rhodes, Apache License 2.0).
- **Inspiration**: GCORES (*机核*) *Game Empire* Season 3 Vol.1 — *"Virtual Worlds (Part 1): 300-Million-Year-Old Limestone and Modern Video Games"* (**presented by Chongqing / 重轻主讲**).
- **License**: Code and Chinese localization in this repository are licensed under the [Apache License 2.0](./LICENSE).

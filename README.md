<p align="center">
  <img src="images/icon.png" width="96" alt="Chimney Express icon">
</p>

<h1 align="center">Chimney Express: Before the Bells · Website</h1>

<p align="center">
  The public website of <b>Chimney Express: Before the Bells</b>, a Christmas platformer for the whole family.<br>
  Deliver every present down the right chimney before the church bells ring in Christmas morning.
</p>

<p align="center">
  <a href="https://catapoem.github.io/chimney-express-site/"><b>Live site</b></a> ·
  <a href="https://catapoem.github.io/chimney-express-site/tech.html">How it is made</a> ·
  <a href="https://catapoem.github.io/chimney-express-site/privacy.html">Privacy Policy</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/SVG-FFB13B?logo=svg&logoColor=black" alt="SVG">
  <img src="https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <img src="images/feature-graphic.png" width="720" alt="The elf in front of a big Christmas tree on a snowy town square at night">
</p>

---

## About the game

It is Christmas Eve, and Santa needs help. The elf runs across the roofs of real towns with a sack full of
presents. Every house wishes for something different: find the right box, drop it down the right chimney, and
don't wake the families.

- **70 maps in 29 towns** across Austria, Romania and Italy (Vienna, Hallstatt, Bucharest, Brașov, Florence, Naples, Assisi …)
- **Real places**: cathedrals, town halls, castles, Christmas markets and Ferris wheels, drawn after the real buildings
- **Local customs**: the Krampus, the Romanian goat dancers and carollers, La Befana, the Three Kings and more
- **Family friendly**: no ads, no in-app purchases, no account needed
- **Four languages**: English, German, Italian and Romanian

**Status:** coming soon to Google Play for Android.

| Vienna · Prater | Bolzano · Gift tree | Florence · Duomo |
| :---: | :---: | :---: |
| <img src="images/02-wien-prater.png" width="260" alt="Prater, Vienna"> | <img src="images/03-bozen-tree.png" width="260" alt="Gift tree, Bolzano"> | <img src="images/04-firenze-duomo.png" width="260" alt="Duomo, Florence"> |

---

## Tech stack

### This website

A small static site with **no build step, no framework, no outside fonts and no trackers**. It is served as-is by
GitHub Pages.

| Language | Share | Used for |
| --- | ---: | --- |
| HTML | ~87% | The three pages (the privacy page holds the policy in four languages, plus a tiny inline script that picks the language) |
| SVG | ~8% | The favicon, drawn by hand |
| CSS | ~5% | One shared stylesheet with the game's night-sky colors |

> The **Languages** bar on the right of the GitHub repository page shows these percentages live. GitHub works them
> out from the size of the files, and [`.gitattributes`](.gitattributes) tells it which files to count
> (pictures and this README are left out).

### The game (private repository)

The game itself is a web game wrapped as an Android app. Everything you see and hear is made in code.

| Technology | Role |
| --- | --- |
| ![Phaser](https://img.shields.io/badge/Phaser%204-8B5CF6?logoColor=white) | Game engine: camera, GPU drawing, scenes, input |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) | The whole game, from the rules to the menus |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) | Build and dev server (also on a phone in the same Wi-Fi) |
| ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) | 80+ test files: every jump works, every present is reachable, every text fits |
| ![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?logo=capacitor&logoColor=white) | Turns the web game into the Android app |
| ![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white) | Optional save code and leaderboards (EU database, no names or emails) |
| Canvas 2D API | Every landmark, sky and backdrop is drawn in code, then baked into a picture |
| Web Audio API | The Christmas songs are written as notes and played by small instruments built in code |

More detail on the [How it is made](https://catapoem.github.io/chimney-express-site/tech.html) page.

---

## Project structure

```
chimney-express-site/
├── index.html        # Home page
├── tech.html         # How the game is made
├── privacy.html      # Privacy policy (EN / DE / IT / RO), linked from Google Play
├── style.css         # Shared styles for all pages
├── favicon.svg       # Site icon
├── images/           # App icon, feature graphic and screenshots
├── .nojekyll         # Tells GitHub Pages to serve the files as they are
└── .gitattributes    # Line endings and the GitHub language bar
```

## Run it locally

There is nothing to install. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deployment

Every push to `main` is published by **GitHub Pages** (Settings → Pages → Deploy from branch `main`, folder `/`).

## Updating the privacy policy

`privacy.html` is a copy of `public/privacy.html` in the game's private repository. Change it in the game first,
then copy it here, and keep the "← Chimney Express" line at the top.

---

<p align="center">© 2026 CMP Games</p>

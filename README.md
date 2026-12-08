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
  <img src="https://img.shields.io/badge/TypeScript-~93%25-3178C6?logo=typescript&logoColor=white" alt="TypeScript ~93%">
  <img src="https://img.shields.io/badge/Phaser-4-8B5CF6" alt="Phaser 4">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white" alt="Vitest">
  <img src="https://img.shields.io/badge/Capacitor-119EFF?logo=capacitor&logoColor=white" alt="Capacitor">
  <img src="https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white" alt="Android">
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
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

The project is made of two repositories: the **game** (private) and this **website** (public).

### Languages: the game

The game is a web game written in TypeScript and wrapped as an Android app. Everything you see and hear is made in
code: no picture files for the towns, no recorded music.

| Language / tool | Share | Used for |
| --- | ---: | --- |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) game | **~79%** | Everything in the game: rules, drawing, sound, menus |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) tests ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) | ~14% | The 82 test files that check the rules |
| ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) | ~5% | The translation tables and the script that makes the language files |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) | ~2% | Menus, HUD, settings, the privacy page |
| ![SQL](https://img.shields.io/badge/SQL-4169E1?logo=postgresql&logoColor=white) ![Edge Function](https://img.shields.io/badge/Edge%20Function-3FCF8E?logo=supabase&logoColor=white) | < 1% | Save codes and leaderboards on the server |
| ![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white) | ~0.1% | Android: full screen and Play Integrity (Capacitor does the rest) |

### Inside the game's TypeScript

| Part | Share of the game code | What's in it |
| --- | ---: | --- |
| Drawing the world (`src/art`, Canvas 2D) | **~50%** | Every landmark, house, backdrop, present and character, drawn in code |
| Game rules (`src/logic`, plain TypeScript) | ~31% | Maps as data, jumping, wind, snow, fog, the customs of each town, save, leaderboards |
| Scenes (`src/scenes`, Phaser 4) | ~14% | What moves on screen every frame, lights, snow, sounds per event |
| Sound (`src/audio`, Web Audio) | ~2% | Songs, instruments, bells, wind, Santa's voice |
| Menus and HUD (`src/ui`) | ~2% | Start screen, settings, save code, ornament trees, leaderboards |
| Startup (`src/main.ts`, i18n) | ~1% | Starting the game, languages |

Half of the game is drawing: the towns are made by hand in code, landmark by landmark. Phaser is the engine
underneath, but most of the code is the game's own content and rules. Vite and Capacitor are build and packaging
tools, so they add almost no code of their own.

<sub>Approximate shares, measured from the size of the project's own source files, without libraries and without the
generated language files.</sub>

### Frameworks, tools and services

| Technology | Role |
| --- | --- |
| ![Phaser](https://img.shields.io/badge/Phaser%204-8B5CF6) | Game engine: camera, GPU drawing, scenes, input |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) | Build and dev server (also runs on a phone in the same Wi-Fi) |
| ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) | Tests for the rules: every jump works with a full sack, every present is reachable, every text fits |
| ![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?logo=capacitor&logoColor=white) | Turns the web game into the Android app: full screen, Back button, pause in the background |
| ![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white) | Target platform, released on Google Play |
| ![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white) | Optional save code and leaderboards, with an Edge Function that checks scores (EU database, no names or emails) |
| Canvas 2D API | Every landmark, sky and backdrop is drawn in code after the real buildings, then baked into a picture |
| Web Audio API | The Christmas songs are written as notes and played by small instruments built in code |
| ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white) | Hosts this website |

More detail on the [How it is made](https://catapoem.github.io/chimney-express-site/tech.html) page.

### Languages: this website

A small static site with **no build step, no framework, no outside fonts and no trackers**.

| Language | Share | Used for |
| --- | ---: | --- |
| HTML | ~87% | The three pages (the privacy page holds the policy in four languages, plus a tiny inline script that picks the language) |
| SVG | ~8% | The favicon, drawn by hand |
| CSS | ~5% | One shared stylesheet with the game's night-sky colors |

> **Why GitHub's bar for this repo shows only HTML, SVG and CSS:** GitHub can only count the files in this
> repository, and the TypeScript of the game lives in the private game repository. The tables above show the
> whole project.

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

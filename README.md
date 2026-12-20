# Table Aids — board game setup, teach & FAQ

A small, installable web app for game night: one page per game with **Setup**, **How to play**,
a searchable **FAQ** and a **Quick ref** tab with a tool for that game. Built for an iPad on a
crowded table. It works offline after one visit.

Unofficial and player-made throughout. Each game's official rulebook wins any disagreement.

## What's in it

- **Landing page:** filter games by player count and play time, search *every* game's FAQ at
  once, and jump back to the game and tab you had open last.
- **Setup:** tappable checklists (saved on the device, with progress and reset) and parallel
  setup lanes so the whole table builds the game at once. Player-count tables and a teardown tip.
- **How to play:** a 60-second overview (goal / your turn / game end), then a teach script.
  Speech-bubble lines are read aloud; italic lines are notes for the teacher. Ends with a short
  "don't teach yet" list.
- **FAQ:** search with a few words in any order, filter by topic, and matches are highlighted.
  The landing page search links straight into each game's FAQ with the search pre-filled.
- **Quick ref:** turn order, the rules that break games, and one tool per game:
  a Winter tracker (Forest Shuffle), a Loan ledger (World Wonders), a corner-check calculator
  (Heat), an Event Phase caller (Nemesis: Lockdown), a bid-ceiling counter (Skull), a race
  tracker (Magical Athlete), a round counter (Faraway), a keys/artifact tracker (Sub Terra II),
  a finish-line counter (Long Shot), a three-roll counter (King of Tokyo), and an end-game
  scoring calculator plus harvest tracker (Agricola).
- **Keep screen awake:** the cup icon in the top bar stops the screen sleeping mid-game
  (on browsers that support the Screen Wake Lock API).
- Dark and light themes; on phones, a bottom tab bar; keyboard shortcut `/` to search.

## Games covered

| Game | Publisher | Players |
|---|---|---|
| Forest Shuffle | Lookout Games | 2–5 |
| World Wonders | Arcane Wonders | 1–5 |
| Heat: Pedal to the Metal | Days of Wonder | 1–6 |
| Nemesis: Lockdown | Awaken Realms | 1–5 |
| Skull | Lui-même · Space Cowboys | 3–6 |
| Magical Athlete | CMYK Games | 2–6 |
| Faraway | Catch Up Games | 2–6 |
| Sub Terra II: Inferno's Edge | Inside the Box | 1–6 |
| Long Shot: The Dice Game | Perplext | 1–8 |
| King of Tokyo: Monster Box | IELLO | 2–6 |
| Agricola: Special Edition | Lookout Games | 1–4 |

## Files

No build step. Upload the whole folder as-is.

```
├── index.html              landing page
├── <game>.html             one page per game (11)
├── data/<game>.js          each game's FAQ
├── assets/
│   ├── app.css             the shared design system (all pages)
│   ├── app.js              shared behaviour: tabs, FAQ search, checklists, tools, offline
│   ├── art/<game>.svg      cover art used on the landing page and game pages
│   └── icon*.png / .svg    app icons
├── manifest.webmanifest    makes it installable
├── sw.js                   service worker — offline support
├── CHANGELOG.md            what changed, including every rules correction
└── README.md
```

Don't rename files — pages link to each other, and `sw.js` lists them by name.

## Hosting on GitHub Pages

1. Put everything in the repository, keeping the `assets/` and `data/` folders. GitHub's web
   uploader accepts a folder dragged in whole.
2. **Settings → Pages:** source = your branch (usually `main`), folder = `/ (root)`. Save.
3. A minute later the site is live at `https://<user>.github.io/<repo>/`.

Always share the GitHub Pages URL, never a link to a file in the repo — those show HTML source.

## Offline and updates

The service worker (`sw.js`) saves every page on the first visit. After that the app opens with
no connection — on the iPad, add it via Safari → Share → **Add to Home Screen** and it launches
full screen like a native app.

**When you edit anything, bump `VERSION` at the top of `sw.js`.** Devices show the cached
copy straight away and pick up the new one in the background, so the change appears on the
next launch.

Opening `index.html` straight from the Files app still works (copy the whole folder, not just
the HTML), but offline caching and the screen-awake button need the hosted version.

## Editing content

**FAQ:** each game's questions live in `data/<game>.js`:

```js
TableAids.faq("skull", [
  { c: "Category name", items: [
    { q: "The question",
      r: "The one-line ruling shown in the coloured box",
      a: "<p>The longer explanation, as HTML.</p>" }
  ]}
]);
```

**Everything else** (setup lanes, teach script, quick reference) is plain HTML in the game's page,
built from the components listed at the top of `assets/app.css`. `skull.html` is the cleanest
example of every part.

**Colours:** each page themes itself with one line in its `<head>`:

```html
<style>:root{--hue:350;--accent-d:#e25d6f;--accent-l:#b02a3d}</style>
```

`--hue` tints the backgrounds and text, `--accent-d` / `--accent-l` are the accent colours for the
dark and light themes. Everything else is derived.

**Tools:** simple counters use `TableAids.stepper(...)` (documented in `assets/app.js`) and
remember their value on the device until reset.

## Sources

Rulings are drawn from the publishers' own material:

- **Forest Shuffle** — Lookout Games English rulebook (rev. 260209) and the publisher FAQ.
- **World Wonders** — Arcane Wonders English rulebook (rev. 1).
- **Heat: Pedal to the Metal** — Days of Wonder Rules booklet, plus the Advanced Play and
  Championship booklet (Advanced Rules v1.1).
- **Nemesis: Lockdown** — Awaken Realms English rulebook and official Lockdown FAQ (25 March 2022).
- **Skull** — Lui-même / Space Cowboys English rules (Skull & Roses).
- **Magical Athlete** — CMYK Games English rulebook (2025 edition, updated by Richard Garfield).
- **Faraway** — Catch Up Games English rulebook.
- **Sub Terra II: Inferno's Edge** — Inside the Box rulebook and scenario sheets, plus the Typhaon
  Wakes expansion. Scenario-specific values are left to the rulebook rather than fixed on the page.
- **Long Shot: The Dice Game** — Perplext English rulebook. Horse powers and payout odds depend on
  which horse sets are in play, so they're described in general.
- **King of Tokyo: Monster Box** — IELLO rulebooks for the base game (2nd edition), Power Up!
  (Evolutions) and the Halloween pack (Costumes). Card wording beats the page summaries.

Anything that couldn't be confirmed from an official source is flagged on the page with a dashed
**Unverified** box rather than stated as fact. See `CHANGELOG.md` for every ruling that changed
in the 2026 revision.

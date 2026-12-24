# Changelog

## 2026-12-25 — Critter Kitchen

Source checked: the official English rulebook PDF from Cardboard Alchemy (24 pages, © 2024). Base game only.

**New page, in English and Thai**
- A numbered picture of the finished 3-player table, 9 step-by-step pictures, and two small pictures for picking order and leftovers. All are original drawings.
- Quick ref has a round helper, a challenge meal star calculator and a final score calculator. The FAQ has 41 entries.

**Please verify**
- The Mouse critic's exact card text was too small to read in the rulebook, so the page sends you to the card.
- Playing time (about 60 minutes, about 90 for a first game) comes from shops and a review, not the rulebook.
- Solo mode is only summarised. The page links to pages 19–22 of the rulebook.

## 2026-12 — Modernised site and rules audit

### Site
- **Shared design system:** every page now uses one stylesheet (`assets/app.css`), one script (`assets/app.js`), FAQ data in `data/<game>.js` and cover art in `assets/art/<game>.svg`. `skull.html` is the reference page.
- **Offline and installable:** a service worker (`sw.js`) and `manifest.webmanifest` let the site work offline after one visit and install to the home screen. Bump `VERSION` in `sw.js` after every edit.
- **Landing page:** filter games by player count and play time, search every game's FAQ at once, and jump back to the game and tab you last had open.
- **Keep screen awake:** the cup icon in the top bar keeps the screen on, on browsers that support the Screen Wake Lock API.
- **FAQ search:** type a few words in any order, filter by topic, and see matches highlighted. Press `/` to search. Searches from the landing page open with the box pre-filled.
- **Saved state:** setup checklists, with progress and reset, and each game's Quick ref tool are now kept on the device until you reset them.
- **Consistent pages:** each game has a 60-second overview, a teach script with a time pill, parallel setup lanes, and dashed **Unverified** boxes for unconfirmed claims. There are dark and light themes and a bottom tab bar on phones.
- **New games:** Agricola: Special Edition, Unfathomable, and Dune: Imperium – Uprising.
- **Thai pages:** Agricola, Unfathomable, Nemesis: Lockdown and Dune: Imperium – Uprising have a ไทย button.
- **Setup pictures:** Unfathomable and Dune show the finished table and each setup step as simple drawings.
- **Nemesis: Lockdown deep revision:** a two-stage teach with a worked first round, FAQ grown from 55 to 68 entries, a reorganised Quick ref, and a new round counter.

### How to read the rules sections
**Corrected** means the page wording changed. Each item gives the new wording, the old wording in brackets, and the auditor's confidence. **Please verify** items were left unchanged or flagged Unverified and are worth checking against your rulebook.

Sources: World Wonders, Magical Athlete and Long Shot were checked against third-party transcriptions, plus a review for Long Shot, not publisher PDFs. Nemesis: Lockdown was checked against third-party copies of the publisher's rulebook and FAQ. King of Tokyo, Agricola, Unfathomable and Dune: Imperium – Uprising were checked against publisher PDFs. Forest Shuffle, Heat, Skull, Faraway and Sub Terra II name no external source.

### Forest Shuffle
Source checked: no external source named; the corrections are reasoned from the rules. The footer cites the Lookout rulebook (rev. 260209) and the publisher FAQ.

**Corrected**
- Split cards go on any tree of any species, but only on a side their split allows: top/bottom cards above or below, left/right cards beside (was: any open slot on any tree unless the card says otherwise) — high
- If the 3rd Winter card appears during a play, the game ends at once: cards already in forests score and only unresolved steps are lost (was: any card not fully placed and resolved doesn't count) — high on the logic
- Only card effects put cards in your Cave (e.g. Brown Bear, Raccoon), and each scores 1 point (was: certain cards let you tuck hand cards under it) — high
- Footer says "Base game only" and the expansions callout is gone (was: "expansions (Dartmoor, Exploration)"; Dartmoor is a standalone game) — high

**Please verify**
- Saplings are free to play and flip a card into the Clearing like a tree. Both are still flagged Unverified.
- Card counts: 158 = 66 trees + 48 top/bottom + 44 left/right, plus 14 reference cards and a "Clearing board".
- A tie is a shared win with no tiebreaker. Some edition may have a tiebreaker, such as most Cave cards.
- Resolve the effect first, then the bonus.
- Mushrooms score 0. Permanent effects start from your next turn and trigger only on your own plays.
- When you pay with a split card for a bonus, either half's tree symbol counts.
- Common Toad: "only scores when it's sharing". Check the exact scoring wording.
- The mulligan is removed, per the publisher FAQ.
- The rulebook step numbers (1–8) on the setup lanes.

**Also changed:** FAQ cut from 48 to 42 entries, with a new Tree Saplings category. The Winter tracker is now a saved 0–3 counter with a game-over banner and reset (it used to wrap back to 0).

### World Wonders
Source checked: a third-party transcription of the English rulebook (lehi-innovation.github.io) that quotes it directly. The AI summary page on the same site is wrong in places; don't use it.

**Corrected**
- Only Buildings and Monuments raise your Resource tracks; Roads and Towers don't (was: every tile and monument bought advances a track) — high
- One Loan at a time per player is a written rule (was: "in practice" one Loan, inferred) — high
- A Long Road or a set of Short Roads costs 1 Gold (was: "A Road tile (1 Gold)") — high
- Population rises when a Resource Marker reaches a Population symbol (was: "crosses a Population marker on its own scale"; wording fix only, rule unchanged) — high
- In the Loan ledger, each chip toggles between owing and not owing (was: cycled 0→1→2→3→0, which contradicted its hint) — high

**Please verify**
- The Building Tile stacks run out after exactly 10 rounds. The 10-round end is confirmed; the stacks running out at that point is not.
- No designer is named. Add one to the hero and footer if you know it.
- The footer's "rev. 1" came from the brief. The transcription shows no revision number.
- The ledger colours (Yellow, Red, Blue, Green, White) come from the rulebook example, not the component list. The hex values are approximate.
- New FAQ: Long Roads can cross water; Building Tiles and Towers can't ("must be placed on land").
- Pedestal buyers take 1st and 2nd position. This assumes the 1st Pedestal gives the 1st position.

**Also changed:** Loans and the end-of-round reset are now teach beats. FAQ cut from 46 to 41 entries, with 4 new entries based on the rulebook. The reset is its own 5-step list. The Loan ledger is saved, names who owes and has a New game reset.

### Heat: Pedal to the Metal
Source checked: no external source named; the corrections come from knowledge and from contradictions within the page.

**Corrected**
- You can Slipstream only beside another car or in the space directly behind one (was: "next to or behind" / "in a Space behind a car or cars") — high
- The starting deck is 12 Speed + 3 Upgrades + the board's Stress, usually 3 (was: always 12 Speed + 3 Stress + 3 Upgrades = 18) — high
- Engine Heat stays out of the deck, but the Starting Upgrade that is a Heat card goes in (was: Heat cards don't go in the deck at setup) — medium-high

**Please verify**
- Component counts: Heat 48, Stress 37, Upgrades 34 Regular / 62 Advanced, Weather 6, Road Conditions 12, Legends 10.
- Does Adrenaline's +1 space count towards speed for the corner check? The calculator hint leaves it out.
- The exact wording of "Cannot slipstream across the finish line".
- The rulebook suggests 1 lap on USA for a first race, with a handicap of "remove 1–2 Heat".
- Road Conditions: a sector-symbol token goes on the sector tent, otherwise on the corner tent. Championship cards share one back across 4 decks (Sponsorship / Upgrade / Event / Track).
- Cluttered hand: play what you can, make up the rest with Heat, the car doesn't move, drop to 1st gear, skip to step 9.
- Per-track Heat / Stress / lap values. These are still flagged Unverified.

**Also changed:** the teach is reordered so nothing is used before it's taught. FAQ cut from 46 to 42 entries. The corner-check calculator works as before, with an added Clear button and a hint to check each corner separately.

### Nemesis: Lockdown
Source checked: the English rulebook PDF and the official Lockdown FAQ (25.03.2022), both from third-party copies of the Awaken Realms files (cdn.1j1ju.com, gamers-hq.de). The Esoteric Order of Gamers v2 summary was used as a cross-check.

**Corrected**
- Event Phase, Fire step: a room with Fire and uncarried Eggs loses 1 Egg (was: Spore markers in Fire rooms are removed; Spores belong to the Chytrids expansion) — high
- The numbered Inventory holders go with the Help cards, by player number (was: part of the character kit; rulebook step 16) — high
- Room tiles II: "only some are drawn each game" (was: "you'll draw 6 at random"; the rulebook gives no count) — medium
- In melee, every miss gives you a Serious Wound (was: "most misses") — high
- The Alert Room peeks at 1 Neutral Pool token and lets you take it. The Archive peeks at any token except the Active one (was: both peek at the Neutral Pool and let you take it; official FAQ, rooms Q3) — high
- Power: with the Time token red side up, every threshold activates; blue side up, only thresholds with 2 Time-token symbols (was: also said "two of the four areas start in Darkness", which has been removed) — high
- Setup lanes now include the Contingency and Night Stalker Reference cards (step 15) and the 2-player rule of 2 Contingency tokens each (step 18) (was: missing) — high

**Please verify**
- Basic action costs: Move 1, Careful Move 2, Shoot 1, Melee 1, Pick up 1, Trade 1, Craft 1. Only Move and Shoot are confirmed; the table is flagged Unverified.
- Pick up, Trade, Craft and room actions are out of combat only. This is inferred from the rulebook layout and the EOG summary.
- Board side marker "red arrow, top-left" and Exit Room number 002. The board legend mentions "Room 001".
- The teach's paraphrase of the Alert Procedure, "roughly halving the time left". The rule: put the Alert token on the current Time slot ÷ 2, rounded down.
- Advantage die: which normal faces do its 2 new faces replace? The page lists only the extra results.

**Also changed:** see Site above. The Event Phase caller is saved and no longer wraps silently, and there is a new round counter.

### Skull
Source checked: no external source named.

**Corrected**
- If you flip your own skull, you choose which of your own discs to discard (was: you lose a disc at random) — high
- The Challenger takes their remaining discs back, so they know whether they lost their skull; only opponents don't (was: "nobody — including you — knows") — high
- Once the first bid is made, nobody can add discs; you can only raise or pass (was: implied, never stated) — high
- A bid equal to every disc on the table ends the bidding immediately (was: not stated) — high
- If the Challenger is eliminated, the owner of the skull that knocked them out starts the next round (was: not stated) — medium

**Please verify**
- Who starts the next round when the Challenger knocks themselves out with their own skull? Believed: they choose.

**Also changed:** a 60-second overview, a teach trimmed to 8 beats, and setup cut to one checklist and two lanes. The bid-ceiling counter is saved, shows "max bid N" and has a New round reset.

### Magical Athlete
Source checked: own knowledge plus a third-party copy of the 2025 CMYK rulebook and FAQ (rulespal.com), which quotes rulings by the designer, Richard Garfield. It is not the publisher's site; the medium-confidence items depend on it.

**Corrected**
- 2 players: rows of 8, 2 drafts, 8 racers each, 2 per race, 2 dice each (was: 4 revealed per draft, 8 total, 2 per race) — medium-high
- 3 players: the standard game is 4 racers each, 1 per race. The optional double-racer variant is a separate row: rows of 6, 4 drafts, rotating first pick, 8 racers, 2 per race (was: "6 · 8 total · 2 per race (variant)" shown as the 3-player rule) — medium-high
- The player whose racer finished farthest behind, or was eliminated first, goes first next race. Ties roll off. "Fewest points" now applies only in the 2-player variant (was: fewest points last race) — medium-high
- Powers are mandatory unless the card says you **can** use them (was: optional powers say "you may") — medium
- Everyone picks racers secretly and reveals them at the same time (was: "reveal simultaneously in turn order") — high
- Bronze 1-point chips come from stars on the Wild track, and some powers also give point chips (was: only some racer powers give bronze chips) — medium-high
- New FAQ: in a 2-player game, move both racers from the first turn. The designer ruled the rulebook's one-racer first turn wrong (was: not covered) — medium, designer ruling via a secondary source
- The teach line "your own racers never share a track" is removed (was: in a "Not applicable here" callout; true, but not needed) — no confidence given

**Please verify**
- Chip values: only bronze 1-point chips are confirmed. The checklist now just says "bronze (bonus points)", and "bronze 3-point" and "4 gold + 4 silver" are gone. Community values (gold 3/4/4/5, silver 1/2/2/3) are unconfirmed and not shown.
- The box has 36 racers (kept).
- A tie for farthest behind is settled by a roll-off. The rulebook has no explicit tiebreaker.
- In the variants, your own racer counts as an "other racer". This is inferred from the designer's Duelist ruling.
- Ages 6+ (publisher) or 8+ (some retailers). The page keeps 6+.
- Snake draft: the last player picks twice, then it goes back anticlockwise, and the 2nd draft starts left of the first drafter. How the first pick rotates over the 4 drafts in the 3-player variant is unconfirmed.

**Also changed:** FAQ grown from 14 to 23 entries, plus a glossary card of card terms. The race tracker is a saved 0–4 counter with Mild Mile / Wild Wilds labels and a hint for each race.

### Faraway
Source checked: no external source named; from knowledge.

**Corrected**
- Ties: the tied player with the lowest total of Region card numbers in their line wins, and "check your rulebook for anything beyond that" (was: lowest exploration time, then more cards left in hand, otherwise shared) — high for dropping the hand-size step (everyone ends with 2 cards), medium-high for the rest

**Please verify**
- Is the leftover river card discarded and a fresh river of players + 1 dealt? The page doesn't say.
- Do unchosen Sanctuaries go to the bottom of the Sanctuary deck, or to the discard?
- Do clues on Sanctuary cards count towards extra draws? The page says "every clue you have showing"; the old page said "in your line".
- New FAQ: a card whose requirement isn't met scores 0.
- "Low numbers act first" and the advanced draft variant are deliberately vague, with no card counts.

**Also changed:** the teach is cut from 8 to 7 beats and the FAQ has 15 entries (1 new). The round counter is a saved 0–8 counter with a final-round banner.

### Sub Terra II: Inferno's Edge (+ Typhaon Wakes)
Source checked: no external source named; from knowledge.

**Corrected**
- None. Every ruling was kept and only reworded. Scenario values (starting health, volcano track length, guardian and key counts) are left to the rulebook.

**Please verify**
- Each action beyond two costs 1 health. Is there a cap?
- Is it called the "danger die" or the "hazard die"? Is there one shared die, or one per player?
- After the Artifact is lifted, does everyone roll 2 dice a turn, and does the volcano track drop 2 per round?
- The volcano erupts on the next lava roll after the track reaches 0. After that, does lava spread to every adjacent tile on each lava roll?
- Can downed explorers crawl 1 step per turn, and how do teammates help them? Is "whole party wiped out" the exact loss condition?
- Is the Sanctum placed farthest from the Entrance once all Temple tiles are down? Is the Entrance a multi-space tile?
- To win, does only the Artifact carrier have to escape?
- Typhaon Wakes: are the guardian names right (volatile, ranged, eternal)? Does the eternal guardian keep going until every explorer has left? Does the Typhaon player use a hand of hazard cards instead of the die?
- Meta pills: 1–6 players, 60–90 min, ages 10+. No designer is credited.

**Also changed:** the teach is reordered to build to the eruption and escape. FAQ cut from 12 to 11 entries. The keys tracker is a saved 0–3 counter, and the new Artifact toggle shows a "two dice, twice as fast" warning.

### Long Shot: The Dice Game
Source checked: own knowledge plus a third-party rulebook transcription (rulespal.com) and the GeekDad review (May 2022). A fix was made only where both agreed or the rulebook was quoted word for word.

**Corrected**
- When the 3rd horse crosses the finish line, finish the current round, then score (was: the race ends the instant the 3rd horse crosses) — high
- Only the dice roll or an X link on a horse card, printed or added by a Jersey, can carry a horse across the finish. Concession bonuses and horse powers never do (was: "only a dice roll or a jersey link") — high
- The first player is whoever most recently made a bet (was: choose however you like, with the "biggest Seabiscuit tattoo" joke) — high
- You have 3 horseshoes; if you're stuck, spend your action erasing a used one to get it back (was: erase a horseshoe as a "mulligan", which read like a reroll) — high
- "The movement die (how far)", with no range given (was: 1–6; the solo board indexes only 1–3) — medium
- Each horse card shows its price, power and payout odds; favourites pay little and long shots pay a lot (was: #1 favourite on the inside with the shortest run, #8 on the outside with furthest to go) — medium-high
- "The box has more than one set" (was: an apple-core set, a gate set and the mini-expansion sets; the rulebook names the Horseshoe Set and Horse Head Set) — medium
- Starting card: mark its 4 concession X's, copy its 2 starting bets, then put it back in the box (was: "a few free concession coins and a couple of free starting bets") — high
- Scoring: a bet on a horse that never reached the no-bet line pays nothing, and end-of-game horse powers score (was: not mentioned) — high / medium
- Completing a concession line gives its bonus immediately: cash, Free Bet, Helmet or Jersey action, a free Market horse, or moving horses forward or back (was: "nudging horses") — high

**Please verify**
- Is the $3 cap per Bet action or a total per horse? The page says "$1, $2 or $3 per Bet action; a later bet on the same horse is added to the total".
- Tie-breaker: the owner of the higher-placed horse wins. GeekDad confirms this; the transcription says there's no multiplayer tie-breaker.
- Jersey X's go on the shared horse card and affect everyone. The FAQ follows the rulebook's "ANY horse on that Horse Card's Secondary Movement Bar".
- The page says "horseshoe"; the rulebook calls them "Wild Numbers".
- Does Roland get starting bets in solo play? Not mentioned on the page.
- The player-count notes (sweet spot 5–6 etc.) are opinion, kept from the old page.
- The hero's "~25 min" is kept from the old page.

**Also changed:** FAQ grown from 19 to 21 entries, and the scoring table gained the two new rows. The finish-line counter is saved, gains a − button, and its banner says to finish the round.

### King of Tokyo: Monster Box
Source checked: the IELLO Monster Box rulebook PDF (US, iellogames.com). Values shown only as icons were checked on the rendered pages.

**Corrected**
- If Tokyo is empty at your Enter Tokyo step, you must move in, claw or no claw. The first player always starts there (was: you must move in only if you roll at least one claw; that was the first-edition rule) — high
- After resolving 3 or more hearts, draw 2 Evolutions, keep 1 secretly and discard the other. If your deck is empty, reshuffle your discards (was: draw the top card; if the deck runs out, extra hearts just heal) — high
- The starting Evolution is standard setup: draw 2, keep 1, shuffle the other back (was: an optional variant, not the default) — high
- Halloween: each player draws 2 Costumes and keeps 1, and the rest are shuffled into the Power deck (was: Costumes simply shuffled into the Power deck) — high
- To steal a Costume (3+ claws), pay its cost to the monster you take it from (was: "pay the costume's energy cost again", without saying to whom) — high
- The game ends at the end of the turn in which someone reaches 20 VP, and they must survive that turn (was: you win the moment you reach 20) — high
- Teardown: take the Costumes out (they have a different back), because each game starts with a Costume deal (was: shuffle them back into the Power deck) — high

**Please verify**
- The hero art's alt text still says "searchlights" and hasn't been checked against the new art. Cosmetic.
- Box contents: "10 monsters (including the box-exclusive Baby Gigazaur)" reads as 9 + Baby Gigazaur. "Anubis and King Kong not included" comes from the old page.
- Optional 2-player rule (new): entering Tokyo gives 1 energy instead of 1 VP, and starting a turn there gives 1 energy instead of 2 VP. Many people remember the second as "1 VP".
- One Evolution draw per turn, however many hearts you roll. The rulebook's "at least three hearts" reads that way. The FAQ implies it, but the page doesn't say so outright.

**Also changed:** setup is reordered into 4 lanes with a "First player" callout and a 2-player note. FAQ grown from 19 to 21 entries. The three-roll counter is saved and has a New turn reset.

### Agricola: Special Edition
Source checked: Lookout Games' English Revised Edition (2016) rulebook and appendix PDFs, from lookout-spiele.de. The Special Edition rulebook was not seen. Edition facts come from an Awaken Realms update (summarised on cwowd.com), Gamefound and ICv2 coverage, and retailer listings.

**New page**
- Covers the 2016 Revised Edition rules for the base game, 1–4 players. The page says so in the hero, setup, footer and FAQ.
- Scoring calculator thresholds come from appendix §10 and were checked against the rulebook's worked example on p.5.

**Please verify**
- The Special Edition rulebook was not seen, so any changes it makes to the Revised rules are unknown. Setup carries an Unverified flag for this.
- Card decks: reported as all earlier decks in one pool ("over 2600 cards" was seen only in a search snippet). The page gives no deck selection or counts. The 7 + 7 deal and the 1+/3+/4 occupation filter may work differently with this pool.
- Player count: listings say 1–6, but the 5–6 player expansion appears to be a separate box. The page covers 1–4.
- Playing time is shown as 30–120 min (Revised: about 30 min per player). Special Edition listings say 90 min, 120 min or 45–120.
- Component names follow the Revised Edition (room/field tiles, supply board, board extension). The Special Edition's 3D houses and miniatures may be named differently.
- The 1–2 player extension board is taken to have no extra action spaces. The appendix lists extra spaces only for 3 and 4 players.
- Feeding: the page doesn't say you must convert crops before begging, because the Revised rulebook doesn't spell it out.

**Also changed:** a teach in 9 beats that covers harvest and feeding first, and an FAQ of 32 entries in 6 categories. New tools: a round and harvest tracker (rounds 1–14) and a 15-row scoring calculator, both saved.

### Unfathomable
Source checked: Fantasy Flight Games' Learn to Play and Rules Reference PDFs (v5), from the publisher's site. No official FAQ or errata was found.

**New page**
- 3–6 players. Setup starts with a numbered picture of the finished table and 9 step-by-step pictures, all drawn for this site, plus a link to the real photos in the official rulebook.
- Quick ref has a resource tracker and a skill-check calculator. The FAQ has 68 entries.

**Please verify**
- "The old Captain does not get the title back" is implied by Rules Reference 49.3–49.4, not stated.
- Character starting spaces, items and feats are not in the PDFs, so the page tells you to read the cards.
- The yellow warning levels, the first-game tips and the 15-minute teach time are ours, not rules.

### Dune: Imperium – Uprising
Source checked: Dire Wolf's main rulebook and Rules Supplements PDFs (12 October 2023) and the official FAQ (13 January 2025).

**New page**
- Written around the 6-player team game, with a numbered picture of the finished table, 9 step-by-step pictures and close-ups of an Ally's and a Commander's area.
- Quick ref has a team score tracker and a combat strength calculator. The FAQ has 56 entries.

**Please verify**
- Read from photos, not the rules text: the level-4 bonuses for Great Houses (2 troops), Spacing Guild (3 Solari) and Fringe Worlds (1 Spy), the 6-player board space list, and the Commanders' own boards. These are marked Unverified on the page.
- The leaders suggested as easy are our own pick, not from the rulebook.
- "Teammates are not opponents" is our reading of the updated Japanese 6-player page.
- Sandworm cards that don't mention Maker Hooks, for Shaddam's team: the rules don't cover this. Agree before you play.
- 5 players: no official rules were found, so the page says 1–4 or 6.
- Playing time (60–120 min) comes from retailer listings.

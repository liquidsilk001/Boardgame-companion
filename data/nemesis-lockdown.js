/* FAQ for nemesis-lockdown. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML).
   Grouped by what is happening at the table right now. */
TableAids.faq("nemesis-lockdown", [
 {
  "c": "Setup",
  "items": [
   {
    "q": "Which side of the board do we use, and where does the Time token start?",
    "r": "The basic side (red arrow, top-left), with the Time token red side up on the 15th, green slot.",
    "a": "<p>The alternate side has its own setup and Surface exploration tokens. Ignore it for a standard game.</p>"
   },
   {
    "q": "How do we build the Intruder bag?",
    "r": "1 Blank, 4 Larvae, 1 Creeper, 1 Queen and 3 Adults, plus 1 extra Adult per player — 15 tokens at five players.",
    "a": "<p>Keep the leftover tokens in a reserve beside the board: several effects add more during the game.</p>"
   },
   {
    "q": "What else changes with the player count?",
    "r": "Help cards, Inventories and reference cards run 1 to your player count, Objective decks are trimmed, and at 2 players everyone gets 2 Contingency tokens.",
    "a": "<p>Remove every Objective card showing a player count <em>higher</em> than yours from both decks before dealing. Solo has its own mode: 2 Solo/Coop Objectives, 2 Contingency tokens, and half the Items in every room (round up).</p>"
   },
   {
    "q": "Do we use the Surface exploration tokens?",
    "r": "No — use the 20 Underground tokens; the 10 Surface tokens are only for the alternate board side.",
    "a": "<p>The most common setup mistake. Keep the two sets in separate bags for good.</p>"
   },
   {
    "q": "How many Power tokens go out, and which side up?",
    "r": "Four, shuffled — one in each of the three Section slots and one on the Elevator; tokens 1 and 2 blue side up, 3 and 4 red side up.",
    "a": "<p>Blue means powered; red means no power. Where the dark ones land is random each game.</p>"
   },
   {
    "q": "What if the first revealed Computer Action card is a Lock-down?",
    "r": "Reveal the next card instead and shuffle the Lock-down back into the deck.",
    "a": "<p>The game should start with a usable Computer Action showing.</p>"
   },
   {
    "q": "Where does everyone's miniature start?",
    "r": "Nemesis Survivors (the Survivor and the Lab Rat) start in the Isolation Room; Facility Workers start in the Repository.",
    "a": "<p>Knowledge tokens go on the Lab board inactive side up: slot 3 for Nemesis Survivors, slot 1 for Facility Workers. Anyone in the Isolation Room at the start of a round draws up to 6 instead of 5 — including round 1.</p>"
   },
   {
    "q": "The rulebook says 18 Status markers but our box has 15.",
    "r": "15 is correct — the rulebook count is a misprint.",
    "a": "<p>Confirmed in the official FAQ.</p>"
   }
  ]
 },
 {
  "c": "Turns & actions",
  "items": [
   {
    "q": "How many cards do we draw, and how many actions do we get?",
    "r": "Draw up to 5 cards at the start of each round; take 2 actions per turn, and keep taking turns until everyone has passed.",
    "a": "<p>Most actions cost cards from your hand, so hand size is the real resource.</p>"
   },
   {
    "q": "What does 'Action Cost' mean on a card?",
    "r": "The number of extra cards you discard from your hand on top of the card you're playing.",
    "a": "<p>A cost of 0 means the card itself is the whole price. You pay the cost even if another player interrupts the action.</p>"
   },
   {
    "q": "Can Contamination cards pay an Action Cost?",
    "r": "No — they aren't Action cards and can never be spent.",
    "a": "<p>You can still discard them when you pass, but they go to your discard pile and come back.</p>"
   },
   {
    "q": "Can I take just 1 action and save the other?",
    "r": "No — if you take only 1 action, your second action is to pass.",
    "a": "<p>Once you pass you can't act again this round. When you pass, you may discard any number of cards from your hand, then flip your Help card to its Pass side.</p>"
   },
   {
    "q": "I end my turn in a room on fire. When do I take the wound?",
    "r": "At the end of your turn: 1 Light Wound, even on the turn you pass.",
    "a": "<p>After you've passed you take no more Fire damage that round, however many turns other players still take.</p>"
   },
   {
    "q": "Does an Action card that needs a Computer also need the Section to have power?",
    "r": "No, unless the card says so — but the generic Computer Action does need power.",
    "a": "<p>Official FAQ. The Sentry's Quarantine, for example, needs only a room with a Computer symbol, powered or not.</p>"
   },
   {
    "q": "Can I use a Medkit, Clothes or Fire Blanket on another Character?",
    "r": "No — trade the item to them and they use it themselves.",
    "a": "<p>Official FAQ, and a deliberate change from the original Nemesis: items can't be used on other Characters unless the item says so.</p>"
   }
  ]
 },
 {
  "c": "Moving & noise",
  "items": [
   {
    "q": "When exactly do I roll the Noise die?",
    "r": "Only when you enter an empty room — no Character and no Intruder in it.",
    "a": "<p>Walk in on anyone, friend or monster, and there's no roll. That's why moving in pairs is safer — though an 'all players roll Noise' effect then hits the whole group.</p>"
   },
   {
    "q": "What does each Noise die result do?",
    "r": "1–4 puts a Noise marker in that numbered corridor; Danger pulls nearby Intruders to you; Silence does nothing.",
    "a": "<p>On Danger, every Intruder in a neighbouring room that isn't in Combat moves into your room. If there are none, put a Noise marker in <em>every</em> connected corridor that doesn't already have one.</p>"
   },
   {
    "q": "What if I have to place Noise in a corridor that already has a marker?",
    "r": "That's an Encounter — resolve it immediately instead of placing a second marker.",
    "a": "<p>A corridor never holds more than one Noise marker. This is the central pressure of the game.</p>"
   },
   {
    "q": "Do I still roll Noise after exploring a new room?",
    "r": "Yes, if the room is empty — unless the exploration token was Silence or Danger, which replace the roll.",
    "a": "<p>Order: flip the room, reveal its exploration token, set the item counter, resolve the token, then roll Noise if the room is empty.</p>"
   },
   {
    "q": "Does a closed door split a corridor's noise?",
    "r": "No — a Noise marker covers the whole corridor, door or not.",
    "a": "<p>Doors don't affect Encounters in any way either.</p>"
   },
   {
    "q": "Where does Noise go if the roll points at a Technical Corridor entrance?",
    "r": "On the Technical Corridors space, where it counts as being in every Technical Corridor entrance on the board.",
    "a": "<p>That makes the Technical Corridors a dangerous shared fuse — and the Event Phase never removes Noise from there.</p>"
   },
   {
    "q": "Can I Careful Move into a room where every corridor already has Noise?",
    "r": "No — Careful Movement needs a free corridor to put your marker in, and you can't use it in Combat.",
    "a": "<p>Use a normal Movement instead and take your chances with the roll.</p>"
   },
   {
    "q": "I used Careful Movement and revealed a Danger exploration token. Do I still resolve Danger?",
    "r": "Yes — you still resolve Danger.",
    "a": "<p>Official Lockdown FAQ, overriding the earlier original-Nemesis ruling. Likewise, a Silence token revealed by Careful Movement doesn't cancel your chosen Noise marker: you still place it.</p>"
   },
   {
    "q": "What does a Slime marker do?",
    "r": "Every Silence result — die or exploration token — counts as Danger instead.",
    "a": "<p>You can only ever have one Slime marker. Clear it with the Clothes item or a Decon Room action.</p>"
   }
  ]
 },
 {
  "c": "Encounters",
  "items": [
   {
    "q": "What are the steps of an Encounter?",
    "r": "Clear Noise from all connected corridors, draw an Intruder token, place that Intruder, then compare the token's number to your hand size.",
    "a": "<p>Fewer cards in hand than the number means a Surprise Attack; equal or more, nothing happens. Keep the drawn token aside — it goes back in the bag if that Intruder later escapes into a Technical Corridor.</p>"
   },
   {
    "q": "Which of the two numbers on the Intruder token do I use?",
    "r": "The lower blue number in a powered section; the higher red number in Darkness.",
    "a": "<p>These Night Stalker tokens are unique to Lockdown, and they're the main reason Darkness is frightening rather than flavour.</p>"
   },
   {
    "q": "Do Contamination cards count toward my hand size for a Surprise Attack?",
    "r": "Yes — every card in your hand counts, Contamination included.",
    "a": "<p>Useless for everything else, but here holding junk protects you.</p>"
   },
   {
    "q": "I drew a Blank during an Encounter. What now?",
    "r": "Put a Noise marker in every corridor connected to the room, return the Blank to the bag, and the Encounter ends.",
    "a": "<p>If the Blank was the last token in the bag, also add 1 Adult token to the bag, if one is available.</p>"
   },
   {
    "q": "Is it an Encounter when an Intruder walks into my room?",
    "r": "No — you're simply in Combat, with no token draw and no Surprise Attack.",
    "a": "<p>The same goes the other way: walking into a room that already holds an Intruder isn't an Encounter either.</p>"
   },
   {
    "q": "We have to place an Adult but all 8 miniatures are on the board.",
    "r": "Every Adult not in Combat retreats: remove those miniatures, return that many tokens to the bag, then place one Adult in the Encounter room.",
    "a": "<p>The Encounter still resolves as normal.</p>"
   }
  ]
 },
 {
  "c": "Combat",
  "items": [
   {
    "q": "How does shooting work?",
    "r": "Pick a weapon and target, discard 1 Ammo, and roll the Combat die — or the Advantage die if your section has power.",
    "a": "<p>The Advantage die adds two results that let you discard an Action card for extra damage. It's never used for melee. The Quick ref tab lists every die face.</p>"
   },
   {
    "q": "Why is melee so much worse than shooting?",
    "r": "You draw a Contamination card just for trying, and every miss gives you a Serious Wound.",
    "a": "<p>Melee can't use the Advantage die, and even a double hit deals only 1 Injury. Fight bare-handed only when cornered.</p>"
   },
   {
    "q": "Who does an Intruder attack when several Characters share the room?",
    "r": "The Character whose player holds the fewest Action cards; ties go to the First Player, then the next in turn order.",
    "a": "<p>Exceptions: a Surprise Attack always hits whoever triggered the Encounter, and an Escape attack always hits whoever is escaping.</p>"
   },
   {
    "q": "How do I know if an Intruder is dead?",
    "r": "After each successful hit, draw 1 Intruder Attack card: if its blood value is equal to or lower than the Injuries on the Intruder, it dies.",
    "a": "<p>A dead Intruder leaves a Carcass token. Larvae (and Eggs) die to any single Injury. A fresh card is drawn after <em>every</em> hit, so toughness changes each time.</p>"
   },
   {
    "q": "Are the Queen and Breeders tougher?",
    "r": "Yes — draw 2 Intruder Attack cards and add their blood values together.",
    "a": "<p>They retreat if <em>either</em> card shows the Retreat arrow.</p>"
   },
   {
    "q": "What happens when an Intruder retreats?",
    "r": "Draw an Event card, move the Intruder through the corridor number in its Intruder Movement section, then discard the card.",
    "a": "<p>Its Injury markers travel with it — unless it retreats into a Technical Corridor: then remove the miniature, clear its Injuries and return its token to the bag.</p>"
   },
   {
    "q": "How do I leave a room that has an Intruder in it?",
    "r": "That's an Escape — pay for a Movement, and each Intruder in the room attacks you before you move.",
    "a": "<p>Survive and you complete the move, rolling Noise as normal if the new room is empty. Die and your Corpse token stays in the room you tried to leave.</p>"
   },
   {
    "q": "What kills an Intruder Egg?",
    "r": "Any Injury from any source destroys 1 Egg — grenades and Thermite Charges included.",
    "a": "<p>Official FAQ. Melee against Eggs costs no Contamination and no wound on a miss, but you roll Noise after every attempt. The Vent Control Room used on the Nest deals no Injuries, so every Egg survives.</p>"
   }
  ]
 },
 {
  "c": "Wounds & contamination",
  "items": [
   {
    "q": "How do wounds add up, and when do I die?",
    "r": "Every third Light Wound becomes a Serious Wound card; with 3 Serious Wounds, any further wound of any kind kills you.",
    "a": "<p>First Light Wound: marker on the upper space. Second: move it to the lower space. Third: discard the marker and draw a Serious Wound card. Identical Serious Wounds don't stack their effects, but each counts toward the 3.</p>"
   },
   {
    "q": "Does dressing a Serious Wound remove it?",
    "r": "No — dressing flips the card and cancels its effect, but it still counts toward the limit of 3.",
    "a": "<p>Only a Heal effect discards a dressed Serious Wound or removes a Light Wound.</p>"
   },
   {
    "q": "What do Contamination cards do to me?",
    "r": "They clog your hand, can't be spent on anything, and may secretly say INFECTED.",
    "a": "<p>A new one goes on top of your Action discard pile, so it cycles into your hand later. You can discard them when you pass, but they stay in your deck.</p>"
   },
   {
    "q": "What happens when I scan an INFECTED card?",
    "r": "Put a Larva on your character board and keep the card; if a Larva is already there, you die.",
    "a": "<p>When you die this way, a Creeper is placed in your room. Caffeine Pills don't save you — the official FAQ confirms the normal rule applies.</p>"
   },
   {
    "q": "A Larva attacks me. Do we draw an Attack card?",
    "r": "No — the Larva leaves the board, goes onto your character board if you don't already have one, and you take a Contamination card.",
    "a": "<p>The Surgery room, the Decon Room and some items can remove it. A Larva still on your board at the end sends you straight to the final draw test.</p>"
   }
  ]
 },
 {
  "c": "Events & the Intruder bag",
  "items": [
   {
    "q": "Does an Event card move Intruders that share a room with a Character?",
    "r": "No — only matching Intruders that aren't in a room with a Character move.",
    "a": "<p>With two numbers on the card, move through the first corridor, then the second — but an Intruder that reaches a Character after the first move stops there.</p>"
   },
   {
    "q": "An Event moves an Intruder into a closed door or a Technical Corridor. What happens?",
    "r": "A closed door is destroyed and the Intruder stays put; a Technical Corridor removes the miniature and returns its token to the bag.",
    "a": "<p>Several Intruders leaving the same room move together: they destroy the door and all stay where they were.</p>"
   },
   {
    "q": "We drew the Queen during bag development. Does she go back in the bag?",
    "r": "Only if no Character is in the Nest: then add an Egg to the Laboratory board and return the Queen token.",
    "a": "<p>Official errata. If a Character is in the Nest, place the Queen there and resolve an Encounter — the token doesn't go back.</p>"
   },
   {
    "q": "Is a Blank in bag development the same as a Blank in an Encounter?",
    "r": "No — in bag development, add 1 Adult token to the bag (if any are left) and return the Blank.",
    "a": "<p>In an Encounter, the Blank puts Noise in every connected corridor instead.</p>"
   },
   {
    "q": "An Adult or Breeder token comes out in bag development. Who rolls Noise?",
    "r": "Every player, in turn order — except anyone already in Combat.",
    "a": "<p>Then return the token to the bag. This is how quiet groups suddenly get found.</p>"
   }
  ]
 },
 {
  "c": "Power & darkness",
  "items": [
   {
    "q": "What does a powered section give me?",
    "r": "The Advantage die when shooting, Computer Actions, no Darkness, and Noise removal in the Event Phase.",
    "a": "<p>All four go the moment that section's Power token flips to red.</p>"
   },
   {
    "q": "How does power drain over the game?",
    "r": "When the Time token crosses an active threshold, flip the active Power token with the highest number to its red side.",
    "a": "<p>While the Time token is red side up (no backup power), every threshold activates. Once backup power is restored (blue side up), only thresholds with two Time-token symbols do.</p>"
   },
   {
    "q": "What counts as being in Darkness?",
    "r": "Being in a section whose Power token is red — or on an Emergency Staircase, which is always dark.",
    "a": "<p>Emergency Staircases sit between sections. They count as black rooms with no action and belong to no section.</p>"
   },
   {
    "q": "Does Darkness change anything besides the Intruder token number?",
    "r": "Yes — some Intruder Attack and Event cards have an extra effect that applies only in sections without power.",
    "a": "<p>Look for the Darkness layout on the card. An attack card's Intruder symbol still has to match for it to hit at all.</p>"
   },
   {
    "q": "Does a Malfunction marker stop a Computer working?",
    "r": "Yes — treat the room as if it had no Computer symbol.",
    "a": "<p>A Malfunction blocks the room's action, but Search still works. It can never be placed in the Nest or the Contaminated Room.</p>"
   }
  ]
 },
 {
  "c": "Objectives & escape",
  "items": [
   {
    "q": "When do we lock in our objective?",
    "r": "The first time any Intruder miniature appears on the board, everyone discards one Objective face down.",
    "a": "<p>Eggs aren't Intruders, so finding the Nest doesn't trigger it. Nobody may look at the discarded Objectives afterwards.</p>"
   },
   {
    "q": "What opens the Main Gate?",
    "r": "The first Character death, certain Items or Actions used in the Exit Room, or the Autodestruction token turning red.",
    "a": "<p>Once open it never closes, and generic 'open doors' effects never touch it.</p>"
   },
   {
    "q": "What do I need to escape to the Bunker?",
    "r": "Be in the Exit Room (002) with the Main Gate open, no Intruder in the room, and either the Rover there or an Enviro-Suit.",
    "a": "<p>The Rover drives off with one Character. With an Enviro-Suit you first make a Noise roll; if any Intruder appears, the escape fails.</p>"
   },
   {
    "q": "How do I lock myself in the Isolation Room?",
    "r": "Once it's open (Time token on a white slot, or the Alert Procedure started), use its action and make a Noise roll; if no Intruder appears, you're in.",
    "a": "<p>Locked-in Characters leave the game until the end. They survive the purge when time runs out, but not an explosion.</p>"
   },
   {
    "q": "Someone's locked in the Isolation Room. Can others still use it?",
    "r": "Yes — it has several chambers.",
    "a": "<p>Official FAQ. A Malfunction marker on the Isolation Room doesn't affect Characters already locked inside.</p>"
   },
   {
    "q": "How do the CSS pods work?",
    "r": "Enter a pod from its CSS room when the Time token is on a slot with a CSS token: discard all your cards and pass; the pod may launch in the next Event Phase.",
    "a": "<p>One Character per pod. If the revealed CSS token doesn't launch your pod, you go back to the CSS room and take 1 Serious Wound.</p>"
   },
   {
    "q": "If a CSS pod has already launched, is that route closed?",
    "r": "No — the same pod can launch more than once in a game.",
    "a": "<p>Official FAQ. A pod launches when its own token is revealed, and again on a 'Launch ALL' token, in either order.</p>"
   },
   {
    "q": "What is the Contingency for?",
    "r": "At the end, the hidden Active Contingency is revealed and applied to every living Character — and it can kill some of them.",
    "a": "<p>Look at your own token whenever you like, but never show it. Trade, hint and lie to work out which code is live. When a Character dies, their tokens go to the Neutral Pool.</p>"
   },
   {
    "q": "How do I find out other people's Contingencies?",
    "r": "A Computer Action peeks at all Contingencies of a player in your section; the Alert Room lets you peek at one in the Neutral Pool and take it; the Archive peeks at any one except the Active token.",
    "a": "<p>Official FAQ on the Archive: you also gain 2 Knowledge and flip your Knowledge token to active — so each Character can use the Archive only once.</p>"
   }
  ]
 },
 {
  "c": "Game end & victory",
  "items": [
   {
    "q": "How can the game end?",
    "r": "The Time token reaches the final red slot, the facility explodes, or the last active Character escapes, isolates or dies.",
    "a": "<p>The facility explodes if the Time token must pass a red Autodestruction token, or if you must place a 13th Fire marker or an 11th Malfunction marker.</p>"
   },
   {
    "q": "Does the Isolation Room save me from everything?",
    "r": "No — it saves you from the purge when time runs out, but not from the facility exploding.",
    "a": "<p>If the Time track runs out, everyone outside the Isolation Room dies and the Intruders survive. If the facility explodes, everyone dies, Isolation included — and so does the Queen, which can matter for Objectives.</p>"
   },
   {
    "q": "How does Autodestruction work?",
    "r": "The Cooling System action puts the token yellow side up 3 slots ahead; when the Time token reaches it, it jumps 3 more and turns red — and when the Time token reaches the red token, the facility explodes.",
    "a": "<p>While it's yellow, the Power Generator can stop it. Once it turns red it can't be stopped, and the Main Gate opens.</p>"
   },
   {
    "q": "What happens if the game ends through the Alert Procedure?",
    "r": "Resolve it exactly as if the Time token had reached the end of the track.",
    "a": "<p>Official FAQ — so an active Autodestruction still destroys the facility.</p>"
   },
   {
    "q": "In what order is the Victory Check done?",
    "r": "Contingency check, then contamination check, then objective check.",
    "a": "<p>You can survive the whole game and still fail any of the three. Several players can win the same game.</p>"
   },
   {
    "q": "How does the final contamination check work?",
    "r": "Scan every Contamination card in your deck, discard pile and hand; any INFECTED card sends you to a draw test.",
    "a": "<p>In the draw test, shuffle all your cards together and draw 4. Any Contamination card among them, infected or not, kills your Character. A Larva already on your board skips the scan and goes straight to the draw.</p>"
   }
  ]
 }
]);

/* FAQ for sub-terra-2. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("sub-terra-2", [
 {
  "c": "Turns & actions",
  "items": [
   {
    "q": "How many actions do I get per turn?",
    "r": "Two — and you can buy extra actions for 1 health each.",
    "a": "<p>Actions: reveal a tile, explore, move, heal, pick up a key or item, attack a guardian, dig through a collapse. Each action beyond your two costs <em>1 health</em>.</p>"
   },
   {
    "q": "What's the difference between 'reveal' and 'explore'?",
    "r": "Reveal places a new tile on an open edge; explore reveals a tile and steps you onto it in the same action.",
    "a": "<p>Exploring is usually the efficient way into unmapped temple — one action instead of two.</p>"
   },
   {
    "q": "What happens at the end of my turn?",
    "r": "Roll the danger die and resolve whatever it shows immediately.",
    "a": "<p>Results range from spike traps and arrows across tiles to cave-ins, spreading lava and stumbles that cost health. In Typhaon Wakes antagonist mode, the Typhaon player plays a hazard instead of the die being rolled.</p>"
   }
  ]
 },
 {
  "c": "The clock & eruption",
  "items": [
   {
    "q": "Does the volcano erupt when the track reaches zero?",
    "r": "No — zero only arms it; the volcano erupts on the next lava result rolled after that.",
    "a": "<p>The track ticks down one at the end of every round. At zero it flips to its eruption side. The first lava roll from then on sets it off.</p><p>If you haven't claimed the Artifact when it erupts, <em>you lose</em>. After the eruption, every lava roll turns every tile touching lava into lava, so it cascades across the board.</p>"
   },
   {
    "q": "What changes the moment we lift the Artifact?",
    "r": "Everyone rolls two danger dice per turn instead of one, and the volcano track counts down twice as fast.",
    "a": "<p>Only lift it when the party is in position to run. The Quick ref tab has a switch to remind the table.</p>"
   }
  ]
 },
 {
  "c": "Objective & winning",
  "items": [
   {
    "q": "What do we actually need to do to win?",
    "r": "Collect three keys, unlock the Sanctum, lift the Artifact and get its carrier out through the Entrance.",
    "a": "<p>The Sanctum tile is added at the point farthest from the Entrance once every Temple tile has been placed. Bring the three keys there to reach the Artifact.</p>"
   },
   {
    "q": "Does everyone have to escape to win?",
    "r": "No — only the explorer carrying the Artifact must reach the Entrance; anyone else escaping is a bonus.",
    "a": "<p>Downed or lost explorers don't spoil the win as long as the Artifact gets home.</p>"
   },
   {
    "q": "What happens when an explorer hits zero health?",
    "r": "They're downed, not eliminated: once per turn they can crawl one step toward the Entrance or the party, and teammates can help them.",
    "a": "<p>Keep the party close so a downed explorer can be reached. The game is only lost to explorer damage if the <em>whole party</em> is wiped out.</p>"
   }
  ]
 },
 {
  "c": "Typhaon Wakes expansion",
  "items": [
   {
    "q": "What does Typhaon Wakes add?",
    "r": "Three new guardian types, several new tile types and a one-vs-many antagonist mode.",
    "a": "<p>You can use the new guardians and tiles in the normal co-op game, or hand control of the mountain to a Typhaon player for the versus mode.</p>"
   },
   {
    "q": "What are the three new guardians?",
    "r": "Volatile (can explode for heavy damage), ranged (attacks from a distance) and eternal (never stops until every explorer has left the temple).",
    "a": "<p>Each changes how you route through the temple — the eternal guardian in particular keeps the pressure on until the last explorer is out.</p>"
   },
   {
    "q": "How does the Typhaon player work?",
    "r": "Instead of the explorers rolling the danger die, Typhaon builds a hand of hazard cards and chooses which hazard resolves at the end of each explorer's turn.",
    "a": "<p>It swaps the die's randomness for a player's deliberate choices. Check the expansion rules for exact hand size and how cards are drawn and played.</p>"
   }
  ]
 }
]);

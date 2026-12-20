/* FAQ for world-wonders. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("world-wonders", [
 {
  "c": "Setup gotchas",
  "items": [
   {
    "q": "Do we all need to use the same side of the Map Board and Resource Board?",
    "r": "Yes — everyone uses the same Map Board side and the same Resource Board side, never mixed.",
    "a": "<p>Map Board Side A has a lake in the middle; Side B gives each player a different river. Resource Boards also have an A and a B side. Agree on both before handing boards out.</p>"
   },
   {
    "q": "Which Player Expansion Boards do we use?",
    "r": "1–3 players: Main Board only; 4 players: add the 4th board; 5 players: add the 4th and 5th.",
    "a": "<p>Each Expansion Board brings its own Building Tiles. Leave unused boards and their tiles in the box.</p>"
   },
   {
    "q": "How many Long Roads and Short Road sets go out each round?",
    "r": "1–2 players: 1 Long + 1 Short set; 3: 2 + 1; 4: 2 + 2; 5: 3 + 2.",
    "a": "<p>The rest stay in reserve. At the end of each round, replace only the roads that were bought, back up to this number.</p>"
   },
   {
    "q": "When does my free starting Long Road go on the map?",
    "r": "On your first turn, at no cost, alongside that turn's purchase — not during setup.",
    "a": "<p>Your first Road Tile must touch the <em>Sidewalk</em> along the bottom of your map.</p>"
   },
   {
    "q": "How many Monument Cards are face up?",
    "r": "3 (2 in solo), refilled from the deck as soon as one is bought.",
    "a": "<p>Each revealed card gets its matching wooden Monument placed on it.</p>"
   }
  ]
 },
 {
  "c": "Turn & gold",
  "items": [
   {
    "q": "How does the Gold Marker work?",
    "r": "It counts what you've spent: it starts each round at 0 and your round is over when it reaches 7 (9 with a Loan).",
    "a": "<p>It's a spending tracker, not a pile of coins. That's why the end-of-round reset puts every Gold Marker back to 0.</p>"
   },
   {
    "q": "Can I take more than one action on my turn?",
    "r": "No — one purchase per turn, plus an optional free Loan action (take one or repay one).",
    "a": "<p>Pay only what that one item costs, then play passes. You keep taking turns in order until your Gold is spent.</p>"
   },
   {
    "q": "What happens when I've spent all my Gold?",
    "r": "Your round is over; everyone else keeps going until they're out too.",
    "a": "<p>The round only ends once <em>every</em> player is out. You stay on the Turn Order track — you just skip turns until the reset.</p>"
   },
   {
    "q": "I have Gold left but can't afford anything. Now what?",
    "r": "Your round is over — leftover Gold you can't spend is simply lost.",
    "a": "<p>You don't pass and wait for something cheaper to appear; you're out until the next round.</p>"
   },
   {
    "q": "Do Roads or the Tower raise my Resource tracks?",
    "r": "No — only Buildings and Monuments increase your production.",
    "a": "<p>Roads and Towers are there to give you legal places to build. They score nothing on the Resource tracks.</p>"
   }
  ]
 },
 {
  "c": "Placement",
  "items": [
   {
    "q": "What can a Road Tile be placed next to?",
    "r": "Another Road Tile, the Sidewalk along the base of the map, or a Tower — nothing else.",
    "a": "<p>Roads always have to connect to one of those three things.</p>"
   },
   {
    "q": "Can a Long Road cross water?",
    "r": "Yes, as long as it starts and ends on land spaces.",
    "a": "<p>Building Tiles and Towers can't do this — they must sit entirely on land.</p>"
   },
   {
    "q": "Do the two Short Roads in a set have to touch each other?",
    "r": "No — each one just has to meet the normal road adjacency rule on its own.",
    "a": "<p>A set of Short Roads costs 1 Gold, the same as one Long Road.</p>"
   },
   {
    "q": "What does a Tower need to be adjacent to?",
    "r": "Something you've already placed on your map, and it must sit on a land space.",
    "a": "<p>Towers are useful because Roads may start from them.</p>"
   },
   {
    "q": "What does a Building Tile need to be adjacent to?",
    "r": "A Road Tile, or another Building Tile of the same type (colour).",
    "a": "<p>Buildings can be rotated however you like, but every square must land on a land space.</p>"
   },
   {
    "q": "Can I build on top of a Natural Resource?",
    "r": "Yes — Natural Resources count as land, but a covered one no longer scores.",
    "a": "<p>Only <em>visible</em> Natural Resources next to one of your pieces score at the end, so covering one costs you that point.</p>"
   }
  ]
 },
 {
  "c": "Monuments",
  "items": [
   {
    "q": "What does a Monument cost?",
    "r": "All of your remaining Gold — and buying one ends your round on the spot.",
    "a": "<p>There's no printed price. Whatever you have left, you spend.</p>"
   },
   {
    "q": "Do Monuments follow the normal placement rules?",
    "r": "No — each Monument Card shows its own terrain and adjacency requirements.",
    "a": "<p>Every feature shown on the card must be laterally adjacent to at least one side of the Monument. Read the card when you buy it.</p>"
   },
   {
    "q": "Can a Monument go on water?",
    "r": "Only if its card allows or requires it.",
    "a": "<p>Some Monuments can or must sit on water; others need land. The card decides.</p>"
   },
   {
    "q": "Do the pieces of a multi-part Monument have to touch?",
    "r": "They must be adjacent, or separated by one space or piece, arranged as you like.",
    "a": "<p>When in doubt, follow the diagram on that Monument's card.</p>"
   }
  ]
 },
 {
  "c": "Loans",
  "items": [
   {
    "q": "What does a Loan give me?",
    "r": "2 extra Gold this round — you can spend up to 9 instead of 7.",
    "a": "<p>Take your Loan Tile face down from the pile as a reminder you owe it.</p>"
   },
   {
    "q": "When can I take a Loan?",
    "r": "On any turn before you have spent all of your Gold.",
    "a": "<p>Once your Gold Marker hits 7 your round is over, so you can't borrow your way into one more purchase.</p>"
   },
   {
    "q": "How and when do I repay a Loan?",
    "r": "Pay 3 Gold in a later round — never the round you took it.",
    "a": "<p>Return the tile face up to the pile. Repaying is a free action, but if you still have Gold afterwards you must also make your normal purchase that turn.</p>"
   },
   {
    "q": "Can I hold more than one Loan?",
    "r": "No — one Loan at a time per player.",
    "a": "<p>The limit is on Loans held at once: once yours is repaid, you're free to borrow again.</p>"
   },
   {
    "q": "What if I never repay a Loan?",
    "r": "You lose 2 Victory Points at final scoring.",
    "a": "<p>Anyone still holding a face-down Loan Tile takes the penalty. Check before you add up, not after.</p>"
   }
  ]
 },
 {
  "c": "Turn order",
  "items": [
   {
    "q": "How is turn order set for the first round?",
    "r": "Randomly — draw Player Markers and line them up in that order.",
    "a": "<p>The rulebook suggests putting less experienced players at the front for a first game.</p>"
   },
   {
    "q": "How is turn order rearranged between rounds?",
    "r": "Pedestal buyers take 1st and 2nd; everyone else goes from lowest Population to highest.",
    "a": "<p>That's a built-in catch-up: whoever is behind gets first pick of the freshly revealed tiles.</p>"
   },
   {
    "q": "Two players are tied on Population. Who goes first?",
    "r": "The one with fewer Monuments; if still tied, keep their order from last round.",
    "a": "<p>Monument count first, then last round's relative order.</p>"
   },
   {
    "q": "Does a Turn Order Pedestal last more than one round?",
    "r": "No — it's returned to the Main Board at the reset and must be bought again (1 Gold).",
    "a": "<p>It only guarantees your slot for the next round.</p>"
   }
  ]
 },
 {
  "c": "Scoring",
  "items": [
   {
    "q": "How does Population score?",
    "r": "1 point for every Ring your Population Marker reached or passed.",
    "a": "<p>Population moves up one space whenever a Resource Marker lands on or passes a Population symbol on its track.</p>"
   },
   {
    "q": "How does the least-produced resource score?",
    "r": "You score your lowest Resource track — Food, Ceramics or Gears.",
    "a": "<p>Rulebook example: Food 8, Ceramics 9, Gears 11 scores 8. Not your best track, not your total — so balance beats specialising.</p>"
   },
   {
    "q": "How do Monuments score?",
    "r": "1 point for every Ring shown on your Monument Cards.",
    "a": "<p>Count the Rings on every Monument Card you bought.</p>"
   },
   {
    "q": "Which Natural Resources score?",
    "r": "Each visible (uncovered) one adjacent to at least one of your pieces scores 1 point.",
    "a": "<p>Built over: no point. Nothing next to it: no point.</p>"
   },
   {
    "q": "What counts as a City District?",
    "r": "A Building Tile with no side touching a green (empty) space.",
    "a": "<p>Valid neighbours include other Buildings, Roads, Monuments, Towers, Natural Resources, water, the Sidewalk and the map edge.</p>"
   },
   {
    "q": "Who wins a tie?",
    "r": "The tied player with the most Monuments.",
    "a": "<p>The rulebook gives no further tiebreak — share the win if that's tied too.</p>"
   }
  ]
 },
 {
  "c": "End of game",
  "items": [
   {
    "q": "When does the game end?",
    "r": "After round 10, or at the end of the round in which anyone's Population reaches the final space.",
    "a": "<p>Hitting the last Population space doesn't stop play mid-round — everyone finishes the round, then you score.</p>"
   },
   {
    "q": "Do we need to count rounds?",
    "r": "Not really — after 10 rounds the Building Tile stacks run out.",
    "a": "<p>There's no round tracker in the box; the empty stacks are your signal.</p>"
   },
   {
    "q": "How do we run final scoring?",
    "r": "Flip the Main Board to its scoring side, score all five categories, then subtract 2 per unpaid Loan.",
    "a": "<p>Population, least-produced Resource, Monuments, Natural Resources, City Districts.</p>"
   },
   {
    "q": "Are Public Objective Cards part of a standard game?",
    "r": "No — they're the optional Advanced Play module.",
    "a": "<p>To use them, shuffle the 15 cards, reveal 3 beside the Main Board at setup and box the rest.</p>"
   },
   {
    "q": "How do Public Objective Cards score?",
    "r": "Only 1st and 2nd place on each card score, using the points printed on it.",
    "a": "<p>Tie for 1st: add the 1st- and 2nd-place points and split them evenly, rounded up. Tie for 2nd: each tied player gets 1 Victory Point.</p>"
   },
   {
    "q": "Do the Solo Play cards matter in a multiplayer game?",
    "r": "No — the Automaton and its scoring are for solo games only.",
    "a": "<p>Solo also shows only 2 Monument Cards instead of 3.</p>"
   }
  ]
 }
]);

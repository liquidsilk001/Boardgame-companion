/* FAQ for forest-shuffle. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("forest-shuffle", [
 {
  "c": "Setup",
  "items": [
   {
    "q": "How many cards do we remove before shuffling at our player count?",
    "r": "Remove 30 cards for 2 players, 20 for 3, 10 for 4 and none for 5.",
    "a": "<p>Set the 3 Winter cards aside first, shuffle the rest, then return that many to the box unseen. At 5 players every card stays in.</p>"
   },
   {
    "q": "Does hand size change with player count?",
    "r": "No — everyone always starts with 6 cards.",
    "a": "<p>Only the cards removed before building the deck scale with player count.</p>"
   },
   {
    "q": "Do the 5 Cave cards differ from each other?",
    "r": "No — all 5 are identical, so take any one.",
    "a": "<p>There's no player colour or asymmetry tied to them.</p>"
   },
   {
    "q": "Is the 'redraw your hand if it has no trees' mulligan a real rule?",
    "r": "No — Lookout removed it from the current rulebook.",
    "a": "<p>It used to be a recommended rule, but the publisher's FAQ says it proved <em>irrelevant to the game</em>. If an older copy or summary mentions it, ignore it.</p>"
   },
   {
    "q": "Do we need the Digital Appendix to play?",
    "r": "No — the icon page in the rulebook and the 14 reference cards cover a normal game.",
    "a": "<p>The Digital Appendix (via QR code) is an optional deeper reference for individual cards.</p>"
   },
   {
    "q": "Who takes the first turn?",
    "r": "The player who was most recently in a forest — or agree on anyone.",
    "a": "<p>It's a flavour rule; any friendly method works.</p>"
   }
  ]
 },
 {
  "c": "Playing & paying",
  "items": [
   {
    "q": "What can I use to pay a card's cost?",
    "r": "Any other cards from your hand, discarded face up into the Clearing.",
    "a": "<p>Which cards you pay with only matters for the bonus (see Effects &amp; bonuses).</p>"
   },
   {
    "q": "Can I pay a cost using cards already in the Clearing?",
    "r": "No — you always pay from your own hand.",
    "a": "<p>The Clearing is where payment goes and where you can draw from, but cards there can't be spent.</p>"
   },
   {
    "q": "Is there a hand limit?",
    "r": "Yes — 10 cards: with 9 in hand you draw only 1, and with 10 you can't take the draw action.",
    "a": "<p>It's in the rulebook and most groups miss it. It also caps card-drawing effects: if a card would take you past 10, you stop at 10.</p>"
   },
   {
    "q": "When I draw two cards, can both come from the Clearing?",
    "r": "Yes — each of the two cards can come from the deck or the Clearing, your choice each time.",
    "a": "<p>Two from the Clearing, two from the deck, or one of each.</p>"
   }
  ]
 },
 {
  "c": "Trees & slots",
  "items": [
   {
    "q": "How many cards can a tree hold?",
    "r": "Four — one on each side: top, bottom, left and right.",
    "a": "<p>The same for every tree species and for Saplings. A few cards (below) are allowed to share a side.</p>"
   },
   {
    "q": "Which side of a tree can a split card go on?",
    "r": "Any tree, any species, but only on a side its split allows: top/bottom cards above or below, left/right cards beside it.",
    "a": "<p>You choose which half shows by which side you use. Some cards add their own conditions — read them as they come up.</p>"
   },
   {
    "q": "When I play a split card, does the hidden half do anything?",
    "r": "No — only the visible half counts, for scoring, effects and anything that counts cards.",
    "a": "<p>The unused half tucks under the tree and is ignored for the rest of the game, even by cards that count 'how many X in your forest'.</p>"
   },
   {
    "q": "Can two cards ever share the same side of a tree?",
    "r": "Only when the card says so — otherwise it's one card per side.",
    "a": "<p>In the base game: <strong>European Hares</strong> may share a side with any number of other European Hares. <strong>Common Toads</strong> may share a side with one other Common Toad — and a Toad only scores when it's sharing.</p>"
   },
   {
    "q": "What does 'fully occupied' mean, e.g. for the Beech Marten?",
    "r": "All four sides of that tree have a card on them.",
    "a": "<p>A tree with even one empty side doesn't count.</p>"
   },
   {
    "q": "Can I move a card to a different side after placing it?",
    "r": "No — once placed, a card stays where it is for the rest of the game.",
    "a": "<p>Plan the side before you commit the card.</p>"
   },
   {
    "q": "Can I place cards on someone else's trees?",
    "r": "No — each player builds and scores only their own forest.",
    "a": "<p>Trees, sides and Caves all belong to one player. The Clearing is the only shared space.</p>"
   }
  ]
 },
 {
  "c": "Tree Saplings",
  "items": [
   {
    "q": "Can I play a card face down as a tree?",
    "r": "Yes — any card from your hand can be played face down as a Sapling, and it stays one for the rest of the game.",
    "a": "<p>A Sapling has the same four sides as a tree. It is never one of the 8 tree species, and there's no way to flip it back over later.</p>"
   },
   {
    "q": "Does playing a Sapling cost anything?",
    "r": "No — play it free; the rulebook implies this but never states it.",
    "a": "<div class=\"callout callout--flag\" style=\"margin-bottom:0\"><span class=\"callout__label\">Unverified</span><p>The rulebook says you may play any card face down instead of a tree and never gives a cost. If your group wants it in writing, it isn't — agree before it comes up.</p></div>"
   },
   {
    "q": "Does playing a Sapling flip a card into the Clearing, like a tree?",
    "r": "Treat it as a tree and flip a card — but the rulebook doesn't spell this out.",
    "a": "<div class=\"callout callout--flag\" style=\"margin-bottom:0\"><span class=\"callout__label\">Unverified</span><p>The flip rule says 'whenever you play a tree', and a Sapling counts as a tree for cards that count trees. Board Game Arena flips here. Agree before it comes up.</p></div>"
   },
   {
    "q": "Do Saplings score points?",
    "r": "No — a Sapling itself is worth nothing.",
    "a": "<p>It's still worth having: it gives you four sides to fill, and counts as a tree for cards that count trees.</p>"
   },
   {
    "q": "Do Saplings count as trees for cards that count trees or tree species?",
    "r": "They count for 'how many trees', never for 'how many tree species'.",
    "a": "<p>The Great Spotted Woodpecker and Moss include Saplings when counting trees. The Oak, which needs all 8 tree species, doesn't — a Sapling isn't a species.</p>"
   }
  ]
 },
 {
  "c": "Effects & bonuses",
  "items": [
   {
    "q": "What's the difference between a card's effect and its bonus?",
    "r": "An effect happens just for playing the card; a bonus needs matching payment — and if a card has both, resolve the effect first.",
    "a": "<p>See the next question for what counts as matching.</p>"
   },
   {
    "q": "How do I trigger a card's bonus?",
    "r": "Pay the whole cost with cards that all show the same tree symbol as the card you're playing.",
    "a": "<p>If even one payment card shows a different tree symbol, there's no bonus.</p>"
   },
   {
    "q": "If I pay with a split card, which half's tree symbol counts for a bonus?",
    "r": "Either half — one matching symbol on the card is enough.",
    "a": "<p>The card is being discarded, not played, so 'visible half' doesn't apply.</p>"
   },
   {
    "q": "When does a mushroom's permanent effect start working?",
    "r": "From your next turn — it never triggers on the turn you play it.",
    "a": "<p>Instant effects fire once, when the card is played. Permanent (mushroom) effects then trigger whenever their condition is met.</p>"
   },
   {
    "q": "Does my mushroom trigger when an opponent plays a matching card?",
    "r": "No — permanent effects only trigger from cards you play on your own turn.",
    "a": "<p>Your mushroom watches your forest, not the table.</p>"
   },
   {
    "q": "Do mushrooms score points?",
    "r": "No — mushrooms are worth zero; they only give effects.",
    "a": "<p>Treat them as engines, not points.</p>"
   }
  ]
 },
 {
  "c": "The Clearing",
  "items": [
   {
    "q": "Is the Clearing shared, or does everyone have their own?",
    "r": "One Clearing, shared by the whole table.",
    "a": "<p>Anything discarded there — by anyone — can be drawn by anyone.</p>"
   },
   {
    "q": "What happens when I play a tree?",
    "r": "Straight after placing it, flip the top card of the deck face up into the Clearing.",
    "a": "<p>Every tree, every time. It's not optional and it's separate from paying the tree's cost.</p>"
   },
   {
    "q": "Can the card flipped after playing a tree be a Winter card?",
    "r": "Yes — handle it like any Winter card: put it beside the Clearing and flip a replacement.",
    "a": "<p>If it's the third Winter card, the game ends at once.</p>"
   },
   {
    "q": "When is the Clearing emptied, and by whom?",
    "r": "At the end of each turn, the player whose turn it was empties it if it holds 10 or more cards.",
    "a": "<p>Check the count before play passes on.</p>"
   },
   {
    "q": "Do cards from an emptied Clearing ever come back?",
    "r": "No — they go back in the box for the rest of the game.",
    "a": "<p>Nobody can retrieve them later.</p>"
   }
  ]
 },
 {
  "c": "Winter & game end",
  "items": [
   {
    "q": "What happens when I draw a Winter card?",
    "r": "Put it face up beside the Clearing and draw a replacement — the first and second cost you nothing.",
    "a": "<p>It doesn't use up part of your action: you still end up with your full two cards.</p>"
   },
   {
    "q": "What happens when the 3rd Winter card is revealed?",
    "r": "The game ends immediately: cards already in forests score, but anything still unresolved is lost.",
    "a": "<p>Play stops mid-turn. You don't draw your second card or resolve a pending effect or bonus. A card you'd already placed stays in your forest and scores.</p>"
   },
   {
    "q": "Are the 3 Winter cards spread through the whole deck?",
    "r": "No — all three are in the bottom third.",
    "a": "<p>They can't show up early, but once you reach that third they can come close together, so the end can be abrupt.</p>"
   },
   {
    "q": "Can the deck run out before the 3rd Winter card?",
    "r": "No — all three Winter cards are in the deck, so the third always turns up first.",
    "a": "<p>The game always ends on the third Winter card, never by running out of cards.</p>"
   }
  ]
 },
 {
  "c": "Scoring & the Cave",
  "items": [
   {
    "q": "What counts toward my final score?",
    "r": "Every visible card in your forest by its own printed condition, plus 1 point per card in your Cave.",
    "a": "<p>Most conditions are self-contained on the card; some (like butterfly sets) depend on what else you have.</p>"
   },
   {
    "q": "What is the Cave for, and can I put cards there myself?",
    "r": "Only card effects put cards in your Cave, and each is worth 1 point at the end.",
    "a": "<p>You can't tuck cards there voluntarily. The Brown Bear and Raccoon are examples of cards that fill it.</p>"
   },
   {
    "q": "If I have only one card of a 'set' species, does it score?",
    "r": "It depends on the species — read the scale printed on the card.",
    "a": "<p>Examples: <strong>Fire Salamanders</strong> score 5/15/25 for 1/2/3, so one is worth 5. <strong>Butterflies</strong> score 0/3/6/12/20 for 1–5 <em>different</em> species, so a lone butterfly is worth nothing. <strong>Fireflies</strong> score 0/10/15/20 for 1–4. <strong>Horse Chestnuts</strong> score 1/4/9/16/25/36/49 for 1 to 7+.</p>"
   },
   {
    "q": "Can one butterfly count in two different sets?",
    "r": "No — you can build several sets, but each card counts toward only one.",
    "a": "<p>Sets count <em>different</em> butterfly species, not duplicates. It's printed on the butterfly cards.</p>"
   },
   {
    "q": "What if players tie for the most points?",
    "r": "They share the victory — there's no tiebreaker.",
    "a": "<p>The rulebook says so explicitly.</p>"
   }
  ]
 }
]);

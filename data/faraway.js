/* FAQ for faraway. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("faraway", [
 {
  "c": "Rounds & playing cards",
  "items": [
   {
    "q": "How many cards do I play, and over how many rounds?",
    "r": "Eight Region cards, one per round, over 8 rounds — at every player count.",
    "a": "<p>Everyone ends with a line of eight. Only the size of the river (players + 1) changes with the count.</p>"
   },
   {
    "q": "Do we take turns, or play at the same time?",
    "r": "Everyone picks a card in secret and reveals at the same time.",
    "a": "<p>Turn order only matters afterwards, when taking a new card from the river.</p>"
   },
   {
    "q": "Which way do I build my line?",
    "r": "Left to right — each new card goes to the right of the last one.",
    "a": "<p>Scoring runs the other way, right to left. That reversal is the whole game.</p>"
   }
  ]
 },
 {
  "c": "Finding Sanctuaries",
  "items": [
   {
    "q": "Exactly when do I get a Sanctuary card?",
    "r": "When the card you just played has a higher number than the card you played immediately before it.",
    "a": "<p>A lower number gives you nothing, <em>whatever icons are on it</em>. Every number is unique, so ties can't happen.</p>"
   },
   {
    "q": "What do the clue (map) icons do?",
    "r": "Each clue you have showing lets you draw one extra Sanctuary card to choose from — you still keep only one.",
    "a": "<p>Draw 1 Sanctuary plus 1 per clue, keep one, and put the rest on the bottom of the Sanctuary deck. Clues do nothing in a round where you didn't find a Sanctuary.</p>"
   },
   {
    "q": "Can I find a Sanctuary in the first round?",
    "r": "No — there's no earlier card to beat, so round one never gives a Sanctuary.",
    "a": "<p>The trigger compares your new card with your previous one, and in round one there isn't one.</p>"
   },
   {
    "q": "Do Sanctuary cards get turned face-down at scoring?",
    "r": "No — Sanctuaries stay face-up all game and count for every Region card you score.",
    "a": "<p>That's what makes them strong: their icons help every card meet its requirements, wherever you are in the reveal.</p>"
   }
  ]
 },
 {
  "c": "Taking cards from the river",
  "items": [
   {
    "q": "Who takes a new card first?",
    "r": "Whoever played the lowest number this round, then the next lowest, and so on.",
    "a": "<p>A low card usually skips a Sanctuary, but it <em>buys first pick</em> of the river.</p>"
   },
   {
    "q": "When is the river refreshed?",
    "r": "Only after every player has taken one card — never between picks.",
    "a": "<p>Later pickers genuinely have fewer options. Don't count on a fresh card appearing before your pick.</p>"
   },
   {
    "q": "Do we take a card in the final round?",
    "r": "No — in round 8 you play your last card and check for a Sanctuary, but nobody takes a new card.",
    "a": "<p>There's nothing left to play, so the river isn't needed.</p>"
   }
  ]
 },
 {
  "c": "Scoring",
  "items": [
   {
    "q": "Which way do I score my line?",
    "r": "Right to left — start with your last card and work back to your first.",
    "a": "<p>Turn all eight Regions face-down, leave Sanctuaries face-up, then flip and score one Region at a time from the right.</p>"
   },
   {
    "q": "What can a card 'see' when it scores?",
    "r": "Only what's face-up: the card itself, the Regions to its right, and all your Sanctuaries.",
    "a": "<p>A card that counts icons or night cards only counts the visible ones. Cards still face-down to its left <em>don't exist yet</em>.</p>"
   },
   {
    "q": "What if a card's requirement isn't met?",
    "r": "It scores nothing — the requirement must be met by what's visible when that card is flipped.",
    "a": "<p>Some Regions show wonders they need (for example, two stones) above their points. If you can't see them yet, the card scores 0.</p>"
   },
   {
    "q": "When do Sanctuaries score?",
    "r": "Last — after all eight Regions, when your whole line is face-up.",
    "a": "<p>Some Sanctuaries give flat fame; others score off your line, just like Regions.</p>"
   },
   {
    "q": "How are ties broken?",
    "r": "The tied player with the lowest total of Region card numbers in their line wins.",
    "a": "<p>Add up the eight numbers in each tied player's line; fewest hours wins. Check your rulebook for anything beyond that.</p>"
   }
  ]
 }
]);

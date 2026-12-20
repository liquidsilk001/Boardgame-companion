/* FAQ for magical-athlete. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("magical-athlete", [
 {
  "c": "Drafting",
  "items": [
   {
    "q": "How does the draft work?",
    "r": "Two snake drafts from a row of two racers per player, so everyone ends with four.",
    "a": "<p>Roll off: highest roll picks first. Pick one each clockwise; the last player picks twice, then the order runs back anticlockwise. For the second draft, deal a fresh row and start with the player to the <em>left</em> of the first drafter.</p>"
   },
   {
    "q": "Can I use the same racer in more than one race?",
    "r": "No — each of your four racers runs exactly once.",
    "a": "<p>Deciding which racer runs in which race, and on which track, is the main decision of the game. After each race, its cards and tokens go out of play.</p>"
   },
   {
    "q": "How do we choose racers for a race?",
    "r": "Everyone picks one of their unused racers in secret and reveals at the same time.",
    "a": "<p>Then put the tokens on Start. The guessing game is what everyone else will field.</p>"
   }
  ]
 },
 {
  "c": "Racing",
  "items": [
   {
    "q": "When exactly does a race end?",
    "r": "The instant the second racer crosses the finish line.",
    "a": "<p>Nobody races on for third. Score first and second, then clear the track.</p>"
   },
   {
    "q": "Are racer powers mandatory?",
    "r": "Yes, unless the card says you can use it — then it's optional.",
    "a": "<p>If the power doesn't say <em>can</em>, it happens whether it helps you or not. That's where a lot of the comedy comes from.</p>"
   },
   {
    "q": "Several things trigger at once — what order?",
    "r": "Track space first, then the current player's powers, then everyone else's clockwise.",
    "a": "<p>Resolve each in turn. Powers that trigger on stopping on a space all fire, even if several racers arrive at the same moment.</p>"
   },
   {
    "q": "Two powers loop forever — what now?",
    "r": "Play the loop through once, then stop.",
    "a": "<p>Repeating back-and-forth interactions that still make progress (such as Scoocher and Suckerfish) are not loops and keep going.</p>"
   },
   {
    "q": "Two powers interact in a way the rules don't cover — what do we do?",
    "r": "Roll off to decide, and move on.",
    "a": "<p>With 36 racers, odd interactions are expected. The rulebook's own advice is not to get bogged down.</p>"
   },
   {
    "q": "What order do the tracks come in?",
    "r": "Mild, Wild, Mild, Wild — unless you all agree a different schedule before the game.",
    "a": "<p>Agree any change up front so people can draft around it.</p>"
   }
  ]
 },
 {
  "c": "Words & spaces",
  "items": [
   {
    "q": "What does \"trip\" mean?",
    "r": "A tripped racer skips its next main move.",
    "a": "<p>Lay the token face down; on its next turn, stand it up instead of rolling. Tripping doesn't stop a move already in progress, and the racer's power still works while it's down.</p>"
   },
   {
    "q": "What's the difference between moving and warping?",
    "r": "A warp puts the token straight on its new space — it doesn't count as moving.",
    "a": "<p>So a warp doesn't pass anyone and doesn't trigger powers that care about moving.</p>"
   },
   {
    "q": "What is my \"main move\"?",
    "r": "The move you make by rolling your die at the start of your turn.",
    "a": "<p>Many powers trigger only from the main move, not from moves caused by powers or Wild-track arrows. A reroll replaces the old roll completely.</p>"
   },
   {
    "q": "Who is \"ahead\" when racers share a space?",
    "r": "Nobody — racers on the same space are neither ahead of nor behind each other.",
    "a": "<p>Ahead and behind are measured by distance from the finish line.</p>"
   },
   {
    "q": "Does Start count as a space?",
    "r": "Yes. Spaces past the finish line don't.",
    "a": "<p>Moving 0 spaces doesn't count as moving.</p>"
   },
   {
    "q": "What do the Wild track spaces do?",
    "r": "Arrows move you as a separate move, rocks trip you, and stars pay a bronze 1-point chip.",
    "a": "<p>They're only on the Wild side. Explain them when race 2 starts, not before.</p>"
   }
  ]
 },
 {
  "c": "Scoring & next race",
  "items": [
   {
    "q": "How do points work each race?",
    "r": "First takes the top gold chip, second the top silver; stars and a few powers add bronze chips.",
    "a": "<p>The gold and silver stacks are built biggest-on-the-bottom, so later races pay more and the last race usually decides the game.</p>"
   },
   {
    "q": "How should the trophy chips be stacked?",
    "r": "Gold in one stack and silver in another, highest value on the bottom.",
    "a": "<p>You always take from the top, so each race pays a little more than the last.</p>"
   },
   {
    "q": "Who goes first in the next race?",
    "r": "The player whose racer finished farthest behind — or was eliminated first.",
    "a": "<p>It's the game's only catch-up. If two players tie for it, roll off. The first race's start player is decided by a roll-off.</p>"
   },
   {
    "q": "How does the game end?",
    "r": "After the fourth race, most points wins; ties are shared.",
    "a": "<p>Count gold, silver and bronze chips together.</p>"
   }
  ]
 },
 {
  "c": "2–3 player variants",
  "items": [
   {
    "q": "How do we play with two players?",
    "r": "Use the 2-player variant: draft 8 racers each and run 2 per race, with a die for each.",
    "a": "<p>Snake-draft a row of 8, then a fresh row of 8 in reverse order. Each race, both players reveal 2 different racers (4 on the track). The player with fewer points from the last race goes first; ties roll off.</p>"
   },
   {
    "q": "With two racers, how does my turn work?",
    "r": "Move both, in any order, finishing one racer's movement before starting the other's.",
    "a": "<p>Roll separately for each racer. The designer has ruled that the rulebook's special case of moving only one racer on the first turn is wrong — move both from the start.</p>"
   },
   {
    "q": "What's the 3-player double-racer variant?",
    "r": "An optional way to play 3: draft 8 racers each and run 2 per race.",
    "a": "<p>Snake-draft a row of 6, four times, rotating who picks first. Each race puts 6 racers on the track. The standard 3-player game uses the normal four-racer rules.</p>"
   },
   {
    "q": "Do \"other racers\" powers count my own second racer?",
    "r": "Yes — powers refer to racers, not players, so your own second racer counts.",
    "a": "<p>The designer has ruled, for example, that Duelist can duel a racer controlled by the same player.</p>"
   }
  ]
 }
]);

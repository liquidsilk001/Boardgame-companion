/* FAQ for king-of-tokyo. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("king-of-tokyo", [
 {
  "c": "Dice & rolling",
  "items": [
   {
    "q": "How many times can I roll?",
    "r": "Up to three rolls — your first roll plus two rerolls — and you can stop early.",
    "a": "<p>Set aside any dice you like between rolls. On a later roll you can pick up dice you set aside earlier if you change your mind. Only the faces showing after your last roll count.</p>"
   },
   {
    "q": "How do the numbers score points?",
    "r": "Three of a kind scores that number in VP; each extra matching die adds 1 more.",
    "a": "<p>Three 1s = 1 VP, three 2s = 2, three 3s = 3. Four 2s = 3 VP. It's the number, <em>not the sum</em> — three 3s is 3, not 9. Fewer than three of a number scores nothing.</p>"
   },
   {
    "q": "Can I choose not to use some of my dice?",
    "r": "No — you resolve every die you finish with, in any order you like.",
    "a": "<p>So if you end with claws, you attack, even if you'd rather not. Reroll the claws away if you don't want them.</p>"
   },
   {
    "q": "Who do my claws hit?",
    "r": "Outside Tokyo, each claw wounds every monster in Tokyo; inside Tokyo, each claw wounds every monster outside.",
    "a": "<p>Each claw is 1 damage to each target. Monsters in Tokyo City and Tokyo Bay <em>never hit each other</em>. On turn one nobody is in Tokyo yet, so the first player's claws do nothing.</p>"
   },
   {
    "q": "Can I heal while in Tokyo?",
    "r": "No — hearts you roll never heal you while you're in Tokyo.",
    "a": "<p>Only Power card effects can give you Life Points there. Three hearts still draw an Evolution in Tokyo. Outside Tokyo, each heart heals 1, up to your maximum of 10.</p>"
   }
  ]
 },
 {
  "c": "Tokyo",
  "items": [
   {
    "q": "When do I have to enter Tokyo?",
    "r": "Whenever Tokyo is empty at your Enter Tokyo step — you must move in, claw or no claw.",
    "a": "<p>That's why the first player always starts the game in Tokyo City. Entering scores 1 VP; starting a later turn there scores 2 VP. If the monster in Tokyo yields or is eliminated, the next monster to reach its Enter Tokyo step moves in.</p>"
   },
   {
    "q": "How do I leave Tokyo?",
    "r": "Only by yielding, straight after another monster's claws wound you.",
    "a": "<p>You still take the damage. The attacker then has to move in (scoring 1 VP for entering). Life lost to a Power card effect isn't a claw wound, so it doesn't let you yield, and you can never just walk out.</p>"
   },
   {
    "q": "How does Tokyo Bay work?",
    "r": "It's a second Tokyo space, used only with 5–6 players, and works exactly like Tokyo City.",
    "a": "<p>City fills first: if the City is occupied and the Bay is empty, you must enter the Bay. Cards that say \"Tokyo\" mean both. As soon as only <em>4 or fewer monsters</em> remain, the monster in the Bay leaves at once (moving into the City if it's empty), even on someone else's turn.</p>"
   },
   {
    "q": "Is there a special 2-player rule?",
    "r": "Optional: entering Tokyo gives 1 energy instead of 1 VP, and starting your turn there gives 1 energy instead of 2 VP.",
    "a": "<p>The rulebook recommends it for duels, where holding Tokyo is otherwise too strong. Everything else is unchanged. Agree before you start.</p>"
   }
  ]
 },
 {
  "c": "Energy & Power cards",
  "items": [
   {
    "q": "What's the difference between Keep and Discard cards?",
    "r": "Keep cards stay in front of you with ongoing effects; Discard cards resolve once, straight away, and are gone.",
    "a": "<p>Pay the energy cost printed on the card. A bought card is replaced from the deck at once, and the new card is available immediately.</p>"
   },
   {
    "q": "Can I refresh the three cards on offer?",
    "r": "Yes — pay 2 energy to sweep all three and reveal three new ones.",
    "a": "<p>As long as you have the energy you can keep buying and sweeping, in any mix, during your Buy step.</p>"
   }
  ]
 },
 {
  "c": "Evolutions & Costumes",
  "items": [
   {
    "q": "Exactly when do I draw an Evolution?",
    "r": "After resolving your dice, if you have three or more hearts: draw two Evolutions, keep one secretly and discard the other.",
    "a": "<p>It's a bonus, <em>not a cost</em> — those hearts still heal you (outside Tokyo). It works in Tokyo too. If your Evolution deck runs out, shuffle your discarded Evolutions into a new deck.</p>"
   },
   {
    "q": "Do we start with an Evolution?",
    "r": "Yes — in the Monster Box, each monster starts by drawing two Evolutions and keeping one.",
    "a": "<p>Shuffle the one you didn't keep back into your own 8-card deck. Keep your hand hidden.</p>"
   },
   {
    "q": "When can I play an Evolution, and does it stay?",
    "r": "Any time — even on another player's turn — unless the card says when; Permanent ones stay in play, Temporary ones are discarded after use.",
    "a": "<p>Each monster's Evolutions are its own. A card that just says \"card\" doesn't affect Evolutions.</p>"
   },
   {
    "q": "How does stealing a Costume work?",
    "r": "If you roll three or more claws, you may take Costumes from any monster you wounded by paying that monster their energy cost.",
    "a": "<p>The energy goes to the victim, not the bank. You can take several if you can pay for them, and the damage still happens. There's no limit to how many Costumes you can wear.</p>"
   },
   {
    "q": "How do Costumes get into the game?",
    "r": "Each player draws two Costumes and keeps one in front of them; the rest are shuffled into the Power deck.",
    "a": "<p>From then on they're bought from the Market like any Power card. They have a different back, so everyone can see when one is on top of the deck.</p>"
   },
   {
    "q": "Are Costumes Keep cards?",
    "r": "No — they sit in front of you like Keep cards, but cards that affect Keep cards (like Mimic) can't touch them.",
    "a": "<p>Read your Costume's text: most simply work while you wear it.</p>"
   },
   {
    "q": "Do Costumes need the Power Up! expansion?",
    "r": "No — Evolutions and Costumes are independent; use either, both or neither.",
    "a": "<p>For a first game, play base only and add the expansions next time.</p>"
   }
  ]
 },
 {
  "c": "Winning & elimination",
  "items": [
   {
    "q": "What are the two ways to win?",
    "r": "Have 20 VP at the end of a turn, or be the last monster standing.",
    "a": "<p>The game ends at the end of the turn in which someone reaches 20. If you reach 20 VP and 0 Life in the same turn, you're eliminated — <em>you must survive the turn</em>. If every remaining monster is eliminated at once, everyone loses.</p>"
   },
   {
    "q": "What happens when a monster hits 0 Life?",
    "r": "It's eliminated at once and discards all its cards and energy.",
    "a": "<p>If it was in Tokyo, that space is now empty, and the next monster to reach its Enter Tokyo step must move in.</p>"
   },
   {
    "q": "Can I go above 10 Life?",
    "r": "No — never above 10, unless a Keep card says otherwise.",
    "a": "<p>Extra hearts are simply wasted — though with Power Up!, three or more still draw an Evolution.</p>"
   }
  ]
 }
]);

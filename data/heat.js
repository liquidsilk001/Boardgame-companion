/* FAQ for heat. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("heat", [
 {
  "c": "Setup & components",
  "items": [
   {
    "q": "What exactly goes into my starting deck?",
    "r": "12 Speed cards, your 3 Starting Upgrades and the Stress cards the board shows (usually 3), shuffled together.",
    "a": "<p>That's the same at every player count. Your Engine Heat does <em>not</em> go in the deck — it starts face up on the Engine spot of your mat. (One of the Starting Upgrades is itself a Heat card, and that one does go in the deck.)</p>"
   },
   {
    "q": "How many Heat and Stress cards does each car start with?",
    "r": "Whatever the board prints — typically 6 Heat and 3 Stress, but check it for every track.",
    "a": "<p>Don't assume the last track's numbers carry over. The Weather module can also change them, so resolve Weather first.</p>"
   },
   {
    "q": "Where do the leftover Stress cards go?",
    "r": "Face up beside the board as a shared reserve.",
    "a": "<p>Any Stress you gain during the race — from a spin-out, for example — comes from that reserve.</p>"
   },
   {
    "q": "How is the starting grid decided?",
    "r": "At random — place cars one at a time, filling the grid spots in ascending order.",
    "a": "<p>Grid position sets the first round's order, and the Garage draft order too.</p>"
   },
   {
    "q": "Which track should we use for a first race?",
    "r": "USA — and consider playing 1 lap instead of 2 as a learning race.",
    "a": "<p>A single lap gets a new group through the whole arc — pack, corner, first reshuffle, finish — in well under an hour.</p>"
   },
   {
    "q": "Is there a way to handicap an experienced player?",
    "r": "Yes — they start with 1 or 2 fewer Heat in their Engine.",
    "a": "<p>Fewer Heat means fewer corners they can take hot, which is exactly the right lever.</p>"
   }
  ]
 },
 {
  "c": "Gears & playing cards",
  "items": [
   {
    "q": "How many cards do I play each round?",
    "r": "Exactly as many as your gear — 1 card in 1st gear, up to 4 in 4th.",
    "a": "<p>Everyone shifts gear (step 1) and plays cards face down (step 2) at the same time.</p>"
   },
   {
    "q": "Can I shift more than one gear in a round?",
    "r": "Yes, two gears at most, for 1 Heat paid immediately — so 1st↔3rd or 2nd↔4th, never 1st↔4th.",
    "a": "<p>One gear up or down is always free. If you shift two, say so as everyone shifts, pay the Heat, then move your gear pawn.</p>"
   },
   {
    "q": "How do Stress cards work when I play one?",
    "r": "Flip cards off your draw deck until a Speed card appears; that card's value is the Stress card's value this round.",
    "a": "<p>Discard the non-Speed cards you flipped and put the Speed card on top of the Stress card. Do this for every Stress card you played, all <em>before</em> the Adrenaline step.</p>"
   },
   {
    "q": "Can I choose not to play a Stress card that's in my hand?",
    "r": "Yes — you only have to play the right number of cards for your gear, not any particular card.",
    "a": "<p>But you can't discard Stress in step 8 either, so it sits in your hand taking up space until you play it.</p>"
   },
   {
    "q": "What happens if my draw deck runs out mid-turn?",
    "r": "Shuffle your discard pile into a new draw deck at once and keep drawing or flipping.",
    "a": "<p>Do <em>not</em> shuffle in the cards in your Play Area — they haven't been discarded yet.</p>"
   }
  ]
 },
 {
  "c": "Heat & cooling down",
  "items": [
   {
    "q": "What does 'pay 1 Heat' actually mean?",
    "r": "Move 1 Heat card from your Engine to your discard pile.",
    "a": "<p>Never from your hand. With no Heat in your Engine you can't choose to Boost, and a corner you can't pay for spins you out.</p>"
   },
   {
    "q": "Which things cost Heat?",
    "r": "Taking a corner over its speed limit, boosting, and shifting two gears at once.",
    "a": "<p>Some Upgrade cards add their own Heat costs, but those three are the base-game sources.</p>"
   },
   {
    "q": "Can I ever play or discard a Heat card from my hand?",
    "r": "No — Heat cards can't be played or discarded; only cooling down removes them from your hand.",
    "a": "<p>They exist to shrink your usable hand until you cool down. The same goes for Upgrade cards that are Heat. The one exception is the rare cluttered hand.</p>"
   },
   {
    "q": "How much Cooldown do I get?",
    "r": "3 in 1st gear, 1 in 2nd gear, plus 1 with Adrenaline — and some Upgrade cards give more.",
    "a": "<p>Each Cooldown moves one Heat card from your <em>hand</em> back to your Engine, ready to spend again. It happens in the React step.</p>"
   },
   {
    "q": "Can I cool down Heat cards that are in my discard pile?",
    "r": "No — only Heat cards in your hand.",
    "a": "<p>Heat in the discard pile has to be drawn first. That delay is exactly what makes Heat a loan rather than an immediate cost.</p>"
   },
   {
    "q": "What is a 'cluttered hand' and what happens?",
    "r": "If you can't fill your gear with playable cards, play what you can, make up the rest with Heat cards, and your car doesn't move this round.",
    "a": "<p>Then move your gear pawn to 1st, put the Play Area cards in your discard pile, and skip straight to step 9 (Replenish Hand). It's rare, and only happens to people who never cool down.</p>"
   }
  ]
 },
 {
  "c": "Corners & spinning out",
  "items": [
   {
    "q": "When exactly do I check a corner?",
    "r": "In step 7, and only if you crossed a Corner Line this turn: pay Heat equal to how far your speed is over its limit.",
    "a": "<p>Compare your <strong>speed for the round</strong> with the corner's Speed Limit. At or under the limit, nothing happens.</p>"
   },
   {
    "q": "Does Boost count towards my speed for the corner check?",
    "r": "Yes — Boost adds to your speed for the corner check.",
    "a": "<p>This catches people out constantly. Boosting into a corner can be exactly what pushes you over its limit.</p>"
   },
   {
    "q": "Does Slipstream count towards my speed for the corner check?",
    "r": "No — Slipstream moves you 2 spaces but doesn't add to your speed.",
    "a": "<p>Those 2 spaces can carry you across a Corner Line, and then you check that corner with your unchanged speed. This asymmetry with Boost is the most misplayed rule in the game.</p>"
   },
   {
    "q": "What if I cross two corners in the same turn?",
    "r": "Check each one separately, starting with the first Corner Line you crossed.",
    "a": "<p>Both checks use the same speed, so a fast turn through two tight corners is expensive.</p>"
   },
   {
    "q": "What exactly happens when I spin out?",
    "r": "Pay all the Heat you have, move back to the first free space before the corner, take 1 Stress (1st/2nd gear) or 2 Stress (3rd/4th) into your hand, and drop to 1st gear.",
    "a": "<p>The Stress goes into your <em>hand</em>, not your deck.</p>"
   },
   {
    "q": "Does spinning out end my turn?",
    "r": "No — after repositioning you still do the Discard and Replenish steps.",
    "a": "<p>Your car goes back before the corner, you take the Stress and drop to 1st gear, then carry on with steps 8 and 9.</p>"
   }
  ]
 },
 {
  "c": "Boost, slipstream & adrenaline",
  "items": [
   {
    "q": "How often can I Boost?",
    "r": "Once per turn, for 1 Heat.",
    "a": "<p>Flip cards off your draw deck, discarding non-Speed cards, until a Speed card appears, and add its value to your move.</p>"
   },
   {
    "q": "Can I Boost if I have no Heat in my Engine?",
    "r": "No — with no Heat to pay, Boost simply isn't available.",
    "a": "<p>Unlike a corner, there's no spin-out; you just can't choose it.</p>"
   },
   {
    "q": "When exactly can I Slipstream?",
    "r": "When you end your move next to another car or in the space directly behind one — then you may move exactly 2 more spaces.",
    "a": "<p>It's optional and happens in step 6, after React, so you can Boost first and then slipstream on top.</p>"
   },
   {
    "q": "Who gets Adrenaline?",
    "r": "The last car to move each round — or the last two cars in a race of 5 or more cars.",
    "a": "<p>It gives 1 extra space of movement (before or after your Boost) and 1 extra Cooldown, both used in your React step. It can't be saved for a later round.</p>"
   },
   {
    "q": "As cars finish, does Adrenaline shift to the new last cars?",
    "r": "The number of Adrenaline cars is set by how many cars started the race, not how many are still running.",
    "a": "<p>So in a 5-car race, the last two cars still on track keep receiving Adrenaline to the end.</p>"
   }
  ]
 },
 {
  "c": "Movement & blocking",
  "items": [
   {
    "q": "Can another car block me from moving through it?",
    "r": "No — cars never stop you passing through them.",
    "a": "<p>Blocking only affects where you <em>end</em> your move, never whether you can travel through a space.</p>"
   },
   {
    "q": "What if every spot in the space I'd end on is taken?",
    "r": "You're blocked — stop in the first space behind with a free spot.",
    "a": "<p>Take the free spot closest to the Race Line in that space. You end up short of where your cards would have carried you.</p>"
   },
   {
    "q": "If two cars are side by side, which one is ahead?",
    "r": "The car on the spot closest to the Race Line, for all purposes.",
    "a": "<p>That covers turn order and the finishing tiebreaker. Whenever you have a choice of spot, you take the one closest to the Race Line.</p>"
   },
   {
    "q": "In what order do cars take their turns?",
    "r": "Front car first, back through the field to last place.",
    "a": "<p>Steps 1 and 2 are simultaneous; steps 3–9 are resolved one player at a time in race order.</p>"
   }
  ]
 },
 {
  "c": "Finishing & winning",
  "items": [
   {
    "q": "How do I win?",
    "r": "Be the first car across the finish line after the number of laps printed on the board.",
    "a": "<p>No points and no scoring — it's purely a race.</p>"
   },
   {
    "q": "What if two cars finish in the same round?",
    "r": "The car furthest ahead wins; side by side, the spot closest to the Race Line wins.",
    "a": "<p>Cars resolve front to back, so this comes up more often than you'd expect on the last lap.</p>"
   },
   {
    "q": "Can I slipstream across the finish line?",
    "r": "No — you can't slipstream across the finish line or after crossing it.",
    "a": "<p>It closes off the obvious last-corner trick. Say it out loud before the final lap.</p>"
   },
   {
    "q": "Do corner speed limits still apply after I've crossed the finish line?",
    "r": "No — ignore corner limits after the finish line and move as far as you can.",
    "a": "<p>At that point you're only going as far past the line as possible for placings.</p>"
   },
   {
    "q": "What happens to a car that has finished?",
    "r": "At the end of the round, it comes off the track and goes on the Hall of Fame in finishing order.",
    "a": "<p>Play continues until every car has finished, so you get a full finishing order, not just a winner.</p>"
   }
  ]
 },
 {
  "c": "Garage, upgrades & modules",
  "items": [
   {
    "q": "What replaces the Starting Upgrades when we play with the Garage?",
    "r": "Three upgrades you draft before the race — the Starting Upgrades stay in the box.",
    "a": "<p>This is why the two sets should live in separate bags. Mixing them is the classic Garage-night mistake.</p>"
   },
   {
    "q": "How does the Garage draft work?",
    "r": "Three rounds; each round lay out players + 3 cards (8 at 5 players) and pick one each — last car first in rounds 1 and 3, pole car first in round 2.",
    "a": "<p>Clear the leftovers between rounds. Grid position comes from the random starting-grid placement, so the draft advantage swings back and forth.</p>"
   },
   {
    "q": "Should our first Garage race use Regular or Advanced upgrades?",
    "r": "Regular only — Advanced cards stack several effects and slow the table down.",
    "a": "<p>If the draft feels like too much on the night, the rulebook's shortcut is to deal each player 3 random Regular upgrades and start.</p>"
   },
   {
    "q": "How do I resolve an upgrade card with several symbols?",
    "r": "Symbols with the mandatory icon must be done; the rest are optional, in any order — resolve symbols first, then choose the speed on any card that offers a choice.",
    "a": "<p>The mandatory symbol is the price of a strong card; don't let anyone skip it.</p>"
   },
   {
    "q": "When do Weather and Road Conditions tokens get drawn?",
    "r": "During setup, before the Garage draft and before anyone takes their Heat and Stress.",
    "a": "<p>They change what car you want to build, and Weather can change how many Heat and Stress cards each car takes.</p>"
   }
  ]
 }
]);

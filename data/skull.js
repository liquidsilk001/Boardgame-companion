/* FAQ for Skull.
   Shape: { c: "Category", items: [ { q: "Question", r: "One-line ruling", a: "<p>Longer explanation (HTML)</p>" } ] }
   <em> inside an answer renders as a bold warning-coloured phrase. */
TableAids.faq("skull", [
 {
  "c": "Placing discs",
  "items": [
   {
    "q": "Does everyone place a disc at the very start of each round?",
    "r": "Yes — one disc each, face-down, all at the same time, before anyone can bid.",
    "a": "<p>The opening placement is mandatory and simultaneous. Only after it do turns go clockwise from the start player.</p>"
   },
   {
    "q": "On my turn, can I bid even though I still have discs in hand?",
    "r": "Yes — starting the bidding is always an option on your turn.",
    "a": "<p>You are never forced to keep adding discs. Bidding only becomes <em>compulsory</em> when every disc you own is already on your mat.</p>"
   },
   {
    "q": "Once someone has bid, can I still add a disc instead?",
    "r": "No. After the first bid, the only options are raise or pass.",
    "a": "<p>The first bid ends the placing phase for everyone. From then on, each player in turn either bids higher or passes.</p>"
   },
   {
    "q": "Should my discs be stacked so people can count them?",
    "r": "Yes — offset each new disc slightly so every stack's size is visible.",
    "a": "<p>How many discs each player has down is open information. Only the faces are secret.</p>"
   }
  ]
 },
 {
  "c": "Bidding",
  "items": [
   {
    "q": "Is there a maximum bid?",
    "r": "Yes — never more than the total number of discs on the table this round.",
    "a": "<p>Count every disc placed by every player; that total is the ceiling. The Quick ref tab has a counter for it.</p>"
   },
   {
    "q": "What happens if someone bids the maximum?",
    "r": "Bidding ends immediately and that player is the Challenger.",
    "a": "<p>Nobody can raise a bid that already equals every disc on the table, so there is nothing left to bid on.</p>"
   },
   {
    "q": "What are my options when someone has already bid?",
    "r": "Raise to a higher number, or pass. You can't match a bid.",
    "a": "<p>Passing is permanent for the rest of the round. Bidding continues clockwise until all but one player has passed.</p>"
   },
   {
    "q": "Who becomes the Challenger?",
    "r": "The last player left in the bidding — the highest bidder.",
    "a": "<p>That player must now make good on the bid by flipping discs.</p>"
   }
  ]
 },
 {
  "c": "Revealing discs",
  "items": [
   {
    "q": "Which discs do I flip first?",
    "r": "Your own — all of them, top-down, before touching anyone else's.",
    "a": "<p>If your own stack hides your skull, you fail before you ever reach an opponent. That is why a player sometimes places their skull and then bids high: it baits others into outbidding them.</p>"
   },
   {
    "q": "After my own stack, how do I pick the rest?",
    "r": "Freely, one at a time — but always the top disc of whichever stack you choose.",
    "a": "<p>You can switch between opponents' stacks after every flip. You just can't dig into the middle of a stack.</p>"
   },
   {
    "q": "What happens the moment a skull is revealed?",
    "r": "You stop immediately — the challenge has failed.",
    "a": "<p>No more discs are flipped. Apply the penalty and start a new round.</p>"
   }
  ]
 },
 {
  "c": "Winning, losing & the next round",
  "items": [
   {
    "q": "How many challenges do I need to win?",
    "r": "Two. The first player to win two challenges wins the game.",
    "a": "<p>Flip your mat after your first win so the whole table can see you're one away.</p>"
   },
   {
    "q": "I flipped someone else's skull. What do I lose?",
    "r": "The skull's owner takes one of your discs at random and discards it face-down, unseen.",
    "a": "<p>Your discs are mixed face-down so the owner can't choose a rose or skull on purpose. The discarded disc is out of the game and is never shown to anyone.</p>"
   },
   {
    "q": "I flipped my own skull. What do I lose?",
    "r": "You choose which one of your own discs to discard.",
    "a": "<p>It's still discarded face-down, so the other players don't learn whether you kept your skull.</p>"
   },
   {
    "q": "After losing a disc, do I know whether I still have my skull?",
    "r": "Yes — you take your remaining discs back into your hand. Only the other players are left guessing.",
    "a": "<p>That asymmetry is the point: a player with three discs <em>might</em> be all roses now, and only they know.</p>"
   },
   {
    "q": "When is a player eliminated?",
    "r": "When they lose their last disc.",
    "a": "<p>If eliminations leave only one player with discs, that player wins — even without two challenge wins.</p>"
   },
   {
    "q": "Who starts the next round?",
    "r": "The Challenger from the round just played — whether they won or lost.",
    "a": "<p>Everyone picks their discs back up first. If the Challenger was eliminated, the player whose skull knocked them out starts instead.</p>"
   }
  ]
 }
]);

/* FAQ for long-shot. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML). */
TableAids.faq("long-shot", [
 {
  "c": "The roll & moving horses",
  "items": [
   {
    "q": "Who rolls the dice?",
    "r": "Only the active player rolls, but every player then takes one action off that roll, starting with the roller and going clockwise.",
    "a": "<p>The 8-sided horse die picks which horse moves; the movement die says how far. When everyone has acted, the dice pass to the left.</p>"
   },
   {
    "q": "What are the X's on the horse cards?",
    "r": "Links: when that card's horse is rolled, every horse marked with an X on its card also moves one space.",
    "a": "<p>Printed X's and X's added with a Jersey action work exactly the same. When several horses move, resolve them lowest number first.</p>"
   },
   {
    "q": "Does everyone move the horses on their own board?",
    "r": "No — the horses move once, on the shared track board; your own board tracks only your concessions, bets, helmets, jerseys and money.",
    "a": "<p>There's one race everyone watches. Owning a horse only changes who gets its power and its purse.</p>"
   },
   {
    "q": "Can horses share a space, or be pushed back behind the start?",
    "r": "Horses can share a space; backward movement stops at the start/finish line.",
    "a": "<p>Backward movement comes from concession bonuses and some horse powers.</p>"
   }
  ]
 },
 {
  "c": "Your one action",
  "items": [
   {
    "q": "Can I take more than one action in a round?",
    "r": "No — one action per player per round, and it must match the horse die unless you use a horseshoe.",
    "a": "<p>Choose from Concession, Bet, Buy, Jersey or Helmet. Several players may take the same action. Skipping your action to erase a horseshoe counts as your action.</p>"
   },
   {
    "q": "How much can I bet?",
    "r": "$1, $2 or $3 per Bet action, paid from your money; a later bet on the same horse is added to the total.",
    "a": "<p>You need the cash to place it. Free Bets (from your starting card or concession bonuses) cost nothing but follow the same rules: <em>never on a finished horse</em>, and not past the no-bet line unless you own that horse's helmet.</p>"
   },
   {
    "q": "What does completing a concession row or column do?",
    "r": "You take that line's bonus immediately — one bonus for each row or column you complete.",
    "a": "<p>Bonuses include cash, a Free Bet, a free Helmet or Jersey action, a free horse from the Market, or moving horses forward or back. Diagonals don't count. Concession movement can <em>never</em> carry a horse across the finish line.</p>"
   },
   {
    "q": "How do horseshoes work?",
    "r": "Cross one off to use any horse number for your action instead of the rolled one; if you're stuck, you can spend your action erasing a used horseshoe to get it back.",
    "a": "<p>You have three. Erasing one is your whole action for that round, but it's available again on a later turn.</p>"
   },
   {
    "q": "What does a Jersey do?",
    "r": "Mark that horse's jersey, then add an X to any horse on that horse's card, so it now moves that horse along too.",
    "a": "<p>The new X works exactly like a printed one, for everyone. A jersey plus the same horse's helmet is also worth $5 at the end.</p>"
   },
   {
    "q": "Can I buy any horse?",
    "r": "Only a horse still in the Market — not one another player owns, and never a finished horse.",
    "a": "<p>Pay its price and put the card in front of you. Its power works only while someone owns it; \"when bought\" effects happen straight away.</p>"
   }
  ]
 },
 {
  "c": "Betting & the no-bet line",
  "items": [
   {
    "q": "What is the red no-bet line?",
    "r": "Once a horse passes it, nobody can bet on it unless they own that horse's helmet.",
    "a": "<p>It stops last-second betting on a horse that's about to win. The helmet is the only way round it, which makes helmets valuable on likely winners.</p>"
   },
   {
    "q": "What happens to bets on a horse past the no-bet line that doesn't finish?",
    "r": "You get the bet back (1×); a bet on a horse that never reached the line pays nothing.",
    "a": "<p>Only horses that finish 1st–3rd pay their odds.</p>"
   },
   {
    "q": "Why get the jersey and helmet for the same horse?",
    "r": "Each horse where you have both scores a $5 jockey set at the end, on top of what they do in the race.",
    "a": "<p>The jersey adds a movement link; the helmet unlocks late betting.</p>"
   }
  ]
 },
 {
  "c": "Finishing & scoring",
  "items": [
   {
    "q": "When does the race end?",
    "r": "When the third horse crosses the finish line, finish the current round — everyone still takes their action — then score.",
    "a": "<p>After the third finisher, <em>no other horse can finish</em>: any horse that would cross stops just short of the line and the extra movement is lost.</p>"
   },
   {
    "q": "What can move a horse across the finish line?",
    "r": "Only the dice roll or an X link on a horse card — never a concession bonus or a horse power.",
    "a": "<p>Concession and power movement stops just short of the line. X's added with a Jersey count as links.</p>"
   },
   {
    "q": "How do bet payouts work?",
    "r": "Multiply each bet by the odds printed for that horse's finishing place.",
    "a": "<p>Odds depend on the horse-card set in use. Long shots carry far bigger multipliers than favourites, so a small bet on a long shot that places can outscore everything else on your board.</p>"
   },
   {
    "q": "What do I get for owning a winning horse?",
    "r": "A purse of $35, $25 or $15 for owning the 1st-, 2nd- or 3rd-place horse, for each one you own.",
    "a": "<p>That's separate from any bets you placed on it. Some horses also have powers that score at the end.</p>"
   },
   {
    "q": "Who wins ties?",
    "r": "The tied player who owns the horse that placed highest.",
    "a": "<p>Total purses, bet payouts, bets returned, jockey sets, end-of-game horse powers and money on hand; the highest total wins.</p>"
   }
  ]
 },
 {
  "c": "Solo mode",
  "items": [
   {
    "q": "How does the one-player game work?",
    "r": "You race the AI tycoon Roland Wright, who uses the solo board and starts with $20.",
    "a": "<p>Play your action as normal, then find Roland's action on the solo board using the movement die and horse die just rolled, and carry it out.</p>"
   },
   {
    "q": "Does Roland use horse powers or concessions?",
    "r": "No — Roland buys horses but never uses their powers, and he has no concession grid.",
    "a": "<p>If an action on his board is impossible, he takes the default (*) action at the bottom of that column instead. Some actions tell you to re-roll the horse die for him.</p>"
   },
   {
    "q": "Who wins the solo game?",
    "r": "Whoever has more money when the race ends — you or Roland.",
    "a": "<p>Score Roland's bets, purses and money the usual way and compare totals.</p>"
   }
  ]
 }
]);

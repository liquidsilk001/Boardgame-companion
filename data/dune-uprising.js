/* FAQ for Dune: Imperium – Uprising (6-player team game first).
   Shape: { c: "Category", items: [ { q: "Question", r: "One-line ruling", a: "<p>Longer explanation (HTML)</p>" } ] }
   <em> inside an answer renders as a bold warning-coloured phrase. */
TableAids.faq("dune-uprising", [
 {
  "c": "6 players: teams",
  "items": [
   {
    "q": "How does a team win?",
    "r": "Add the 3 scores in each team. The higher total wins.",
    "a": "<p>Each player moves their own score during the game. The total only matters at the end.</p><p>The first player to 10 ends the game, but <em>their team can still lose</em>.</p>"
   },
   {
    "q": "What is a Commander?",
    "r": "The team leader: Muad’Dib or Shaddam. A Commander has no army.",
    "a": "<p>Commanders send Agents, buy cards and collect resources like everyone else. Troops, swords and Influence on the main board go to one of their Allies.</p>"
   },
   {
    "q": "Which Ally does the Commander activate?",
    "r": "The Ally shown by the arrow on the Agent token.",
    "a": "<ul><li><strong>Left arrow:</strong> skip the enemy on your left. The next player is your Ally.</li><li><strong>Right arrow:</strong> the same, on the right.</li><li><strong>Swordmaster (2 arrows):</strong> you choose.</li><li><strong>Reveal turn:</strong> you choose.</li></ul>"
   },
   {
    "q": "Who gets the Solari, spice, water and cards on a Commander’s turn?",
    "r": "The Commander keeps them.",
    "a": "<p>The activated Ally only gets things the Commander cannot use: troops, sandworms, swords and Influence on the main board.</p>"
   },
   {
    "q": "Who decides to send the new troops to the Conflict?",
    "r": "The activated Ally decides.",
    "a": "<p>The normal limit is the same: all units recruited this turn, plus up to 2 from that Ally’s garrison.</p>"
   },
   {
    "q": "Can I give a teammate spice, water, Solari or cards?",
    "r": "Only with the Trade icon, or a card that says so.",
    "a": "<p>The Trade icon is on Economic Support and on some cards. Choose 1 teammate. Each of you may give the other <em>one type</em> of thing: Intrigue cards, spice, water or Solari. Giving nothing is allowed.</p><p>Example of a card: with Threaten Spice Production, Muad’Dib’s Allies may help pay the spice.</p>"
   },
   {
    "q": "Can teammates talk about plans?",
    "r": "Yes, but openly. Secret talking is not recommended.",
    "a": "<p>The rulebook recommends no whispering, no texting and no showing cards in private. Your group may choose other rules.</p>"
   },
   {
    "q": "Do two Allies on one team add their strength?",
    "r": "No. Each Ally fights alone.",
    "a": "<p>So one team can win prize 1 and prize 2 in the same battle.</p>"
   },
   {
    "q": "Can a Commander win a battle or a Conflict card?",
    "r": "No. Only Allies can.",
    "a": "<p>Commanders also do not get Objective cards. So they never make matching pairs.</p>"
   },
   {
    "q": "How does a Commander have Influence with the 4 main Factions?",
    "r": "Use the better of the two Allies.",
    "a": "<p>If one Ally has 1 and the other has 3, the Commander counts as having 3. This is true even when the other Ally is activated. It helps with cards and with spaces that need 2 Influence.</p>"
   },
   {
    "q": "Emperor and Fremen icons: which Faction do I use?",
    "r": "Emperor icon means Great Houses. Fremen icon means Fringe Worlds.",
    "a": "<p>There are two exceptions. Shaddam may use his Emperor board with the Emperor icon. Muad’Dib may use his Fremen board with the Fremen icon.</p>"
   },
   {
    "q": "Can other players use a Commander’s personal board?",
    "r": "No. Only that Commander can send Agents there.",
    "a": "<p>Allies also cannot move the cube on it. But the rewards at steps 1 and 3 go to <em>the whole team</em>.</p>"
   },
   {
    "q": "What is the Throne Row?",
    "r": "A second row of cards. Only Shaddam and his Allies can buy from it.",
    "a": "<p>At the start of the game, Shaddam moves 1 non-Fremen card there from the Imperium Row. His Imperial Tent card can move more. Refill the Imperium Row at once. The Throne Row has no size limit.</p>"
   },
   {
    "q": "A card says “opponent”. Is a teammate an opponent?",
    "r": "No. Opponents are the players on the other team.",
    "a": "<p>The English rules do not say this directly. The official Japanese 6-player rules (second printing) do.</p>"
   }
  ]
 },
 {
  "c": "Sending an Agent",
  "items": [
   {
    "q": "Can I go to a space that already has an Agent?",
    "r": "No, not without a Spy.",
    "a": "<p>This is also true when the Agent belongs to a teammate. A connected Spy lets you go in. See “Spies”.</p>"
   },
   {
    "q": "My card shows several icons. Do I use all of them?",
    "r": "No. Choose one icon and send one Agent.",
    "a": "<p>One card never sends two Agents.</p>"
   },
   {
    "q": "I cannot pay the cost. Can I still go there?",
    "r": "No. You must be able to pay before you get anything.",
    "a": "<p>You cannot use the reward from the space, or from your card, to pay for that same space.</p>"
   },
   {
    "q": "In what order do I take the effects?",
    "r": "Any order you like.",
    "a": "<p>You get the space’s effect and the Agent effect on your card. On a Faction space, you also go up 1.</p>"
   },
   {
    "q": "What does an arrow in an effect mean?",
    "r": "Pay what is before the arrow to get what is after it.",
    "a": "<p>You do not have to pay. You can do it only <em>once</em> per turn.</p>"
   },
   {
    "q": "Must I use all my Agents?",
    "r": "No. You can take your Reveal turn early.",
    "a": "<p>But after your Reveal turn, you have no more turns this round.</p>"
   },
   {
    "q": "How does the Swordmaster work with 6 players?",
    "r": "You can use the extra Agent only once in the game.",
    "a": "<p>It costs 8 Solari, or 6 if any player already has one. After the round where you send it to a space, put it back in the box. If you did not use it, keep it for later.</p><p>You keep the bonus token until the game ends. It gives 2 swords on every Reveal turn. A Commander gives those swords to the Ally they activate.</p>"
   }
  ]
 },
 {
  "c": "Spies",
  "items": [
   {
    "q": "Where can I put a Spy?",
    "r": "On any empty eye circle on the board.",
    "a": "<p>These circles are called observation posts. Some effects only allow one kind of space. If you have no Spies left, you may first take one back.</p>"
   },
   {
    "q": "What can I do with a Spy later?",
    "r": "Take it back to enter a full space, or to draw 1 card.",
    "a": "<ul><li><strong>Infiltrate:</strong> enter a connected space where another player has an Agent.</li><li><strong>Gather Intelligence:</strong> draw 1 card when you send an Agent to a connected space. Do this before other effects.</li></ul>"
   },
   {
    "q": "Can one Spy do both?",
    "r": "No. You need two connected Spies to do both.",
    "a": "<p>Some spaces connect to two eye circles, so this is possible there. You cannot use two Spies to draw 2 cards.</p>"
   },
   {
    "q": "My card has the Spy icon. Do I lose the Spy?",
    "r": "No. The Spy stays on the board.",
    "a": "<p>The icon lets you send an Agent to any space connected to one of your Spies.</p>"
   }
  ]
 },
 {
  "c": "Troops and sandworms",
  "items": [
   {
    "q": "How many troops can I send to the Conflict?",
    "r": "All units you got this turn, plus up to 2 from your garrison.",
    "a": "<p>You can do this only when an Agent goes to a Combat space (crossed swords). One exception: troops from Military Support may go to the Conflict at once, but then you cannot add more from the garrison.</p>"
   },
   {
    "q": "I have no troops left in my supply. Can I get more?",
    "r": "No. Wait until some come back.",
    "a": "<p>Troops come back to your supply after a battle.</p>"
   },
   {
    "q": "How do I get a sandworm?",
    "r": "You need Maker Hooks. Then go to Hagga Basin or Deep Desert.",
    "a": "<p>Hagga Basin gives 1 sandworm. Deep Desert gives 2. They go straight into the Conflict. They never go to a garrison. You keep your Maker Hooks.</p><p>Get Maker Hooks at Sietch Tabr. You need 2 Influence first.</p>"
   },
   {
    "q": "Can Shaddam’s team use sandworms?",
    "r": "Not in the normal way. This team can never get Maker Hooks.",
    "a": "<p>Shaddam’s personal board says this. A card that calls a sandworm without asking for Maker Hooks is not explained in the 6-player rules. <em>Agree on it before you play.</em></p>"
   },
   {
    "q": "What does the Shield Wall do?",
    "r": "It stops sandworms at three places.",
    "a": "<p>The places are Arrakeen, Spice Refinery and Imperial Basin. If the Conflict card is for one of them, nobody can call a sandworm there. When the Shield Wall is removed, it is gone for the whole game.</p>"
   },
   {
    "q": "If I call a sandworm, do I still get spice?",
    "r": "You get the extra spice, but not the basic spice.",
    "a": "<p>At Hagga Basin and Deep Desert you choose: basic spice <strong>or</strong> sandworms. The extra spice on the space is always yours.</p>"
   }
  ]
 },
 {
  "c": "Reveal turn and buying",
  "items": [
   {
    "q": "When do I buy cards?",
    "r": "On your Reveal turn, with Persuasion.",
    "a": "<p>Persuasion is the blue number. Buy as many cards as you can pay for. Any Persuasion you do not use is lost.</p>"
   },
   {
    "q": "Can I use a new card right away?",
    "r": "No. It goes to your discard pile.",
    "a": "<p>You will draw it after you shuffle your deck again.</p>"
   },
   {
    "q": "Can I buy a card that just came into the row?",
    "r": "Yes, if you still have enough Persuasion.",
    "a": "<p>Refill the Imperium Row as soon as someone buys a card.</p>"
   },
   {
    "q": "I draw a card during my Reveal turn. What now?",
    "r": "Show it and use it now.",
    "a": "<p>If you draw a card <strong>after</strong> your Reveal turn, keep it for the next round. You still draw 5 more.</p>"
   },
   {
    "q": "A Commander reveals before their Ally. Do the swords still count?",
    "r": "Yes. The Ally marks the strength now and adds more later.",
    "a": "<p>But if the Ally has no units in the Conflict on their own Reveal turn, their strength becomes 0.</p>"
   }
  ]
 },
 {
  "c": "Battle",
  "items": [
   {
    "q": "Who can play Combat Intrigue cards?",
    "r": "Players with at least 1 unit in the Conflict.",
    "a": "<p>Start with the First Player and go clockwise. You may play after passing. Stop when everyone passes in a row.</p><p>A Commander may play a card for one Ally who has a unit in the Conflict.</p>"
   },
   {
    "q": "We tie for 1st place. What happens?",
    "r": "All tied players take prize 2. Nobody wins the card.",
    "a": "<p>If exactly 2 players tie for 1st, the others can still win prize 3. If 3 or more tie, there are no other prizes.</p>"
   },
   {
    "q": "Two Allies of the same team tie. What happens?",
    "r": "One may step back. The other takes the better prize.",
    "a": "<p>For 1st place, one Ally wins and the other takes prize 2. For 3rd place, the Ally who steps back gets nothing.</p>"
   },
   {
    "q": "What happens with other ties?",
    "r": "Tie for 2nd: all tied players take prize 3. Tie for 3rd: nothing.",
    "a": "<p>The winner of prize 1 still keeps it.</p>"
   },
   {
    "q": "What does a sandworm do for prizes?",
    "r": "It doubles the prize you take.",
    "a": "<p>It also works for 2nd and 3rd prize. If the prize says “pay for a reward”, you may pay twice. It does <em>not</em> double a control flag or a battle picture.</p>"
   },
   {
    "q": "Where do my troops go after the battle?",
    "r": "To your supply, not to your garrison.",
    "a": "<p>All troops in the Conflict go back, also for the winner. Sandworms go to the bank.</p>"
   },
   {
    "q": "My strength is more than 20. How do I show it?",
    "r": "Turn your Combat marker to the +20 side and start again.",
    "a": "<p>For example, 23 is the +20 side on space 3.</p>"
   },
   {
    "q": "What is control of a place?",
    "r": "Your flag gives you a small bonus each time someone goes there.",
    "a": "<p>You get 1 Solari at Arrakeen or Spice Refinery, and 1 spice at Imperial Basin. If a new Conflict is about your place, you may put 1 troop there for free, from your supply.</p>"
   }
  ]
 },
 {
  "c": "Influence and Alliance",
  "items": [
   {
    "q": "When do I get a point from a track?",
    "r": "When you reach 2.",
    "a": "<p>If you go below 2, you lose that point.</p>"
   },
   {
    "q": "Do I keep the bonus at 4 if I go down?",
    "r": "Yes. You keep the bonus, but you can lose the Alliance.",
    "a": "<p>The bonus is the small picture beside space 4.</p>"
   },
   {
    "q": "How can I lose an Alliance token?",
    "r": "When an opponent goes higher than you.",
    "a": "<p>If they only reach the same space, you keep it. You can also lose it by going down: when a tied player is now above you, or when you fall to 3 or lower.</p>"
   }
  ]
 },
 {
  "c": "Contracts and Intrigue",
  "items": [
   {
    "q": "When is a contract done?",
    "r": "When you do its task, on a turn after you took it.",
    "a": "<p>If you must go to a space, you need the contract <em>before</em> you send the Agent. Take the reward, then turn the contract face down. One Agent can finish several contracts for the same space.</p><p>A contract marked “Immediate” is done as soon as you take it.</p>"
   },
   {
    "q": "What are the Sardaukar contracts?",
    "r": "Two special contracts. Only Shaddam can take them.",
    "a": "<p>When Shaddam takes a contract, he may take one of these instead of a contract from the board. He does not own them at the start.</p>"
   },
   {
    "q": "There are no contracts left. What do I get?",
    "r": "2 Solari.",
    "a": "<p>This is printed on the board where the contracts were.</p>"
   },
   {
    "q": "When can I play an Intrigue card?",
    "r": "It depends on the word at the bottom of the card.",
    "a": "<ul><li><strong>Plot:</strong> on your own Agent turn or Reveal turn.</li><li><strong>Combat:</strong> during the battle.</li><li><strong>Endgame:</strong> when the game ends.</li></ul>"
   },
   {
    "q": "Is there a limit to Intrigue cards?",
    "r": "No, but 4 or more is dangerous.",
    "a": "<p>When an opponent goes to Secrets, they take 1 random Intrigue card from each opponent with 4 or more.</p>"
   }
  ]
 },
 {
  "c": "End of the game",
  "items": [
   {
    "q": "When does the game end?",
    "r": "At the end of a round, if any player has 10 points or the Conflict deck is empty.",
    "a": "<p>With 6 players the game is at most 9 rounds. Always finish the round.</p>"
   },
   {
    "q": "The teams have the same total. Who wins?",
    "r": "Compare spice, then Solari, then water, then troops in garrisons.",
    "a": "<p>Add up what each whole team has.</p>"
   },
   {
    "q": "Which Endgame cards can a Commander use?",
    "r": "Not the ones that need a Conflict card.",
    "a": "<p>Crysknife, Desert Mouse and Ornithopter do not work at the end for a Commander. Trade them to an Ally before the game ends. CHOAM Profits, Secure Spice Trade and Shadow Alliance can work.</p>"
   },
   {
    "q": "Can I have more than 12 points?",
    "r": "Yes. Keep counting.",
    "a": "<p>The track stops at 12, but your score does not.</p>"
   }
  ]
 }
]);

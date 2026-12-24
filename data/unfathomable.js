/* FAQ for unfathomable. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML).
   Grouped by what is happening at the table right now.
   Source: official Learn to Play book and Rules Reference (base game). */
TableAids.faq("unfathomable", [
 {
  "c": "Setting up",
  "items": [
   {
    "q": "How many loyalty cards go in the deck?",
    "r": "Always 2 per player: 6, 8, 10 or 12 cards for 3, 4, 5 or 6 players.",
    "a": "<p>Hybrids: 1 with 3 or 4 players, 2 with 5 or 6 players. Cultist: 1 with 4 or 6 players only. The rest are Human cards. See the table in Setup.</p>"
   },
   {
    "q": "How many traitors will there be?",
    "r": "3 players: 1. 4 or 5 players: up to 2. 6 players: up to 3.",
    "a": "<p>One person can hold two traitor cards, so there can be fewer. A first game has no Cultist, so take away 1 with 4 or 6 players. Before the halfway deal there may be no traitor at all. After it, there is always at least one.</p>"
   },
   {
    "q": "Do we deal loyalty cards before the first turn?",
    "r": "Standard game: yes. First learning game: no, deal them after everyone has had one turn.",
    "a": "<p>The first game gives everyone one safe turn to ask questions. Until then, play as a loyal human.</p>"
   },
   {
    "q": "How many cards are in my starting hand?",
    "r": "The first player has none; everyone else has 5 in a first game, or 3 in a standard game.",
    "a": "<p>First game: draw the 5 cards on your sheet. Standard game: choose any 3 of those 5. The first player draws a full set at once, because their turn starts.</p>"
   },
   {
    "q": "What if we do not want the Cultist?",
    "r": "Use 1 more Human card instead, and start with fuel 7, food 6, sanity 6 and souls 7.",
    "a": "<p>This is an official variant for 4 or 6 players (Appendix I). In a first game you also swap the Cultist for a Human card, but the first-game setup keeps all dials at 8.</p>"
   }
  ]
 },
 {
  "c": "On my turn",
  "items": [
   {
    "q": "How far can I move with one action?",
    "r": "To any deck or inside space on the ship, except the Brig and the Sick Bay.",
    "a": "<p>There is no distance limit. You can never move into the water or the Deep. If you are in the Brig, you cannot use the move action.</p>"
   },
   {
    "q": "Can I do the same action twice?",
    "r": "Yes, but a room's action can be used only once per turn.",
    "a": "<p>Abilities that say \"Limit once per turn\" also work only once.</p>"
   },
   {
    "q": "Can I use a room when a Deep One is in it?",
    "r": "No, a Deep One or a revealed traitor blocks the room.",
    "a": "<p>Remove it first. The Brig is different: a revealed traitor there does not stop a human from using the Brig action.</p>"
   },
   {
    "q": "Can I play skill cards when it is not my turn?",
    "r": "Yes, if the card does not say \"Action:\".",
    "a": "<p>Read when the card can be used. A card that says \"Action:\" needs an action, so you usually use it on your own turn. Another player's card can sometimes give you an action.</p>"
   },
   {
    "q": "When do I discard down to 10 cards?",
    "r": "At the end of every turn, all players with more than 10 cards discard down to 10.",
    "a": "<p>This is for everybody, not only the player whose turn it is. During the turn you may hold more than 10.</p>"
   },
   {
    "q": "Can I trade items for free?",
    "r": "No, trading costs 1 action, and all traders must be in the same space.",
    "a": "<p>One action lets everybody in your space trade as many items as they want. You do not have to trade yourself. You cannot trade skill cards this way.</p>"
   },
   {
    "q": "How many Improvement items can I use?",
    "r": "Only one at a time: keep it face up and turn the others face down.",
    "a": "<p>The face-up one adds 1 card to what you draw each turn. You can change it at the start of your turn, or when you gain or lose an Improvement.</p>"
   }
  ]
 },
 {
  "c": "During a skill check",
  "items": [
   {
    "q": "Which cards help and which cards hurt?",
    "r": "Cards in the colours shown on the check are added; every other colour is subtracted.",
    "a": "<p>A blue card can help in one check and hurt in the next. Treachery cards always hurt.</p>"
   },
   {
    "q": "Who adds cards first?",
    "r": "The player to the left of the current player; the current player is always last.",
    "a": "<p>Each player has one chance. You may add any number of cards, or none. You cannot add more later.</p>"
   },
   {
    "q": "Where do the two extra cards come from?",
    "r": "From the chaos deck: 2 random cards go into every skill check.",
    "a": "<p>The chaos deck has 2 cards of each skill except treachery. When it is empty, build a new one at once.</p>"
   },
   {
    "q": "Is a bad card proof that there is a traitor?",
    "r": "No, one or two bad cards can come from the chaos deck.",
    "a": "<p>With three or more bad cards, a player added at least one. It could still be a mistake, or a human who had a plan.</p>"
   },
   {
    "q": "What does \"8+\" in the middle of a card mean?",
    "r": "It is a partial result: if you miss the target but have at least 8, do that text.",
    "a": "<p>A partial result is not a pass and not a fail. If a card text needs a pass or a fail, partial does not count.</p>"
   },
   {
    "q": "Our total is the same as the target number. Did we pass?",
    "r": "Yes, equal or higher is a pass.",
    "a": "<p>The same is true for the partial number and for attack rolls.</p>"
   },
   {
    "q": "What happens if a room's skill check fails?",
    "r": "Nothing happens, but the action and the cards are used.",
    "a": "<p>This is for the Captain's Cabin and the Brig. All players can add cards to these checks too.</p>"
   },
   {
    "q": "Can I say what cards I will add?",
    "r": "Only in a general way, such as \"I am helping a lot\" or \"a little\".",
    "a": "<p>Do not say the colour, number or title. After the check, do not say which cards were yours. This is a guideline in the rulebook, so agree on it before the game.</p>"
   },
   {
    "q": "Can everyone see how many cards I add?",
    "r": "Yes, the number of cards is always open information.",
    "a": "<p>The number of cards in your hand is open too. You must tell the truth about open information.</p>"
   }
  ]
 },
 {
  "c": "Mythos cards",
  "items": [
   {
    "q": "In what order do we do a Mythos card?",
    "r": "First the problem (the crisis), then the monster icon, then the track icon.",
    "a": "<p>Do each part fully before the next one. Then discard the card.</p>"
   },
   {
    "q": "The card names a character we do not have. What now?",
    "r": "Discard it and draw a new one.",
    "a": "<p>Do the same if that character is in the Brig, or is a revealed traitor. These character cards are green.</p>"
   },
   {
    "q": "Can I choose an option that we cannot fully do?",
    "r": "Yes, unless the card says you cannot.",
    "a": "<p>Do as much of it as you can. Read both options aloud before you choose.</p>"
   },
   {
    "q": "Do revealed traitors draw Mythos cards?",
    "r": "No, their turn has no Mythos step.",
    "a": "<p>This is one reason to stay hidden: more human turns means more Mythos cards.</p>"
   }
  ]
 },
 {
  "c": "Monsters are moving",
  "items": [
   {
    "q": "Does each Deep One attack and also move?",
    "r": "No, each Deep One does only one thing: the first one on the list that it can do.",
    "a": "<p>The list: 1 attack a human, 2 kill a passenger, 3 damage the room, 4 move. If it attacks and misses, it is finished.</p>"
   },
   {
    "q": "There are many Deep Ones. Who goes first?",
    "r": "The current player chooses the order, one Deep One at a time.",
    "a": "<p>The current player also chooses who is attacked if several humans are in the space.</p>"
   },
   {
    "q": "Where does a Deep One go when it is inside the ship?",
    "r": "One space towards the nearest room that is not damaged.",
    "a": "<p>If two rooms are equally near, it goes towards the higher number. It never enters the Brig or the Sick Bay.</p>"
   },
   {
    "q": "Father Dagon or Mother Hydra is in the Deep. What does the icon do?",
    "r": "Add 2 Deep Ones to the Deep; with 4 or more there, roll and move them out with that monster.",
    "a": "<p>The die shows which front water space they go to: 1–4 or 5–8. Only the monster on the icon goes with the Deep Ones. The other one stays.</p>"
   },
   {
    "q": "The Deep One icon appears, but no Deep Ones are on the board.",
    "r": "Add 2 Deep Ones to the Deep; with 4 or more there, roll and move every monster out.",
    "a": "<p>This time Father Dagon and Mother Hydra both go too, if they are in the Deep.</p>"
   },
   {
    "q": "Can we attack Father Dagon or Mother Hydra?",
    "r": "No, they can never be attacked.",
    "a": "<p>Push them away instead. Moving the travel token moves them back. The great spell at the end of the ritual track sends them to the Deep.</p>"
   },
   {
    "q": "What if there are no Deep One figures left?",
    "r": "If you must add Deep Ones and there are not enough, the game ends and the traitors win.",
    "a": "<p>There are 20 figures. Defeated Deep Ones go back to the supply, so keep fighting them. The number left in the supply is open information.</p>"
   }
  ]
 },
 {
  "c": "Someone is hurt",
  "items": [
   {
    "q": "What happens when I am defeated?",
    "r": "You move to the Sick Bay, and nobody is ever out of the game.",
    "a": "<p>You keep your cards, items and titles. The only cost: if you are still there when your turn starts, you draw 1 card instead of your full set.</p>"
   },
   {
    "q": "How do I leave the Sick Bay?",
    "r": "Use a normal move action.",
    "a": "<p>No check and no waiting. If another player gives you an action before your turn, you can leave early and then draw your full set.</p>"
   },
   {
    "q": "What do I roll to win a fight?",
    "r": "4 or more against a Deep One, 6 or more against any player.",
    "a": "<p>The die has 8 sides. The 6 is the same when a Deep One attacks a human, when a traitor attacks a human, and when a human attacks a revealed traitor.</p>"
   },
   {
    "q": "What happens to a passenger who is defeated?",
    "r": "Turn the token over, lose 1 resource for each icon, and remove the token from the game.",
    "a": "<p>One token shows an X. You lose nothing for it. A rescued passenger is different: it goes back to the supply, face down.</p>"
   },
   {
    "q": "What does \"risk a passenger\" mean?",
    "r": "Roll the die and put 1 passenger, face down, on the deck space with that number.",
    "a": "<p>For 2 passengers, roll 2 times. If you must risk one to pay for an action and the supply is empty, you cannot use that action.</p>"
   }
  ]
 },
 {
  "c": "Damage and repair",
  "items": [
   {
    "q": "What does a damaged room do?",
    "r": "Its room action stops working until somebody repairs it.",
    "a": "<p>People can still stand in it. Six damaged rooms at the same time end the game.</p>"
   },
   {
    "q": "How do I repair a room?",
    "r": "Stand in the room and use the action on the damage card.",
    "a": "<p>The card tells you what to discard. Then shuffle it back into the damage deck. You cannot repair while a Deep One or a revealed traitor is in the room.</p>"
   },
   {
    "q": "After a repair, can we use the room this turn?",
    "r": "Yes, a repair does not count as using the room.",
    "a": "<p>You still need an action for each. A repair and a room action use both of your actions.</p>"
   },
   {
    "q": "The room is already damaged. What now?",
    "r": "Damage the nearest room that is not damaged.",
    "a": "<p>If two rooms are equally near, take the higher number. The Brig and the Sick Bay can never be damaged.</p>"
   },
   {
    "q": "I am standing in a room when it gets damaged. Am I hurt?",
    "r": "Yes, if the card is Structural Damage: every human in that room is defeated.",
    "a": "<p>Other damage cards have different effects. Read the card. Some are removed from the game after use.</p>"
   }
  ]
 },
 {
  "c": "The ship travels",
  "items": [
   {
    "q": "We reached 12 distance. Did we win?",
    "r": "Not yet: the travel token must reach Arrive one more time.",
    "a": "<p>The token goes back to Start after the last waypoint. The ship can still be lost on this last leg.</p>"
   },
   {
    "q": "Which monsters move when the travel token moves forward?",
    "r": "Only monsters in the water: each goes 1 space towards the back of the ship.",
    "a": "<p>From the last water spaces they go to the Deep. Deep Ones on the ship do not move. If the token moves <em>back</em>, monsters do not move.</p>"
   },
   {
    "q": "Can the Captain show us the two waypoint cards?",
    "r": "No, the Captain looks in secret and may only call a card \"good\" or \"bad\".",
    "a": "<p>The Captain can lie about it. This is true for every card that a player looks at in secret.</p>"
   },
   {
    "q": "What does the ritual do to people?",
    "r": "Everyone on a deck space is defeated, and people inside the ship are safe.",
    "a": "<p>Humans on deck go to the Sick Bay. Revealed traitors on deck go to the Brig. Passengers on deck are lost. Deep Ones on deck and in the water are removed.</p>"
   },
   {
    "q": "Do spells go back into the deck?",
    "r": "No, each spell is removed from the game after it is cast.",
    "a": "<p>The other card you looked at goes to the bottom of the deck.</p>"
   }
  ]
 },
 {
  "c": "Loyalty cards",
  "items": [
   {
    "q": "I have one Human card and one Hybrid card. Which side am I on?",
    "r": "You are a traitor: one Hybrid card is enough.",
    "a": "<p>Only a player with <strong>only</strong> Human cards wins with the humans.</p>"
   },
   {
    "q": "When do we deal the second loyalty card?",
    "r": "Once, right after the waypoint that makes the distance total 6 or more.",
    "a": "<p>First do what the waypoint card says. Then deal 1 card to each player. The rulebook calls this the Awakening phase.</p>"
   },
   {
    "q": "Does a revealed traitor get a second loyalty card?",
    "r": "Yes, but they must give it to a human of their choice.",
    "a": "<p>That human looks at it and keeps it. If there are several revealed traitors, start with the current player and go clockwise.</p>"
   },
   {
    "q": "When does the Cultist win?",
    "r": "When the ship is lost after the distance total is 12 or more.",
    "a": "<p>If the ship is lost earlier, the Hybrids win and the Cultist does not. It also counts if the ship is lost while you do the waypoint card that brings the total to 12. If one player has both cards, use the Hybrid rule. The Cultist can also reveal as a traitor.</p>"
   },
   {
    "q": "Can I look at my loyalty cards again?",
    "r": "Yes, at any time, but it can make other players suspicious.",
    "a": "<p>A good habit: everyone looks at the same time, for 30 seconds.</p>"
   },
   {
    "q": "Can I ask somebody \"Are you a traitor?\"",
    "r": "No, not directly, but you can say \"I think you are a traitor\".",
    "a": "<p>You can also ask yes-or-no questions about other secret things. The answer does not have to be true.</p>"
   }
  ]
 },
 {
  "c": "A traitor reveals",
  "items": [
   {
    "q": "Must a traitor reveal to win?",
    "r": "No, a hidden traitor can win too.",
    "a": "<p>Stay hidden, or reveal and attack in the open. There is no way back after you reveal.</p>"
   },
   {
    "q": "What happens to the traitor's other loyalty card?",
    "r": "Before distance 12 it goes to another player; at 12 or more the traitor keeps it face down.",
    "a": "<p>If that card is a Hybrid or Cultist, the other player is now a traitor. Then everyone looks at their own cards for 30 seconds, so nobody can see who changed.</p>"
   },
   {
    "q": "Can I reveal while I am in the Brig?",
    "r": "Yes, but most \"when you reveal\" effects do not work, and you cannot swap cards for treachery.",
    "a": "<p>Most reveal texts say \"if you are not in the Brig\". After that, you can leave the Brig by discarding cards worth 12 or more and using a move action.</p>"
   },
   {
    "q": "I revealed on my own turn. Is my turn over?",
    "r": "No, use any action you have left, but skip the Mythos card.",
    "a": "<p>Your next actions come from the traitor action list.</p>"
   },
   {
    "q": "What can a revealed traitor not do?",
    "r": "They cannot use their character sheet or any room, and they add only 1 card to each check.",
    "a": "<p>They can still use skill cards and items. They lose their titles and feat card, and they cannot hold a title again.</p>"
   },
   {
    "q": "What happens when we defeat a revealed traitor?",
    "r": "They go to the Brig, not the Sick Bay.",
    "a": "<p>To leave, they discard cards worth 12 or more in total, all at once, and then move.</p>"
   }
  ]
 },
 {
  "c": "Brig and titles",
  "items": [
   {
    "q": "How do we put someone in the Brig?",
    "r": "Use the Captain's Cabin and pass a skill check of 8 with influence and observation.",
    "a": "<p>Any human in that room can do it, not only the Captain. You do not need proof.</p>"
   },
   {
    "q": "How do I get out of the Brig?",
    "r": "Use the Brig action and pass a skill check of 8 with lore and strength.",
    "a": "<p>If you pass, move to any ship space. Normal move abilities do not work, unless the text says the word \"Brig\".</p>"
   },
   {
    "q": "What happens on my turn in the Brig?",
    "r": "You draw your full set and take 2 actions, but skip the problem on your Mythos card.",
    "a": "<p>You still do the monster icon and the track icon. If the icon is \"choose a track\", the Captain chooses.</p>"
   },
   {
    "q": "Can I use items or skill cards in the Brig?",
    "r": "Skill cards yes, items no.",
    "a": "<p>Your Improvement item does not give you an extra card there. You can add only 1 card to each skill check.</p>"
   },
   {
    "q": "Who gets the Captain card when the Captain is jailed?",
    "r": "The highest character on the back of the card who can hold it.",
    "a": "<p>Skip revealed traitors, people in the Brig and characters who are not in the game. The old Captain does not get it back after leaving the Brig.</p>"
   }
  ]
 },
 {
  "c": "The game ends",
  "items": [
   {
    "q": "How do the traitors win?",
    "r": "Any dial reaches 0, six rooms are damaged at once, or there are not enough Deep Ones to add.",
    "a": "<p>The game ends at once. Everyone with a Hybrid card wins. The Cultist wins too if the distance total is 12 or more.</p>"
   },
   {
    "q": "How do the humans win?",
    "r": "Collect 12 or more distance, then reach Arrive one more time.",
    "a": "<p>Everyone who has only Human cards wins together, even from the Brig or the Sick Bay.</p>"
   },
   {
    "q": "A dial would go above 10. What happens?",
    "r": "It stops at 10 and the extra is lost.",
    "a": "<p>All dials start at 8, so you can gain 2 at most at the start.</p>"
   },
   {
    "q": "How do we make the game easier?",
    "r": "Start all dials 2 higher to help the humans, or 2 lower to help the traitors.",
    "a": "<p>Both are official options (Appendix II). Decide before the game starts.</p>"
   }
  ]
 }
]);

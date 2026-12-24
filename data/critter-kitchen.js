/* FAQ for critter-kitchen. Shape: { c: "Category", items: [ { q, r, a } ] }
   q = question, r = one-line ruling, a = longer explanation (HTML).
   Source: official English rulebook from Cardboard Alchemy (base game). */
TableAids.faq("critter-kitchen", [
 {
  "c": "Setting up",
  "items": [
   {
    "q": "Which locations do we use?",
    "r": "The Soup Truck, the shops numbered 1 up to your player count, the Midnight Merchant and the Chef Academy.",
    "a": "<p>With 3 players that is shops 1, 2 and 3. The number is on the back. With 2 players, use the side marked \"2\" of the Midnight Merchant and the Chef Academy.</p>"
   },
   {
    "q": "What goes in the bag?",
    "r": "All ingredients, spices and rumor tokens.",
    "a": "<p>Soup, bisque, stars and the two circular Allspice Tokens stay out. The bag has 13 of each ingredient (2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 6, 7), 2 of each spice, and 3 of each rumor token.</p>"
   },
   {
    "q": "What is the Break Time card for?",
    "r": "Nothing in the base game. Put it back in the box.",
    "a": "<p>The rulebook tells you to return it during setup.</p>"
   },
   {
    "q": "Which critic is best for a first game?",
    "r": "The Mouse. Also remove the advanced rumors.",
    "a": "<p>This is the rulebook's own advice. Advanced rumors show a waiter with an orange cloth.</p>"
   }
  ]
 },
 {
  "c": "Sending chefs and picking",
  "items": [
   {
    "q": "Can I send two chefs to the same place?",
    "r": "No. You have only one card for each location.",
    "a": "<p>A zous-chef also needs its own place, so with a zous-chef you go to 4 different places.</p>"
   },
   {
    "q": "Who picks first?",
    "r": "The mouse, then the lizard, then the boar.",
    "a": "<p>Chefs that carry 1 item go first, then chefs that carry 2, then chefs that carry 3. If you are alone in your queue, take all your items at once.</p>"
   },
   {
    "q": "Two of the same animal are in one place. Who goes first?",
    "r": "The hat closest to the arrow tip goes first. Then take turns, 1 item each time.",
    "a": "<p>Chefs in the next queue wait until both are full.</p>"
   },
   {
    "q": "When does my hat go to the back?",
    "r": "Only when your chef is tied and takes the very first item of that location.",
    "a": "<p>Only that one player moves. If another chef has already taken something there, no hat moves. A location can have a tie and no hat moves at all.</p>"
   },
   {
    "q": "What happens if there is nothing left for my chef?",
    "r": "The chef goes home and you take 1 soup.",
    "a": "<p>This is the consolation soup. You get it only if that chef took nothing at all.</p>"
   },
   {
    "q": "Can I refuse the items and take a soup?",
    "r": "Yes, if this chef has not taken anything yet.",
    "a": "<p>Send the chef home and take 1 soup. It is always 1 soup, even for a boar.</p>"
   },
   {
    "q": "In what order do we visit the locations?",
    "r": "Left to right. Soup Truck first, Chef Academy last.",
    "a": "<p>Finish one location and clean it up before you start the next one.</p>"
   }
  ]
 },
 {
  "c": "Locations and leftovers",
  "items": [
   {
    "q": "What happens to leftovers?",
    "r": "Ingredients and spices go to the Chef Academy. Rumors leave the game.",
    "a": "<p>Do this after every location, even if no chef went there. After the Chef Academy, its leftovers go to the Soup Truck for the next round.</p>"
   },
   {
    "q": "Do we fill the Midnight Merchant if nobody goes there?",
    "r": "Yes. Fill it from the bag when you reach it, every round.",
    "a": "<p>Its leftovers go to the Chef Academy, so they can still be taken this round.</p>"
   },
   {
    "q": "Can soup run out?",
    "r": "No. Soup at the Soup Truck has no limit.",
    "a": "<p>A chef can take soup more than once. There is only one bisque for each round.</p>"
   },
   {
    "q": "How much bisque is there?",
    "r": "At most 1 on the Soup Truck at a time.",
    "a": "<p>At the start of a round, add 1 only if the space is empty. You cannot swap soup for bisque.</p>"
   },
   {
    "q": "What is different at the Chef Academy in round 7?",
    "r": "There is a circular Allspice Token, not a zous-chef.",
    "a": "<p>It counts as an item, like the zous-chef does in other rounds. Use it on any ingredient.</p>"
   }
  ]
 },
 {
  "c": "Zous-chefs",
  "items": [
   {
    "q": "How long do I keep a zous-chef?",
    "r": "For the next round only. Then it leaves the game.",
    "a": "<p>You must use it. You cannot save it for later. If you forget to give it a Location Card, it still leaves.</p>"
   },
   {
    "q": "Does a zous-chef count as an item when I take it?",
    "r": "Yes, it is 1 item.",
    "a": "<p>So a mouse can take the zous-chef and nothing else.</p>"
   },
   {
    "q": "What if nobody takes the zous-chef?",
    "r": "It goes back in the box. A new one comes next round.",
    "a": ""
   },
   {
    "q": "What if two zous-chef abilities happen at the same time?",
    "r": "The one that carries less goes first. If still tied, use the hats.",
    "a": "<p>This is for abilities that make two zous-chefs take or get items at the same time.</p>"
   }
  ]
 },
 {
  "c": "Rumors",
  "items": [
   {
    "q": "Can I take the same rumor twice?",
    "r": "No. Leave it for the other players.",
    "a": "<p>If a chef has only a rumor you already know, treat it as if there is nothing there for you.</p>"
   },
   {
    "q": "What does a wild rumor do?",
    "r": "Put it on any empty rumor space of yours. It becomes that rumor.",
    "a": "<p>Then look at that Rumor Card. If you know all 3 rumors, you cannot take a wild rumor.</p>"
   },
   {
    "q": "Do I score a rumor that I never saw?",
    "r": "Yes. Everyone scores all 3 rumors.",
    "a": "<p>Knowing a rumor only helps you plan. Rumors change the critic meal only, never the challenge meals.</p>"
   },
   {
    "q": "Can I look at a rumor again?",
    "r": "Yes, at any time, if you have its token.",
    "a": "<p>Look at one Rumor Card at a time, so they do not get mixed up.</p>"
   },
   {
    "q": "What if everyone knows the same rumor?",
    "r": "Turn that Rumor Card face up.",
    "a": "<p>If that rumor token comes out of the bag later, remove it from the game and draw another item.</p>"
   }
  ]
 },
 {
  "c": "Spice and soup",
  "items": [
   {
    "q": "How does spice work?",
    "r": "It doubles the value of 1 ingredient of the same kind.",
    "a": "<p>Meat spice goes on meat. Allspice goes on any ingredient. You cannot serve spice alone, and it is not an ingredient.</p>"
   },
   {
    "q": "Can I put 2 spices on 1 ingredient?",
    "r": "No. One spice for each ingredient.",
    "a": ""
   },
   {
    "q": "Can I use soup in the critic meal?",
    "r": "No. Soup is only for challenge meals.",
    "a": "<p>But keep some. The player with the most soup value gets 1 star in critic scoring.</p>"
   },
   {
    "q": "Does bisque follow the same rules as soup?",
    "r": "Yes. It is a soup with value 3.",
    "a": "<p>One bisque replaces one missing ingredient, and it also adds 3 to the quality.</p>"
   }
  ]
 },
 {
  "c": "Challenge meals and fridge",
  "items": [
   {
    "q": "How many stars does a challenge meal give?",
    "r": "6–11 is 1 star. 12–20 is 2 stars. 21 or more is 4 stars.",
    "a": "<p>Below 6 you cannot serve it. Use the calculator in Quick ref.</p>"
   },
   {
    "q": "Can I add extra ingredients?",
    "r": "Yes, but only kinds that are on the card.",
    "a": "<p>You can add as many as you like. You can also add any number of soups.</p>"
   },
   {
    "q": "Can a meal be all soup?",
    "r": "No. You need at least 1 ingredient from the card.",
    "a": "<p>Soup can replace all the other missing ingredients.</p>"
   },
   {
    "q": "Do players compete for a challenge?",
    "r": "No. Everyone can serve all 3 open challenges.",
    "a": "<p>You can serve each one once.</p>"
   },
   {
    "q": "What does the Hold Token do?",
    "r": "It covers the ingredient on the right. You do not need that ingredient.",
    "a": "<p>It goes on the challenge you flip in round 3 and in round 6. The stars stay the same.</p>"
   },
   {
    "q": "How much food can I keep?",
    "r": "5 items after round 3. 10 items after round 6.",
    "a": "<p>Check this after the challenge meals. Count ingredients and spices. Soup, bisque and rumors do not count. Extra food goes back in the bag.</p>"
   }
  ]
 },
 {
  "c": "Critic meal and winning",
  "items": [
   {
    "q": "How many ingredients go on each course?",
    "r": "One, with up to 1 spice.",
    "a": "<p>The Critic Card can change this. For example, some critics let you put more in one course.</p>"
   },
   {
    "q": "Do I need all 7 courses?",
    "r": "No, but a full meal gives 1 star.",
    "a": "<p>An empty course just adds nothing.</p>"
   },
   {
    "q": "Do tied players share the stars?",
    "r": "No. All tied players get the full stars.",
    "a": "<p>The rulebook calls these friendly ties.</p>"
   },
   {
    "q": "Do Fanatic rumors count for best of each course?",
    "r": "No. They only count in the final score.",
    "a": "<p>There they double the whole course, after spice.</p>"
   },
   {
    "q": "How do I turn my final total into stars?",
    "r": "Every row of 7 spaces is 1 star. 1–7 is 1 star, 8–14 is 2 stars, and so on.",
    "a": "<p>70 is 10 stars. If you pass 70, take 10 stars and start again at the top. So 76 is 10 + 1 = 11 stars.</p>"
   },
   {
    "q": "Who wins a tie at the end?",
    "r": "The player who went further on the final score track.",
    "a": "<p>Still tied? The player with the hat closer to the arrow tip wins.</p>"
   }
  ]
 }
]);

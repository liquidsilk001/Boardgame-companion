/* FAQ for Agricola: Special Edition (rules as the 2016 Revised Edition).
   Shape: { c: "Category", items: [ { q: "Question", r: "One-line ruling", a: "<p>Longer explanation (HTML)</p>" } ] }
   <em> inside an answer renders as a bold warning-coloured phrase. */
TableAids.faq("agricola", [
 {
  "c": "Harvest & feeding",
  "items": [
   {
    "q": "When are the harvests?",
    "r": "At the end of rounds 4, 7, 9, 11, 13 and 14 — six in total.",
    "a": "<p>Each harvest has three phases, in order: <strong>field</strong> (take 1 crop from every field), <strong>feeding</strong> (pay food for your people), <strong>breeding</strong> (animals breed). The gaps shrink: four rounds before the first harvest, then three, then two, then one.</p>"
   },
   {
    "q": "How much food does each person need?",
    "r": "2 food per person; a newborn from this round needs only 1.",
    "a": "<p>Count every person in play. A person born this round (who hasn't taken an action yet) costs 1 food. In the <strong>solo</strong> game adults need 3 food (newborns still 1).</p>"
   },
   {
    "q": "Can I eat grain and vegetables without any improvement?",
    "r": "Yes — at any time, each grain or vegetable in your supply is worth 1 food.",
    "a": "<p>Only crops in your <strong>supply</strong>, not ones still on fields. Baking bread (at least 2 food per grain) or cooking vegetables gets you more, but needs an improvement.</p>"
   },
   {
    "q": "Can I eat animals without a Fireplace or Cooking Hearth?",
    "r": "No — animals only become food through an improvement that cooks them.",
    "a": "<p>Animals are <em>not food by themselves</em>. You need a Fireplace, Cooking Hearth or a card with the cooking symbol. With one, you may cook animals straight off a market space without housing them first.</p>"
   },
   {
    "q": "What happens if I can't pay all the food?",
    "r": "Take 1 begging card for each missing food; each is −3 points at the end.",
    "a": "<p>Begging covers only the food you're short. The rulebook says there is <em>no way to get rid of begging cards</em>, so a short harvest is a permanent loss — plan the food before the harvest round, not during it.</p>"
   },
   {
    "q": "Can I leave a field unharvested?",
    "r": "No — the field phase takes exactly 1 crop from every planted field.",
    "a": "<p>Harvested crops go to your supply, where they can be eaten, sown again or baked. Crops still on fields count for scoring at the end.</p>"
   },
   {
    "q": "How does breeding work?",
    "r": "Each type with at least 2 animals gets exactly 1 newborn — if you can house it.",
    "a": "<p>The parents needn't share a pasture. Maximum one newborn per type per harvest. You may <em>not cook the parents or the newborn during the breeding phase</em> — cook before it, or lose the newborn if there's no room.</p>"
   }
  ]
 },
 {
  "c": "Family & house",
  "items": [
   {
    "q": "What do I need to grow my family?",
    "r": "\"Basic Wish for Children\" needs more rooms than people — counting people out on action spaces.",
    "a": "<p>So with 2 people in a 2-room house you must build a third room first. The newborn stands next to its parent this round, moves into its own room when everyone returns home, and takes actions from next round.</p>"
   },
   {
    "q": "What's different about \"Urgent Wish for Children\"?",
    "r": "It grows your family even without a free room.",
    "a": "<p>It arrives in round 12 or 13 (stage 5). If you later build a room, the person without one moves in immediately — so that room doesn't free you up for Basic Wish for Children.</p>"
   },
   {
    "q": "How many people can I have?",
    "r": "Five at most — you only have five in your colour.",
    "a": "<p>You start with two. Each person is worth 3 points at the end (15 maximum).</p>"
   },
   {
    "q": "What does a new room cost?",
    "r": "5 of your house's material plus 2 reed: wood, then clay, then stone.",
    "a": "<p>Rooms are built on Farm Expansion. Build as many as you can afford in one action; each must be orthogonally adjacent to an existing room. After renovating to clay you can only add clay rooms, and after stone only stone rooms.</p>"
   },
   {
    "q": "How does renovation work?",
    "r": "Pay 1 reed plus 1 clay (or stone) per room and upgrade the whole house at once.",
    "a": "<p>Wood → clay → stone, in that order. You <em>can't renovate only part of the house</em>, and you can't renovate twice in one action, so wood straight to stone takes two renovations. Clay rooms score 1 point each, stone rooms 2; wood rooms score nothing.</p>"
   },
   {
    "q": "On House Redevelopment, can I just build an improvement?",
    "r": "No — you must renovate first; the improvement is an \"afterward\" bonus.",
    "a": "<p>The same applies to Farm Redevelopment in round 14: renovate first, then you may build fences.</p>"
   }
  ]
 },
 {
  "c": "Fields & crops",
  "items": [
   {
    "q": "How much does sowing give me?",
    "r": "Sow 1 grain and the field gets 3; sow 1 vegetable and it gets 2.",
    "a": "<p>Take the crop from your supply, put it on an empty field and add 2 more grain (or 1 more vegetable) from the general supply. One Sow action can plant any number of empty fields.</p>"
   },
   {
    "q": "Can I sow the grain I just took from Grain Seeds?",
    "r": "Not in the same action — you need a separate Sow action later.",
    "a": "<p>Sowing happens on Grain Utilization (sow and/or bake) and, from stage 5, on Cultivation (plough and/or sow).</p>"
   },
   {
    "q": "Where can I plough fields?",
    "r": "Your first field goes anywhere empty; every later one must touch an existing field.",
    "a": "<p>Once placed, a field tile can never be removed — not even to make room for a house.</p>"
   }
  ]
 },
 {
  "c": "Animals & fences",
  "items": [
   {
    "q": "How many animals fit in a pasture?",
    "r": "2 per farmyard space it covers, all of one type.",
    "a": "<p>A one-space pasture holds 2, a two-space pasture holds 4. Each stable inside a pasture <strong>doubles</strong> its capacity — two stables in a two-space pasture take it from 4 to 16.</p>"
   },
   {
    "q": "Can I keep animals without fences?",
    "r": "Yes: 1 pet in your house, and 1 animal in each unfenced stable.",
    "a": "<p>You get exactly one pet, of any type, however big your house. Everything else needs a pasture or stable.</p>"
   },
   {
    "q": "What happens to animals I can't house?",
    "r": "Cook them (if you can) or return them to the supply — they can't stay on the market space.",
    "a": "<p>You can rearrange your animals at any time, so shuffle them around before giving any up.</p>"
   },
   {
    "q": "What are the fence rules?",
    "r": "1 wood per fence, and every fence must help fully enclose a pasture.",
    "a": "<p>You have 15 fences. Your first pasture can go anywhere; later pastures must touch an existing one. Adjacent pastures share fences, and you may subdivide a pasture. Room and field edges <em>don't count as fences</em>. Fences can't be removed.</p>"
   },
   {
    "q": "How do stables work?",
    "r": "2 wood each, at most 4, one per empty farmyard space — built on Farm Expansion.",
    "a": "<p>Stables needn't be next to anything. An unfenced stable holds 1 animal; you can fence it in later, and then it doubles that pasture. Each fenced stable scores 1 point.</p>"
   }
  ]
 },
 {
  "c": "Cards & improvements",
  "items": [
   {
    "q": "What's the difference between major and minor improvements?",
    "r": "The 10 majors sit on the supply board for anyone to buy; minors come only from your own hand.",
    "a": "<p>The Major Improvement action space lets you do either. Meeting Place and Basic Wish for Children offer a minor improvement, but not a major. You may swap a Fireplace for a Cooking Hearth by returning the Fireplace instead of paying its cost.</p>"
   },
   {
    "q": "What do occupations cost?",
    "r": "Main-board Lessons: first one free, then 1 food each; the extra Lessons space for 3–4 players costs more.",
    "a": "<p><strong>3 players:</strong> the extra Lessons costs 2 food per occupation. <strong>4 players:</strong> the extra Lessons costs 1 food for your first two occupations, then 2 food. Some occupations add a cost printed on the card.</p>"
   },
   {
    "q": "Do I draw new cards during the game?",
    "r": "No — you play the whole game from the 7 occupations and 7 minor improvements you start with.",
    "a": "<p>A card does nothing while it's in your hand. Card text beats the rulebook when they disagree. \"Traveling\" minor improvements pass to the player on your left after use.</p>"
   },
   {
    "q": "How does the starting player change?",
    "r": "Only by using Meeting Place — otherwise the token stays put.",
    "a": "<p>Meeting Place also lets you play a minor improvement.</p>"
   },
   {
    "q": "Which rules does this page follow?",
    "r": "The 2016 Revised Edition rules, which the Special Edition is built on.",
    "a": "<p>Awaken Realms announced the Special Edition as based on the Revised Edition, with rules <em>presented and tweaked for clarity</em>. This page hasn't been checked against the Special Edition rulebook itself — if it disagrees, your rulebook wins.</p>"
   }
  ]
 },
 {
  "c": "Scoring",
  "items": [
   {
    "q": "What counts as an unused farmyard space?",
    "r": "Any space without a room, field, stable or fence around it — each costs 1 point.",
    "a": "<p>A space holding only goods or animals is still unused. A stable on its own counts as used, as does any space inside a pasture. You start with 13 unused spaces.</p>"
   },
   {
    "q": "Do pastures score by size?",
    "r": "No — 1 point per pasture, up to 4, whatever its size.",
    "a": "<p>No pastures at all is −1. Animals and stables in pastures score in their own categories.</p>"
   },
   {
    "q": "Do unfenced stables score?",
    "r": "No — only stables inside pastures score, 1 each (maximum 4).",
    "a": "<p>An unfenced stable still makes its space \"used\", so it saves you the −1 for that space.</p>"
   },
   {
    "q": "Does grain on my fields count?",
    "r": "Yes — grain and vegetables count from your supply and your fields.",
    "a": "<p>Thresholds: grain 1/4/6/8 = 1/2/3/4 points; vegetables 1 point each up to 4. None of either is −1.</p>"
   },
   {
    "q": "Do occupations score points?",
    "r": "Not by themselves — only improvements have printed points.",
    "a": "<p>Some occupations give bonus points through their text. Joinery, Pottery and Basketmaker's Workshop turn leftover wood, clay or reed into up to 3 bonus points each.</p>"
   },
   {
    "q": "How are ties broken?",
    "r": "Most building resources left in supply wins; if still tied, players share the place.",
    "a": "<p>Building resources are wood, clay, reed and stone.</p>"
   }
  ]
 }
]);

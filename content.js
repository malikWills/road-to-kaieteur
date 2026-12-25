/* ============================================================
   EVERYTHING YOU MIGHT WANT TO CHANGE IS IN THIS FILE.
   Keep the quotes and commas and you can't go far wrong.
   ============================================================ */

// Everyone taps their own name to join.
const FAMILY = ["Kemie", "Malcolm", "Shomari", "Myeisha", "Ana Kelly"];

// What the mini-games are called on the TV.
const TITLES = {
  price: "Hard Times Price Is Right",
  proverb: "Granny used to seh",
  tune: "You think I don't know this tune?",
};

// You. This is what the TV calls the host.
const HOST_NAME = "The Landlord";

// The road, in order, from the start to the falls (41 names).
const PLACE_NAMES = [
  "Stabroek Market", "Route 40, Squeeze Up", "Sheriff Street, No Sleep",
  "Kitty, Who Drop Money?", "Plaisance, Granny Porch", "Better Hope You Got Money",
  "German's, Save Me Some Soup", "Sophia, Landlord Coming", "Success, Finally",
  "BV, Nobody Can Spell It", "Mon Repos Market, Nah Touch", "Two Friends, One Gossip",
  "Shanta's, One More Puri", "Bachelor's Adventure, Mind Yuh Business", "New Thriving, Extra Fried Rice",
  "Golden Grove, For Real", "Diamond, Can't Afford It", "Now or Never, Pay the Man",
  "Garden of Eden, Snake Included", "Land of Canaan, Long Story", "Friendship, Till the Music Loud",
  "Parika, Price Just Gone Up", "Land of Plenty, Not for You", "Linden, Turn It Up",
  "Hack's Halaal, Belly Full", "Timehri, Flight Delayed", "Golden Fleece, Check Yuh Pocket",
  "Soesdyke, Gas Gone Up Again", "Good Intent, Bad Tenant", "Bartica, Bring a Shovel",
  "Good Hope, Old People Talking", "Bush Lot, One Big Speaker", "Lethem, Cheaper in Brazil",
  "Mahdia, Last Cold Drink", "Mabura, No Signal", "Experiment, Granny Approved",
  "Maggie's, Save Me a Souse", "Perseverance, Rent Overdue", "Potaro, Something Shining",
  "Marriott, Tourist Price", "Kaieteur Falls",
];

// Your family jokes. These get mixed in with the surprise cards.
// "not" keeps a card away from the person it's about.
// {name} = whoever drew the card, {other} = a random other player.
// gold can be plus or minus. "from" makes {other} pay it to {name}.
const FAMILY_CARDS = [
  { title: "Food at home", text: "Kemie said there's food at home. {name} pockets the restaurant money.", gold: 15, not: ["Kemie"] },
  { title: "Linden or Agricola?", text: "Kemie says Linden is better. Malcolm says Agricola. {name} said nothing and collected the peace money.", gold: 15, not: ["Kemie", "Malcolm"] },
  { title: "Malcolm can fix it", text: "Malcolm said don't call anybody, he can fix it. {name} is now paying the man who came to fix what Malcolm fixed.", gold: -15, not: ["Malcolm"] },
  { title: "Shomari's shortcut", text: "{name} followed Shomari's shortcut. Two hours later, they need gas money.", gold: -15, not: ["Shomari"] },
  { title: "Five minutes away", text: "Myeisha said she's five minutes away. {name} opens a snack stand for everybody waiting.", gold: 20, not: ["Myeisha"] },
  { title: "Ana Kelly's plate", text: "{name} got caught eating off Ana Kelly's plate. Pay for a new one.", gold: -10, not: ["Ana Kelly"] },
];

// Breaking news: cost of living, politics and life in Guyana. Real people go by nicknames.
// all: true gives the gold to everybody. A "choice" lets the player decide:
//   gold  = a sure thing
//   win / lose = 50/50, with what happens in winText and loseText
const NEWS_CARDS = [
  { title: "Change yuh eating habits", text: "The President says people eating out too much. {name} was just spotted with a box of fried rice.", choice: [
    { label: "Go home and cook", gold: -5 },
    { label: "Finish the fried rice", win: 20, lose: -20, winText: "Nobody saw. Best fried rice of {name}'s life.", loseText: "Somebody took a picture. Now it's a meme." }] },
  { title: "The Critic wants to fight", text: "The Critic went live and challenged {name} to a fight. He says come to the studio. Lose 10 gold or fight.", choice: [
    { label: "Lose 10 gold", gold: -10 },
    { label: "Fight!", win: 30, lose: -25, winText: "{name} took off one slipper and The Critic ended the live.", loseText: "{name} went in with a big mouth and came out with one shoe. 40,000 people watched." }] },
  { title: "He has a folder on you", text: "The Man With The Lamborghini went live. He says he has a folder on {name}, and he's exposing the corruption tonight at 8.", choice: [
    { label: "Pay to keep it quiet", gold: -15 },
    { label: "\"Bring the evidence!\"", win: 30, lose: -30, winText: "It's 8 o'clock. The folder is empty. {name} is suing.", loseText: "He had receipts. And screenshots. And a voice note." }] },
  { title: "Your name not on the list", text: "{name} went for the cash grant. The lady flipped through the whole list twice.", choice: [
    { label: "Go home", gold: 0 },
    { label: "Join the line again", win: 35, lose: -10, winText: "Different lady, same list. {name}'s name was on page one.", loseText: "Four hours in the sun. Then they closed for lunch." }] },
  { title: "Big contract", text: "{name} got a government contract to build a drain. {name} has never built a drain.", choice: [
    { label: "Do honest work", gold: 10 },
    { label: "Collect the mobilisation money", win: 35, lose: -25, winText: "The drain is 40 percent complete. It will always be 40 percent complete.", loseText: "Somebody posted the drain on Facebook. It's a line in the mud." }] },
  { title: "Cash grant reach!", text: "Everybody gets one. By tomorrow, everybody will wonder where it went.", gold: 15, all: true },
  { title: "Cash grant for Christmas?", text: "Next year. {name} already spent it.", gold: -20 },
  { title: "Fastest growing economy in the world", text: "The economy grew by a third. {name} checked their pocket to see. It did not.", gold: -10 },
  { title: "Free air condition", text: "Supermarket prices are high because of the rent and the AC. So {name} stood by the freezer for an hour and bought nothing.", gold: 15 },
  { title: "Price of greens", text: "{name} asked the price of a parcel of bora and had to sit down.", gold: -15 },
  { title: "Street Parliament", text: "The Opposition is holding Parliament by Stabroek Market. {name} stopped to listen for one minute. Twelve speeches later, the last bus gone.", gold: -10 },
  { title: "Where the receipt?", text: "GRA would like to know how much {name} really paid for that car.", gold: -20 },
  { title: "Current gone again", text: "Oil country, no light. Everything in {name}'s freezer has to be cooked tonight. The whole street comes to eat.", gold: -10 },
  { title: "Oil worker looking for a place", text: "{name} rented out the bottom house in US dollars. There is no bottom house. It's a hammock.", gold: 30 },
  { title: "No more toll", text: "{name} still had the bridge money in the ashtray.", gold: 10 },
  { title: "East Bank traffic", text: "{name} left home at 4 to reach work for 8. It's 9.", gold: -10 },
  { title: "Election season", text: "Every party passed through {name}'s street. Three jerseys, two hampers, still no road.", gold: 15 },
  { title: "Commission of Inquiry", text: "{name} launched a Commission of Inquiry into {other}'s gold. The report is due in 2041, but the fee is due now.", gold: 15, from: true },
  { title: "Minister passing", text: "A convoy ran {name} off the road. The Minister waved, though.", gold: -10 },
];

const SURPRISE_CARDS = [
  { title: "Barrel reach!", text: "A barrel came from overseas with {name}'s name on it. Corned beef, sneakers and gold.", gold: 30 },
  { title: "Light bill", text: "The light bill came, and there wasn't even light. Pay up.", gold: -15 },
  { title: "Mango season", text: "{name}'s mango tree is loaded. Sell a bucket on the road.", gold: 20 },
  { title: "Pothole", text: "{name} found the deepest pothole on the road. New tyre.", gold: -15 },
  { title: "Ginger beer business", text: "{name}'s ginger beer is strong enough to start a car. Sold out.", gold: 20 },
  { title: "Forgot the cassareep", text: "{name} came home without the cassareep. No cassareep, no pepperpot.", gold: -15 },
  { title: "Borrowed and never returned", text: "{other} finally gives {name} back that money.", gold: 15, from: true },
  { title: "Plastic container audit", text: "{name} still has everybody's food containers. Pay the fine.", gold: -10 },
];

// What Auntie wants to know. One is picked at random.
const AUNTIE_QUESTIONS = [
  { q: "When you getting married?", not: ["Kemie", "Malcolm", "Ana Kelly"] },
  { q: "Why you don't call nobody?" },
  { q: "You still at that same job?" },
  { q: "When you coming back to Guyana?" },
  { q: "You know who I am? I used to bathe you." },
  { q: "You eat yet? Why you eat so little?" },
  { q: "How much you pay for that?" },
];

// Closest guess wins. "answer" must be a plain number.
// Prices are in Guyana dollars unless the question says otherwise.
const PRICES = [
  // Before 2000. The game takes turns between these and the modern ones, so nobody has the edge.
  { q: "The yellow Georgetown bus, through the turnstile", year: "1940s", unit: "cents", answer: 6, src: "Stabroek News, 27 Nov 2011" },
  { q: "A gallon of brown rice", year: "1961", unit: "cents", answer: 88, src: "Report on British Guiana for 1961" },
  { q: "A pound of bread", year: "1961", unit: "cents", answer: 20, src: "Report on British Guiana for 1961" },
  { q: "A pound of pigtail", year: "1961", unit: "cents", answer: 76, src: "Report on British Guiana for 1961" },
  { q: "One day's minimum pay for a man in the cane fields", year: "1961", unit: "dollars", answer: 3, src: "Report on British Guiana for 1961" },
  { q: "A bottle of Banks Beer", year: "About 1961", unit: "cents", answer: 24, src: "Kaieteur News, 30 Mar 2014. Year matched from the rice price" },
  { q: "A whole house", year: "About 1961", unit: "dollars", answer: 2000, src: "Kaieteur News, 30 Mar 2014. Year matched from the rice price" },
  { q: "One month's pay for a very senior public servant", year: "About 1961", unit: "dollars", answer: 120, src: "Kaieteur News, 30 Mar 2014. Year matched from the rice price" },
  { q: "One month's rent for a modest apartment", year: "1965", unit: "dollars", answer: 10, src: "Kaieteur News, 16 Oct 2016" },
  { q: "One month's pay for a junior public servant", year: "1965", unit: "dollars", answer: 100, src: "Kaieteur News, 16 Oct 2016" },
  { q: "Building the Soesdyke-Linden Highway, in US dollars", year: "1968", unit: "million US dollars", answer: 17, src: "Kaieteur News, 17 Jan 2015" },
  { q: "One US dollar. How many Guyana dollars did you need?", year: "1988", unit: "Guyana dollars", answer: 10, src: "CIA World Factbook 1990" },
  { q: "A loaf of bread", year: "1992", unit: "dollars", answer: 10, src: "Kaieteur News, 18 Mar 2014" },
  // 2000 and later
  { q: "A minibus ride in Georgetown", year: "2011", unit: "dollars", answer: 60, src: "Stabroek News, 27 Nov 2011" },
  { q: "A taxi ride across Georgetown", year: "2011", unit: "dollars", answer: 300, src: "Stabroek News, 27 Nov 2011" },
  { q: "A loaf of bread", year: "2015", unit: "dollars", answer: 300, src: "Kaieteur News, 17 Jan 2015" },
  { q: "Minibus from Georgetown to Parika, official fare", year: "2018", unit: "dollars", answer: 420, src: "Kaieteur News, 2 Sep 2018" },
  { q: "One dry coconut", year: "January 2022", unit: "dollars", answer: 150, src: "Stabroek News, 14 Jan 2022" },
  { q: "A 2 kg bag of flour", year: "January 2022", unit: "dollars", answer: 480, src: "Stabroek News, 14 Jan 2022" },
  { q: "One bundle of bora at Bourda Market", year: "June 2024", unit: "dollars", answer: 1150, src: "Guyana Marketing Corporation prices, 3 Jun 2024" },
  { q: "A 15-piece KFC bucket in Guyana", year: "Late 2025", unit: "dollars", answer: 7460, src: "fastfoodsmenu.com" },
  { q: "Minibus from Georgetown to Parika, what drivers were charging", year: "December 2025", unit: "dollars", answer: 600, src: "Stabroek News, 4 Dec 2025" },
  { q: "One-bedroom apartment in the middle of Georgetown, for a month", year: "April 2026", unit: "dollars", answer: 201000, src: "592Hub price tracker, April 2026 survey" },
  { q: "An adult ticket to the Guyana Festival", year: "May 2026", unit: "dollars", answer: 1000, src: "Kaieteur News, 17 May 2026" },
  { q: "General admission to Touchdown, the Carnival kickoff", year: "May 2026", unit: "dollars", answer: 4000, src: "592Hub, Guyana Carnival 2026" },
  { q: "Digicel 40 GB for 30 days, before VAT", year: "July 2026", unit: "dollars", answer: 4400, src: "592Hub price tracker, July 2026" },
  { q: "A litre of gas at GuyOil, in an oil country", year: "September 2026", unit: "dollars", answer: 258, src: "Kaieteur News, 29 Sep 2026" },
  { q: "The most a shop can charge for a tray of eggs under the President's new price limits", year: "November 2026", unit: "dollars", answer: 1400, src: "Guyana Chronicle, 20 Nov 2026" },
  { q: "The most a shop can charge for a pound of chicken under the President's new price limits", year: "November 2026", unit: "dollars", answer: 450, src: "Guyana Times, Nov 2026" },
  { q: "The cash grant for each schoolchild", year: "2026", unit: "dollars", answer: 85000, src: "Guyana Chronicle, 23 Dec 2026" },
  { q: "One month of old age pension", year: "2026", unit: "dollars", answer: 46000, src: "Guyana Chronicle, 23 Dec 2026" },
  { q: "Home internet from ONE, 200 Mbps, for a month", year: "December 2026", unit: "dollars", answer: 8599, src: "592Hub price tracker, 23 Dec 2026" },
];

// The first line is what people see. "end" is right, "wrong" are the jokes.
const PROVERBS = [
  { start: "Moon ah run till...", end: "daylight ketch am", wrong: ["he shoes buss", "minibus knock am", "Auntie call am"], means: "You can get away with it for a while, but not forever." },
  { start: "One one dutty...", end: "build dam", wrong: ["mess up me floor", "block the drain", "need Fabuloso"], means: "Little by little adds up." },
  { start: "All skin teeth...", end: "nah laugh", wrong: ["need dentist", "love sugar cake", "want picture"], means: "Not everyone who smiles at you is your friend." },
  { start: "If you nah hear...", end: "you guh feel", wrong: ["turn down the music", "clean yuh ears", "ask Granny"], means: "Ignore the warning and you'll learn the hard way." },
  { start: "Wha sweet ah goat mouth...", end: "does sour he backside", wrong: ["does finish fast", "is me good curtain", "does make he sing"], means: "What feels good now can cost you later." },
  { start: "Nah every big head...", end: "get sense", wrong: ["fit in hat", "need big pillow", "can pass through door"], means: "Looking smart and being smart are different things." },
  { start: "Every bush...", end: "ah man, night time", wrong: ["got mosquito", "hide a goat", "need cutlass"], means: "Fear makes everything look worse." },
  { start: "Cat foot soft but...", end: "he does scratch hard", wrong: ["he nah pay rent", "he shoes expensive", "he can't dance"], means: "Not everyone who seems gentle is." },
  { start: "Fish and cast-net...", end: "nah friend", wrong: ["gone to market", "need seasoning", "is good lunch"], means: "Some people will never get along." },
  { start: "Easy snake...", end: "does bite hot", wrong: ["does sleep late", "make good belt", "want no trouble"], means: "Watch the quiet ones." },
  { start: "When bird fly too fast...", end: "he pass he nest", wrong: ["he get ticket", "he feathers drop", "he reach Trinidad"], means: "Slow down or you'll miss what matters." },
  { start: "Wha rain can't full...", end: "dew can't full", wrong: ["use the hose", "leave it so", "bucket got hole"], means: "If the big effort didn't do it, a small one won't." },
  { start: "After laugh...", end: "come cry", wrong: ["come hiccups", "come belly pain", "come more laugh"], means: "Good times don't last forever." },
  { start: "Ole fiyah...", end: "does ketch flame quick", wrong: ["does burn the rice", "need new matches", "does smoke up the house"], means: "Old sweethearts find their way back fast." },
  { start: "You tell Tara and...", end: "Tara tell Tara", wrong: ["Tara tell the pastor", "Tara put it on Facebook", "Tara forget"], means: "Tell one person a secret and everyone knows." },
  { start: "Good livin...", end: "nah long life", wrong: ["need good money", "need good sofa", "come with light bill"], means: "Comfortable isn't the same as healthy." },
  { start: "Sorry fah magga dog...", end: "magga dog turn round bite you", wrong: ["magga dog move in", "magga dog want pepperpot", "magga dog get fat"], means: "Help the wrong one and they'll turn on you." },
  { start: "Nah cut yuh nose...", end: "fuh spile yuh face", wrong: ["fuh save on tissue", "before Christmas photo", "without mirror"], means: "Don't hurt yourself just to get back at someone." },
];

// Whoever lands on a music space picks the genre. The game finds a 30 second preview of each
// song by itself and skips any it can't find. To add a genre, just copy one of these blocks.
// To use your own clip, put it in the songs folder and add  file: "songs/name.mp3"
const ALLOW_EXPLICIT = false; // true lets in songs Apple marks as explicit
const GENRES = {
  "Guyanese": [
    { title: "Electric Avenue", artist: "Eddy Grant" },
    { title: "Not a Blade of Grass", artist: "Dave Martins & The Tradewinds" },
    { title: "Guyana Baboo", artist: "Terry Gajraj" },
    { title: "I Am a Guyanese", artist: "Adrian Dutchin" },
    { title: "Far From Reality", artist: "Natural Black" },
    { title: "It Burns Inside", artist: "Johnny Braff" },
    { title: "Gimme Hope Jo'anna", artist: "Eddy Grant" },
    { title: "Honeymooning Couple", artist: "Dave Martins & The Tradewinds" },
    { title: "Baby Come Back", artist: "The Equals" },
    { title: "Come Le' We Go Sookie", artist: "King Fighter" },
    { title: "Is We Own", artist: "Dave Martins & The Tradewinds" },
    { title: "Nosey People", artist: "Eddie Hooper" },
    { title: "Tik Tok", artist: "X2" },
    { title: "To Be Lonely", artist: "Sammy Baksh" },
    { title: "I Don't Wanna Dance", artist: "Eddy Grant" },
    { title: "Cricket in the Jungle", artist: "Dave Martins & The Tradewinds" },
    { title: "Brace", artist: "Jumo Primo" },
    { title: "Eyes a Look", artist: "Natural Black" },
    { title: "People Will Talk", artist: "King Fighter" },
    { title: "Samdhin Teree", artist: "Terry Gajraj" },
    { title: "Walking on Sunshine", artist: "Eddy Grant" },
    { title: "Copycats", artist: "Dave Martins & The Tradewinds" },
    { title: "Born and Grow", artist: "Adrian Dutchin" },
    { title: "True Guyanese", artist: "Dutty Flex" },
    { title: "Meet Me in Port of Spain", artist: "Dave Martins & The Tradewinds" },
  ],
  "Reggae": [
    { title: "Three Little Birds", artist: "Bob Marley" },
    { title: "Night Nurse", artist: "Gregory Isaacs" },
    { title: "Money in My Pocket", artist: "Dennis Brown" },
    { title: "Prisoner", artist: "Lucky Dube" },
    { title: "I Can See Clearly Now", artist: "Johnny Nash" },
    { title: "Red Red Wine", artist: "UB40" },
    { title: "Rivers of Babylon", artist: "Boney M" },
    { title: "Israelites", artist: "Desmond Dekker" },
    { title: "I Feel Good", artist: "Beres Hammond" },
    { title: "The Harder They Come", artist: "Jimmy Cliff" },
    { title: "Pass the Dutchie", artist: "Musical Youth" },
    { title: "One Love", artist: "Bob Marley" },
    { title: "Close to You", artist: "Maxi Priest" },
    { title: "54-46 Was My Number", artist: "Toots & The Maytals" },
    { title: "Now That We Found Love", artist: "Third World" },
    { title: "Everything I Own", artist: "Ken Boothe" },
    { title: "Sweat", artist: "Inner Circle" },
    { title: "Silly Games", artist: "Janet Kay" },
    { title: "Big Ship", artist: "Freddie McGregor" },
  ],
  "Soca and chutney": [
    { title: "Hot Hot Hot", artist: "Arrow" },
    { title: "Turn Me On", artist: "Kevin Lyttle" },
    { title: "Sumintra", artist: "Rikki Jai" },
    { title: "Tempted to Touch", artist: "Rupee" },
    { title: "Sugar Bum Bum", artist: "Lord Kitchener" },
    { title: "Differentology", artist: "Bunji Garlin" },
    { title: "Roll It Gal", artist: "Alison Hinds" },
    { title: "Rum Is Meh Lover", artist: "Ravi B" },
    { title: "Savannah Grass", artist: "Kes" },
    { title: "Tiny Winey", artist: "Byron Lee" },
    { title: "Lucy", artist: "Destra" },
    { title: "Like Ah Boss", artist: "Machel Montano" },
    { title: "Who Let the Dogs Out", artist: "Baha Men" },
    { title: "Jean and Dinah", artist: "Mighty Sparrow" },
    { title: "Jump in the Line", artist: "Harry Belafonte" },
  ],
  "Old school dancehall": [
    { title: "Murder She Wrote", artist: "Chaka Demus & Pliers" },
    { title: "Get Busy", artist: "Sean Paul" },
    { title: "Boombastic", artist: "Shaggy" },
    { title: "No Letting Go", artist: "Wayne Wonder" },
    { title: "Heads High", artist: "Mr. Vegas" },
    { title: "Pon de River, Pon de Bank", artist: "Elephant Man" },
    { title: "Hold Yuh", artist: "Gyptian" },
    { title: "Who Am I", artist: "Beenie Man" },
    { title: "Champion", artist: "Buju Banton" },
    { title: "Mr. Loverman", artist: "Shabba Ranks" },
    { title: "Temperature", artist: "Sean Paul" },
    { title: "Ghetto Red Hot", artist: "Super Cat" },
    { title: "No Games", artist: "Serani" },
  ],
  "Modern dancehall": [
    { title: "Shake It to the Max", artist: "Moliy" },
    { title: "Passenger Princess", artist: "Valiant" },
    { title: "God Is the Greatest", artist: "Vybz Kartel" },
    { title: "Drift", artist: "TeeJay" },
    { title: "Toast", artist: "Koffee" },
    { title: "Slip N Slide", artist: "Masicka" },
    { title: "2K Era", artist: "Ding Dong" },
    { title: "Blessed", artist: "Shenseea" },
    { title: "Family", artist: "Popcaan" },
    { title: "Options", artist: "Nigy Boy" },
    { title: "Go Down Deh", artist: "Spice" },
    { title: "Gyal You a Party Animal", artist: "Charly Black" },
    { title: "Crocodile Teeth", artist: "Skillibeng" },
    { title: "Fever", artist: "Vybz Kartel" },
    { title: "Talibans", artist: "Byron Messia" },
    { title: "Woii", artist: "Valiant" },
    { title: "NY Girl", artist: "Chronic Law" },
    { title: "Mawnin Sir", artist: "Govana" },
  ],
  "Oldies": [
    { title: "He'll Have to Go", artist: "Jim Reeves" },
    { title: "Stand By Me", artist: "Ben E. King" },
    { title: "When a Man Loves a Woman", artist: "Percy Sledge" },
    { title: "The End of the World", artist: "Skeeter Davis" },
    { title: "You Send Me", artist: "Sam Cooke" },
    { title: "Release Me", artist: "Engelbert Humperdinck" },
    { title: "Kiss an Angel Good Mornin'", artist: "Charley Pride" },
    { title: "My Girl", artist: "The Temptations" },
  ],
};
const SONGS = Object.entries(GENRES).flatMap(([genre, list]) => list.map(s => ({ ...s, genre })));

// Real money. You can change these on the first screen too, before each game.
const MONEY = {
  on: true,
  symbol: "G$",
  perGold: 60,     // Guyana dollars for each piece of gold. In test games the middle player ended with 15,000 to 25,000
  most: 125000,    // the most you'll pay in total. If gold adds up to more, everyone's payout shrinks equally
  roundTo: 100,    // payouts at the end are rounded to the nearest this much
};

// How much gold things are worth.
const RULES = {
  startGold: 50, mine: 20, steal: 15,
  potGold: 40, potPepperpot: 20, potHigue: -20,
  priceWin: 30, priceSecond: 15,
  right: 15, rightLander: 30,
  tuneOne: 15, tuneBoth: 40, tunePicker: 10, // song or artiste, both, and extra for whoever picked the genre
  bandPay: 10, candle: 30, policeFine: 10, spoon: 10, spoonRest: 4, bacooMax: 17, 
  arrive: [50, 30, 20],
  rent: 10, stakes: [20, 40],     // what the Landlord plays for
  landlordEvery: 7,               // he comes knocking if there's been no fight for this many turns
  newsEvery: 8,                   // breaking news interrupts the game about this often
};

if (typeof module !== "undefined") module.exports = { FAMILY, HOST_NAME, PLACE_NAMES, FAMILY_CARDS, NEWS_CARDS, SURPRISE_CARDS, AUNTIE_QUESTIONS, PRICES, PROVERBS, SONGS, RULES, MONEY, TITLES };

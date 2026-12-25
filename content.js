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
  "Parika, Price Just Gone Up", "Land of Plenty, Not for You", "Linden, Turn It Up", "Wismar, Bridge Traffic", "Mackenzie, Big Truck Coming",
  "Ituni, Bauxite Dust", "Rockstone, Fish Fry", "Kwakwani, Who Know Where",
  "Hack's Halaal, Belly Full", "Timehri, Flight Delayed", "Golden Fleece, Check Yuh Pocket",
  "Soesdyke, Gas Gone Up Again", "Good Intent, Bad Tenant", "Bartica, Bring a Shovel",
  "Good Hope, Old People Talking", "Bush Lot, One Big Speaker", "Lethem, Cheaper in Brazil",
  "Mahdia, Last Cold Drink", "Mabura, No Signal", "Kurupukari, Ferry Taking Long", "Iwokrama, Jaguar Watching",
  "Surama, Ask the Tour Guide", "Annai, Hammock Life", "Experiment, Granny Approved",
  "Maggie's, Save Me a Souse", "Perseverance, Rent Overdue", "Potaro, Something Shining", "Tumatumari, Rapids Ahead", "Amaila Falls, Wrong Falls",
  "Menzies Landing, Boat Late", "Chenapau, Last Village", "Pakaraima, Legs Tired", "Orinduik, Almost There",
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
  { q: "A gallon of brown rice", year: "1961", unit: "cents", answer: 88, src: "Report on British Guiana for 1961" },
  { q: "A pound of bread", year: "1961", unit: "cents", answer: 20, src: "Report on British Guiana for 1961" },
  { q: "A pound of pigtail", year: "1961", unit: "cents", answer: 76, src: "Report on British Guiana for 1961" },
  { q: "One day's minimum pay for a man in the cane fields", year: "1961", unit: "dollars", answer: 3, src: "Report on British Guiana for 1961" },
  { q: "A bottle of Banks Beer", year: "About 1961", unit: "cents", answer: 24, src: "Kaieteur News, 30 Mar 2014. Year matched from the rice price" },
  { q: "A whole house", year: "About 1961", unit: "dollars", answer: 2000, src: "Kaieteur News, 30 Mar 2014. Year matched from the rice price" },
  { q: "One month's pay for a very senior public servant", year: "About 1961", unit: "dollars", answer: 120, src: "Kaieteur News, 30 Mar 2014. Year matched from the rice price" },
  { q: "One month's rent for a modest apartment", year: "1965", unit: "dollars", answer: 10, src: "Kaieteur News, 16 Oct 2016" },
  { q: "One month's pay for a junior public servant", year: "1965", unit: "dollars", answer: 100, src: "Kaieteur News, 16 Oct 2016" },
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
  { start: "Moon ah run till...", end: "daylight ketch am", wrong: ["cloud cover am", "star ketch up", "rooster crow"], means: "You can get away with it for a while, but not forever." },
  { start: "One one dutty...", end: "build dam", wrong: ["full barrel", "mek mountain", "block trench"], means: "Little by little adds up." },
  { start: "All skin teeth...", end: "nah laugh", wrong: ["nah friend", "nah sweet", "nah true"], means: "Not everyone who smiles at you is your friend." },
  { start: "If you nah hear...", end: "you guh feel", wrong: ["you guh learn", "you guh cry", "you guh fall"], means: "Ignore the warning and you'll learn the hard way." },
  { start: "Wha sweet ah goat mouth...", end: "does sour he backside", wrong: ["does bitter he belly", "does sour he teeth", "does bring he trouble"], means: "What feels good now can cost you later." },
  { start: "Nah every big head...", end: "get sense", wrong: ["know book", "wear crown", "mek boss"], means: "Looking smart and being smart are different things." },
  { start: "Every bush...", end: "ah man, night time", wrong: ["ah jumbie, night time", "ah tiger, night time", "ah shadow, night time"], means: "Fear makes everything look worse." },
  { start: "Cat foot soft but...", end: "he does scratch hard", wrong: ["he does bite deep", "he does run fast", "he claw does sharp"], means: "Not everyone who seems gentle is." },
  { start: "Fish and cast-net...", end: "nah friend", wrong: ["nah family", "nah business", "can't live together"], means: "Some people will never get along." },
  { start: "Easy snake...", end: "does bite hot", wrong: ["does live long", "does hide deep", "does strike fast"], means: "Watch the quiet ones." },
  { start: "When bird fly too fast...", end: "he pass he nest", wrong: ["he bruk he wing", "he lose he feather", "he miss he tree"], means: "Slow down or you'll miss what matters." },
  { start: "Wha rain can't full...", end: "dew can't full", wrong: ["river can't full", "drain can't full", "bucket can't full"], means: "If the big effort didn't do it, a small one won't." },
  { start: "After laugh...", end: "come cry", wrong: ["come trouble", "come quarrel", "come sleep"], means: "Good times don't last forever." },
  { start: "Ole fiyah...", end: "does ketch flame quick", wrong: ["does burn slow", "does smoke long", "nah easy fuh out"], means: "Old sweethearts find their way back fast." },
  { start: "You tell Tara and...", end: "Tara tell Tara", wrong: ["Tara tell she mumma", "Tara tell de whole village", "Tara tell yuh back"], means: "Tell one person a secret and everyone knows." },
  { start: "Good livin...", end: "nah long life", wrong: ["nah easy life", "nah happy life", "nah full belly"], means: "Comfortable isn't the same as healthy." },
  { start: "Sorry fah magga dog...", end: "magga dog turn round bite you", wrong: ["magga dog come back fuh more", "magga dog eat yuh dinner", "magga dog follow you home"], means: "Help the wrong one and they'll turn on you." },
  { start: "Nah cut yuh nose...", end: "fuh spile yuh face", wrong: ["fuh spite yuh enemy", "fuh shame yuh neighbour", "fuh hide yuh face"], means: "Don't hurt yourself just to get back at someone." },
  // more from Brown Girl Magazine's list of 35 Guyanese proverbs
  { start: "Nah tek fiyah stick ah night...", end: "fuh wha you can see in the day", wrong: ["fuh go look fuh trouble", "fuh walk pon strange road", "fuh find yuh way home"], means: "Deal with trouble while you can still see it coming." },
  { start: "If oil ah float...", end: "watah deh ah bottom", wrong: ["fire deh ah pot", "fish deh ah river", "mud deh ah bottom"], means: "A small sign tells you there's more underneath." },
  { start: "Nah tek yuh mattie eye...", end: "fuh see", wrong: ["fuh cry", "fuh sleep", "fuh read"], means: "See for yourself. Don't go by someone else's story." },
  { start: "Nah put all two foot in di river...", end: "if yuh want see how deep", wrong: ["if yuh can't swim", "when de tide high", "if yuh nah see bottom"], means: "Test the water before you commit." },
  { start: "Turtle nah want trouble...", end: "mek he walk with he house pon he back", wrong: ["mek he hide he head inside", "mek he walk slow slow", "mek he live ah water"], means: "Always be ready for trouble." },
  { start: "Monkey...", end: "turn captain", wrong: ["turn preacher", "turn landlord", "turn king"], means: "Said when the class clown suddenly gets a big job." },
  { start: "\"If meh bin know\"...", end: "always deh behind di door", wrong: ["always come too late", "never save nobody", "always deh pon de doorstep"], means: "Saying you didn't know comes too late to help." },
  { start: "Baby who ah cry ah house and ah door...", end: "ah di same ting", wrong: ["both want dem mumma", "both need feed", "both does keep you up"], means: "Treat everybody's child like your own." },
  { start: "When man mek sugar...", end: "he mattie ah suck am", wrong: ["ants come fuh visit", "he mattie ah tief am", "he mattie ah praise am"], means: "Do well and others come looking for a share." },
  { start: "Wha does hurt eye...", end: "does mek nose run watah", wrong: ["does mek heart heavy", "does mek mouth quiet", "does mek foot slow"], means: "Hurt one of the family and you hurt them all." },
  { start: "Goat seh he rather he mumma dead...", end: "befo' afternoon rain ketch he", wrong: ["befo' he lose he horn", "befo' butcher ketch he", "befo' he sleep ah rain"], means: "Goats really hate rain. Said when someone runs from a little drizzle." },
  { start: "One man money...", end: "mek too much man cry", wrong: ["mek too much man vex", "mek too much man fight", "mek too much friend"], means: "When a rich man dies, everybody suddenly grieves for the inheritance." },
  { start: "Yuh diggin hole...", end: "to fill hole", wrong: ["fuh yuh own self", "fuh bury yuh trouble", "to find bottom"], means: "Your fix just makes a new problem." },
  { start: "Gi Jack...", end: "he jacket", wrong: ["he hat", "he shoes", "he coat"], means: "Give credit where it's due." },
  { start: "If dutty deh ah roof top...", end: "yuh barrel ah ketch am", wrong: ["yuh drain ah block", "yuh yard ah full", "yuh pickney ah see am"], means: "Children pick up their parents' habits." },
  // from guyananews.org/proverbs.html
  { start: "All cassava get same skin...", end: "but all nah taste same way", wrong: ["but all nah boil same time", "but all nah grow same place", "but all nah sell same price"], means: "People can look alike and be very different inside." },
  { start: "Big tree fall down...", end: "goat bite he leaf", wrong: ["small bush grow tall", "bird lose he nest", "everybody tek firewood"], means: "Once the big man falls, even small fry stop fearing him." },
  { start: "Bush get ears...", end: "and dutty get tongue", wrong: ["and wall get eyes", "and wind get mouth", "and night get tongue"], means: "Secrets always get out." },
  { start: "Cuss when yuh ah guh...", end: "nah wheh yuh ah come out", wrong: ["nah when yuh ah come back", "nah wheh yuh eat yuh food", "nah wheh yuh sleep"], means: "Don't bad-talk where you came from. You might need it again." },
  { start: "Contrary breeze...", end: "ah mek crow and eagle light on one line", wrong: ["ah blow ship back ah shore", "ah mek kite fall down", "ah turn boat round"], means: "Hard times make enemies team up." },
  { start: "Cow deh ah pasture...", end: "he nah remember butcher deh till he see am", wrong: ["he nah know seh rain ah come", "he nah study tomorrow", "he think grass nah done"], means: "Feeling safe makes you forget the danger." },
  { start: "Cat ah ketch rat...", end: "but he ah teef he massa fish", wrong: ["but he nah ah guard de house", "but he ah sleep pon massa bed", "but he nah love massa"], means: "The same one who helps you can rob you too." },
  { start: "Clath ah easy fuh dutty...", end: "but hard fuh wash", wrong: ["but hard fuh mend", "but hard fuh dry", "but hard fuh find"], means: "Easy to mess up, hard to clean up." },
  { start: "Dah mouth dat man tek fuh court woman...", end: "ah de same mouth he ah tek put she ah door", wrong: ["ah de same mouth he ah tek fuh lie", "ah de same mouth he ah tek fuh beg", "ah de same mouth he ah tek fuh cuss she"], means: "The sweet talk while courting can turn into the words that put her out." },
  { start: "Don't mind how bird vex...", end: "it can't vex with tree", wrong: ["it can't vex with sky", "it must come back ah nest", "it can't stop sing"], means: "However upset you are, don't turn on what holds you up." },
  { start: "Dog buy rum, cow drink am...", end: "hog in sty get drunk", wrong: ["goat get headache", "fowl pay de bill", "horse get lock up"], means: "Somebody else's mess drags in people who had nothing to do with it." },
  { start: "Every rope...", end: "gat two ends", wrong: ["gat one knot", "gat one end", "gat one weak place"], means: "Every story has two sides." },
  { start: "Every fowl...", end: "feed pon he own craw", wrong: ["scratch fuh he own corn", "know he own nest", "roost pon he own branch"], means: "Everyone has to find out what's good for them." },
  { start: "Every best friend...", end: "get a next best friend", wrong: ["get a secret", "turn worst enemy", "gat a big mouth"], means: "Tell your best friend and their best friend knows too." },
  { start: "Fish ah deh ah watah...", end: "but nah ah dam tap", wrong: ["but he nah ah drink am", "but he nah own de river", "but he nah know sea"], means: "You can matter in one place and not in another." },
  { start: "Fish ah play ah sea...", end: "he nah know watah ah boil fuh am", wrong: ["he nah know net deh near", "he nah study hook", "he nah know tide ah turn"], means: "While you're enjoying yourself, trouble may be cooking for you." },
  { start: "Good gubby...", end: "nah ah float ah tap", wrong: ["nah ah swim ah shallow", "nah ah bite every hook", "does hide ah bottom"], means: "Good things don't come easy." },
  { start: "Hungry...", end: "nah know bam-by", wrong: ["nah know shame", "nah know manners", "nah know nobody"], means: "When you're hungry, you can't wait for later." },
  { start: "If yuh finger get sore...", end: "nah tek am and throw way", wrong: ["tie am up and keep am", "nah point am ah nobody", "yuh whole hand ah feel am"], means: "Don't give up on family who go wrong." },
  { start: "If yuh eye nah see...", end: "yuh mouth nah must talk", wrong: ["yuh heart nah must grieve", "yuh ears nah must hear", "yuh foot nah must walk"], means: "Don't talk about what you didn't see yourself." },
  { start: "It nah good to shove yuh foot...", end: "in every stocking", wrong: ["in every shoe", "in every door", "in every river"], means: "Don't push yourself into everything." },
  { start: "If yuh nah get wing...", end: "nah ah guh ah bird sport", wrong: ["nah climb high tree", "nah jump off roof", "nah follow bird"], means: "Don't go where you don't belong." },
  { start: "If yuh plant plantain...", end: "yuh can't reap cassava", wrong: ["yuh can't reap banana", "yuh must wait long", "yuh can't eat am green"], means: "You reap what you sow." },
  { start: "If trousers seh massa teef...", end: "yuh can't doubt am", wrong: ["massa must hide", "shirt must know too", "nobody can argue"], means: "When someone that close tells on you, it's probably true." },
  { start: "Lil boy nah climb ladder...", end: "to turn big man", wrong: ["to reach big man shoulder", "to pick ripe mango", "to touch de sky"], means: "Only time makes you grown." },
  { start: "Lil ah sick...", end: "big ah get better", wrong: ["big ah suffer", "big ah sick too", "big ah call doctor"], means: "Small beginnings can grow into something strong." },
  { start: "Mouth cut trousers...", end: "nah ah fit massa", wrong: ["nah ah hold belt", "nah ah last long", "does tear quick"], means: "Big talk about yourself doesn't always measure up." },
  { start: "Macaw ask parrot if mango ripe...", end: "he seh one, one", wrong: ["he seh go see fuh yuhself", "he seh nah yet", "he seh ask monkey"], means: "Don't tell everything. Let them find out some for themselves." },
  { start: "Nah all who guh ah church house...", end: "ah guh fuh pray", wrong: ["ah guh fuh sing", "ah guh fuh God", "ah know de Bible"], means: "Not everyone is what they seem." },
  { start: "Nah one time...", end: "fire mek peas boil", wrong: ["rain full barrel", "hen lay egg", "cassava get soft"], means: "Some things take a long time." },
  { start: "Nah because dog ah play with yuh...", end: "he nah bite yuh", wrong: ["he ah yuh friend", "he nah hungry", "he nah gat teeth"], means: "Friendly can still hurt you." },
  { start: "Nah every crab hole...", end: "get crab", wrong: ["get snake", "get water", "get mud"], means: "Things don't always turn out like you expect." },
  { start: "Nah mind how pumpkin vine run...", end: "he must dry up one day", wrong: ["he must stop ah fence", "he can't bear forever", "pumpkin nah fall far"], means: "Everything ends sometime." },
  { start: "Nah everything scholar know...", end: "he learn from teacher", wrong: ["he must talk", "he learn from book", "he understand"], means: "You learn from everyone around you." },
  { start: "Never guh ah store ah night...", end: "fuh buy black cloth", wrong: ["fuh buy white cloth", "fuh buy red cloth", "fuh buy new shoes"], means: "Don't decide until you can see everything clearly." },
  { start: "No good carpenter...", end: "does get good wuk bench", wrong: ["does get good wood", "does get good pay", "does blame he tools"], means: "The skilled are expected to manage even without good tools." },
  { start: "Nobody want...", end: "dutty powder", wrong: ["dutty clothes", "ole broom", "bad name"], means: "Nobody wants a bad reputation." },
  { start: "One kiss...", end: "nah done lips", wrong: ["nah mek marriage", "nah mek wife", "nah full belly"], means: "What you enjoyed once is still there to enjoy." },
  { start: "Orange yellow...", end: "but yuh nah know if he sweet", wrong: ["but he nah ripe yet", "but de seed bitter", "but he skin thick"], means: "Don't judge by the outside." },
  { start: "Only knife...", end: "ah know whah in pumpkin belly", wrong: ["ah know how pumpkin hard", "ah know whah in coconut", "ah know pumpkin seed"], means: "Only hard times show who someone really is." },
  { start: "Rain ah fall ah roof...", end: "yuh put barrel fuh ketch am", wrong: ["yuh run fuh shelter", "yuh bring in clothes", "yuh close window"], means: "Chances come to everybody. Catch them." },
  { start: "Shame face...", end: "ah feel like cent ice", wrong: ["ah burn like pepper", "ah hide like crab", "ah heavy like lead"], means: "When you're shamed, you wish you could melt away." },
  { start: "Some pork-knockers...", end: "does only clear track fuh monkey run race", wrong: ["does only dig hole fuh next man find gold", "does only find river sand", "does only cut road fuh tiger walk"], means: "Some people do the hard work and others enjoy it." },
  { start: "Seven years...", end: "nah too much fuh wash speck off ah bird neck", wrong: ["nah too long fuh wait pon friend", "nah enough fuh change tiger stripe", "nah too much fuh pay debt"], means: "Some people never change." },
  { start: "Slow fire...", end: "ah boil hard cow-heel", wrong: ["ah cook sweet pepperpot", "ah bake good bread", "ah soften hard cassava"], means: "Patience gets hard things done." },
  { start: "Tongue nah gat teeth...", end: "but he ah bite fuh true", wrong: ["but he ah cut fuh true", "but he ah chew fuh true", "but he ah sting fuh true"], means: "Words can hurt." },
  { start: "Turtle can't walk...", end: "if he nah push he head outa he shell", wrong: ["if he carry heavy load", "if he fraid de road", "if he nah leave he pond"], means: "You have to take a risk to get anywhere." },
  { start: "Too much sit down...", end: "ah bruck trousers", wrong: ["ah bruck chair", "ah mek belly big", "ah spoil bench"], means: "Sitting around wears out your pants and gets nothing done." },
  { start: "De looks ah de pudding...", end: "is not de taste", wrong: ["is not de price", "is not de cook", "is not de recipe"], means: "Looks aren't everything." },
  { start: "Vice nah hurt...", end: "but conscience ah hurt yuh", wrong: ["but sickness ah hurt yuh", "but debt ah hurt yuh", "but shame ah hurt yuh"], means: "Your own conscience will trouble you even if nobody else does." },
  { start: "Wasteful man money...", end: "ah guh like butter in de sun", wrong: ["ah run like water in drain", "ah fly like bird", "ah melt like ice in rum"], means: "Wasted money disappears fast." },
  { start: "When yuh buy ah dutty calico...", end: "yuh gat fuh wear am till it tear", wrong: ["yuh can't tek am back", "yuh gat fuh wash am every day", "yuh gat fuh show am off"], means: "Live with your choices." },
  { start: "When yuh play out all yuh trump cards...", end: "yuh gat to lose till game done", wrong: ["yuh gat fuh beg fuh more", "yuh gat fuh watch de next man win", "yuh hand ah empty"], means: "Use up all your advantages and you'll lose." },
  { start: "When yuh dead yuh nah sabee...", end: "and when yuh sabee yuh dead", wrong: ["and when yuh sabee yuh old", "and when yuh live yuh nah care", "and when yuh sabee yuh poor"], means: "By the time you understand, it's often too late." },
  { start: "When man done suck cane...", end: "he dash peeling pan ground", wrong: ["he forget who plant am", "he throw de stalk ah drain", "he nah thank de cane-cutter"], means: "Some people use you, then throw you away." },
  { start: "When Mumma dead...", end: "family done", wrong: ["house done", "pot done", "Sunday lunch done"], means: "Mother holds the family together." },
  { start: "When dog hungry...", end: "he ah nyam calabash", wrong: ["he ah nyam grass", "he ah eat stone", "he ah bite he owner"], means: "When you're in need, you make do with anything." },
  { start: "When gaulding see fish...", end: "he forget seh gun deh", wrong: ["he forget seh water deep", "he forget he nest", "he forget seh hawk deh"], means: "Chasing what you want, you forget the danger." },
  { start: "When yuh deh in bad luck...", end: "wet paper self ah cut yuh", wrong: ["even dog ah bite yuh", "rain ah fall pon yuh one", "even yuh shadow ah lef yuh"], means: "When luck is bad, even small things hurt." },
  { start: "When water throw away ah ground...", end: "yuh can't pick am up", wrong: ["it ah full drain", "yuh can't drink am", "sun ah dry am"], means: "You can't undo what's done." },
  { start: "When coconut fall from tree...", end: "he can't fasten back", wrong: ["he must bruk", "he can't climb back", "he ah roll ah sea"], means: "Some things can't be undone." },
  { start: "When two big bottle deh ah table...", end: "lil one nah business deh", wrong: ["lil one ah wait fuh pour", "lil one nah get drink", "lil one must keep quiet"], means: "When the big people talk, the small ones stay out." },
  { start: "When yuh want fuh swim river...", end: "yuh gat fuh plunge inside fuss", wrong: ["yuh gat fuh learn ah trench fuss", "yuh gat fuh watch de current", "yuh gat fuh tek off yuh clothes"], means: "To start something new, you have to jump in." },
  { start: "Yuh can't chew bone...", end: "with gum", wrong: ["with soft teeth", "with yuh mouth close", "without water"], means: "Don't try a job without the right tools." },
  { start: "Yuh can't fatten cow...", end: "fuh another man butcher", wrong: ["fuh another man milk", "fuh another man wedding", "pon another man grass"], means: "Don't work hard just so someone else gets the benefit." },
  { start: "Yuh can't drink mauby...", end: "and belch beer", wrong: ["and expect rum", "and taste sorrel", "and get drunk"], means: "Put in a little and you can't expect a lot." },
  { start: "Yuh can't suck cane...", end: "and blow whistle", wrong: ["and whistle tune", "and talk same time", "and chew gum"], means: "One thing at a time." },
  { start: "Yuh gat fuh blow yuh nose...", end: "where yuh stump yuh toe", wrong: ["before yuh go ah church", "where yuh wipe yuh mouth", "where yuh wash yuh face"], means: "When you're vexed, you take it out on whoever is near." },
  { start: "Dance ah battam...", end: "watch ah tap", wrong: ["sing ah tap", "pray ah battam", "watch yuh foot"], means: "Enjoy yourself, but keep an eye out for trouble." },
  { start: "Never cuss bridge...", end: "that you cross", wrong: ["befo' yuh cross", "that you build", "that carry yuh"], means: "Don't bad-talk those who helped you." },
  { start: "Monkey dress he pickney...", end: "till he spoil", wrong: ["till nobody know am", "fuh go ah town", "till he look like man"], means: "Overdoing it spoils things." },
];

// Whoever lands on a music space picks the genre. The game finds a 30 second preview of each
// song by itself and skips any it can't find. To add a genre, just copy one of these blocks.
// To use your own clip, put it in the songs folder and add  file: "songs/name.mp3"
const ALLOW_EXPLICIT = false; // true lets in songs Apple marks as explicit
const GENRES = {
  "Guyanese": [
    { title: "Electric Avenue", artist: "Eddy Grant" },
    { title: "Guyana Baboo", artist: "Terry Gajraj" },
    { title: "I Am a Guyanese", artist: "Adrian Dutchin" },
    { title: "Far From Reality", artist: "Natural Black" },
    { title: "Gimme Hope Jo'anna", artist: "Eddy Grant" },
    { title: "Baby Come Back", artist: "The Equals" },
    { title: "Come Leh We Go Sookie", artist: "King Fighter" },
    { title: "Nosey People", artist: "Jumo Primo" },
    { title: "I Don't Wanna Dance", artist: "Eddy Grant" },
    { title: "Eyes Ah Look", artist: "Natural Black" },
    { title: "People Will Talk", artist: "King Fighter" },
    { title: "Samdhin Teree", artist: "Terry Gajraj" },
    { title: "Walking on Sunshine", artist: "Eddy Grant" },
    { title: "Born and Grow", artist: "Adrian Dutchin" },
    { title: "True Guyanese", artist: "Dutty Flex" },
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
    { title: "God Is the Greatest", artist: "Vybz Kartel" },
    { title: "Drift", artist: "TeeJay" },
    { title: "Toast", artist: "Koffee" },
    { title: "Slip & Slide", artist: "Masicka" },
    { title: "2K-Era", artist: "Ding Dong" },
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
// Wrong answers for the song quiz, picked to fool anyone who doesn't really know the song.
// Titles: lines from the chorus people mistake for the title, and near-misses. Artistes: who people mix them up
// with (the original singer of a cover, a famous cover version, a bandmate, a similar act).
// No spelling tricks: someone who knows the answer should never lose on spelling.
// A song with nothing here, or fewer than 3, is topped up with others from the same genre.
const TRICKS = {
  // Guyanese
  "Electric Avenue": { titles: ["Rock Down to Electric Avenue", "Take It Higher", "Electric Boulevard"], artists: ["The Equals", "Musical Youth", "Billy Ocean"] },
  "Guyana Baboo": { titles: ["Guyana Gyal", "Coolie Baboo", "Baboo From Berbice"], artists: ["Rikki Jai", "Sundar Popo", "Babla & Kanchan"] },
  "I Am a Guyanese": { titles: ["Proud to Be Guyanese", "Born a Guyanese", "Guyanese Forever"], artists: ["Dave Martins & The Tradewinds", "Terry Gajraj", "Eddy Grant"] },
  "Far From Reality": { titles: ["Far From Home", "Wake Up to Reality", "Living in a Dream"], artists: ["Sizzla", "Jah Cure", "Richie Spice"] },
  "Gimme Hope Jo'anna": { titles: ["'Fore the Morning Come", "Hope Joanna", "Johannesburg"], artists: ["Lucky Dube", "The Equals", "Jimmy Cliff"] },
  "Baby Come Back": { titles: ["Blame It All on Me", "Please Don't Go", "Come Back to Me"], artists: ["Pato Banton", "UB40", "Eddy Grant"] },
  "Come Leh We Go Sookie": { titles: ["Sookie Sookie", "Come Leh We Go Home", "Sookie Wait for Me"], artists: ["Mighty Sparrow", "Lord Kitchener", "Dave Martins & The Tradewinds"] },
  "Nosey People": { titles: ["Mind Yuh Business", "People Talk Too Much", "Mind Your Own Business"], artists: ["Dave Martins & The Tradewinds", "Natural Black", "King Fighter"] },
  "I Don't Wanna Dance": { titles: ["Dance With You No More", "I Don't Wanna Dance No More", "Don't Wanna Dance With You"], artists: ["Billy Ocean", "The Equals", "Johnny Nash"] },
  "Eyes Ah Look": { titles: ["Eyes Ah Watch", "Nuff Eyes Ah Look", "Bad Mind Ah Watch"], artists: ["Sizzla", "Richie Spice", "Turbulence"] },
  "People Will Talk": { titles: ["Let Them Talk", "People Talking", "Let People Talk"], artists: ["Mighty Sparrow", "Lord Kitchener", "Dave Martins & The Tradewinds"] },
  "Samdhin Teree": { titles: ["Samdhin Come Down", "Samdhin Wine", "Teree Mere"], artists: ["Rikki Jai", "Sundar Popo", "Ravi B"] },
  "Walking on Sunshine": { titles: ["Walking in the Sunshine", "Sunshine Day", "Riding on Sunshine"], artists: ["Katrina and the Waves", "Rockers Revenge", "The Equals"] },
  "Born and Grow": { titles: ["Born and Raised", "Born Right Here", "Guyana Born"], artists: ["Terry Gajraj", "Dutty Flex", "Jumo Primo"] },
  "True Guyanese": { titles: ["Real Guyanese", "Guyanese to the Bone", "Proud Guyanese"], artists: ["Jumo Primo", "Adrian Dutchin", "Natural Black"] },
  // Reggae
  "Three Little Birds": { titles: ["Don't Worry About a Thing", "Every Little Thing Gonna Be Alright", "Rise Up This Morning"], artists: ["Peter Tosh", "Bunny Wailer", "Ziggy Marley"] },
  "Night Nurse": { titles: ["Only You Alone", "Night Doctor", "Midnight Nurse"], artists: ["Simply Red", "Dennis Brown", "Beres Hammond"] },
  "Money in My Pocket": { titles: ["Can't Get No Love", "Money Can't Buy Love", "Money in My Hand"], artists: ["Gregory Isaacs", "John Holt", "Freddie McGregor"] },
  "Prisoner": { titles: ["Prisoner of Life", "Freedom", "Behind Bars"], artists: ["Alpha Blondy", "Peter Tosh", "Burning Spear"] },
  "I Can See Clearly Now": { titles: ["Bright Sunshiny Day", "The Rain Is Gone", "Sunshiny Day"], artists: ["Jimmy Cliff", "Bob Marley", "Ken Boothe"] },
  "Red Red Wine": { titles: ["Make Me Feel So Fine", "Stay Close to Me", "Goes to My Head"], artists: ["Neil Diamond", "Tony Tribe", "Maxi Priest"] },
  "Rivers of Babylon": { titles: ["By the Rivers of Babylon", "Where We Sat Down", "Zion"], artists: ["The Melodians", "Bob Marley", "Jimmy Cliff"] },
  "Israelites": { titles: ["Poor Me Israelite", "Slaving for Bread", "Get Up in the Morning"], artists: ["Toots & The Maytals", "Jimmy Cliff", "Prince Buster"] },
  "I Feel Good": { titles: ["Feeling Good", "So Good", "I Got You"], artists: ["James Brown", "Freddie McGregor", "Sanchez"] },
  "The Harder They Come": { titles: ["The Harder They Fall", "One and All", "Pie in the Sky"], artists: ["Desmond Dekker", "Toots & The Maytals", "Johnny Nash"] },
  "Pass the Dutchie": { titles: ["Pass the Kouchie", "Pon the Left Hand Side", "How Does It Feel"], artists: ["Mighty Diamonds", "Aswad", "Black Uhuru"] },
  "One Love": { titles: ["Let's Get Together and Feel Alright", "Give Thanks and Praise", "One Heart"], artists: ["Peter Tosh", "Ziggy Marley", "Bunny Wailer"] },
  "Close to You": { titles: ["Close to Me", "Wanna Be Close to You", "Always Close"], artists: ["Shaggy", "Beres Hammond", "UB40"] },
  "54-46 Was My Number": { titles: ["Stick It Up Mister", "Right Now Sir", "Give It to Me"], artists: ["Desmond Dekker", "Jimmy Cliff", "The Skatalites"] },
  "Now That We Found Love": { titles: ["What Are We Gonna Do With It", "We Found Love", "Now That We Got Love"], artists: ["Heavy D & The Boyz", "The O'Jays", "Inner Circle"] },
  "Everything I Own": { titles: ["You Sheltered Me From Harm", "I Would Give Everything I Own", "Just to Have You Back Again"], artists: ["Bread", "Boy George", "John Holt"] },
  "Sweat": { titles: ["Make You Sweat", "Girl I Wanna Make You Sweat", "Long Time"], artists: ["Third World", "Shaggy", "Chaka Demus & Pliers"] },
  "Silly Games": { titles: ["Playing Silly Games", "Games People Play", "I've Been Waiting"], artists: ["Carroll Thompson", "Susan Cadogan", "Marcia Griffiths"] },
  "Big Ship": { titles: ["Sailing on the Water", "Big Boat", "Ship Ahoy"], artists: ["Gregory Isaacs", "Dennis Brown", "Beres Hammond"] },
  // Soca and chutney
  "Hot Hot Hot": { titles: ["Feeling Hot Hot Hot", "Ole Ole", "Party People"], artists: ["Buster Poindexter", "Byron Lee", "Mighty Sparrow"] },
  "Turn Me On": { titles: ["Wine Pon Me", "Come Gyal", "Wind Your Body"], artists: ["Rupee", "Sean Paul", "Machel Montano"] },
  "Tempted to Touch": { titles: ["Tempted to Love", "Can't Resist", "Touch Me"], artists: ["Kevin Lyttle", "Machel Montano", "Destra"] },
  "Sugar Bum Bum": { titles: ["Audrey", "Where You Get It", "Sweet Sugar"], artists: ["Mighty Sparrow", "Lord Shorty", "Calypso Rose"] },
  "Differentology": { titles: ["Bring Out the Flag", "Different Story", "On the Road"], artists: ["Machel Montano", "Kes", "Skinny Fabulous"] },
  "Roll It Gal": { titles: ["Wuk Up Gal", "Roll It Down", "Woman Power"], artists: ["Destra", "Fay-Ann Lyons", "Patrice Roberts"] },
  "Rum Is Meh Lover": { titles: ["Rum Is My Darling", "Me and Rum", "Rum Is My Wife"], artists: ["Rikki Jai", "Adesh Samaroo", "KI & JMC"] },
  "Savannah Grass": { titles: ["Savannah Party", "Green Grass", "On the Savannah"], artists: ["Machel Montano", "Bunji Garlin", "Voice"] },
  "Tiny Winey": { titles: ["Wine Down Small", "Winey Winey", "Little Wine"], artists: ["Arrow", "Lord Kitchener", "Mighty Sparrow"] },
  "Lucy": { titles: ["Lucy Lucy", "Bacchanal Lucy", "Whiney Lucy"], artists: ["Alison Hinds", "Fay-Ann Lyons", "Patrice Roberts"] },
  "Like Ah Boss": { titles: ["Big Boss", "Boss Wine", "Boss Lady"], artists: ["Bunji Garlin", "Kes", "Skinny Fabulous"] },
  "Who Let the Dogs Out": { titles: ["Woof Woof", "Who Let Them Out", "Doggie Song"], artists: ["Anslem Douglas", "Shaggy", "Byron Lee"] },
  "Jean and Dinah": { titles: ["Yankees Gone", "Sparrow Take Over Now", "Rosita"], artists: ["Lord Kitchener", "Lord Invader", "Lord Melody"] },
  "Jump in the Line": { titles: ["Shake Senora", "Rock Your Body in Time", "Shake Your Body Line"], artists: ["Lord Kitchener", "Mighty Sparrow", "Byron Lee"] },
  // Old school dancehall
  "Murder She Wrote": { titles: ["Murder Dem", "She Wrote", "Church Girl"], artists: ["Shabba Ranks", "Beenie Man", "Super Cat"] },
  "Get Busy": { titles: ["Shake That Thing", "Miss Kana Kana", "Diwali"], artists: ["Wayne Wonder", "Elephant Man", "Shaggy"] },
  "Boombastic": { titles: ["Mr. Boombastic", "Mr. Lover Lover", "Fantastic Lover"], artists: ["Shabba Ranks", "Beenie Man", "Sean Paul"] },
  "No Letting Go": { titles: ["Never Let You Go", "I'm Not Letting Go", "Saddle Up"], artists: ["Sean Paul", "Gyptian", "Beres Hammond"] },
  "Heads High": { titles: ["Keep Your Head High", "Head Up High", "Hands Up"], artists: ["Elephant Man", "Beenie Man", "Bounty Killer"] },
  "Pon de River, Pon de Bank": { titles: ["Pon de Floor", "River Bank Dance", "Bring It Up"], artists: ["Busy Signal", "Mr. Vegas", "Beenie Man"] },
  "Hold Yuh": { titles: ["Hold You Tight", "Wine Fi Mi", "Mi Waan Hold Yuh"], artists: ["Wayne Wonder", "Romain Virgo", "Busy Signal"] },
  "Who Am I": { titles: ["Keys to My Bimma", "Who Have the Keys", "Bimma Keys"], artists: ["Bounty Killer", "Elephant Man", "Shabba Ranks"] },
  "Champion": { titles: ["Gal Yuh a Champion", "Champion Lover", "Fling It"], artists: ["Shabba Ranks", "Beenie Man", "Super Cat"] },
  "Mr. Loverman": { titles: ["Lover Man", "Mr. Lover Lover", "Shabba"], artists: ["Shaggy", "Chevelle Franklyn", "Maxi Priest"] },
  "Temperature": { titles: ["Right Temperature", "Gal Dem Schillaci", "Keep You Warm"], artists: ["Shaggy", "Elephant Man", "Mr. Vegas"] },
  "Ghetto Red Hot": { titles: ["Red Hot", "Ghetto Hot", "Fire Inna Ghetto"], artists: ["Ninjaman", "Shabba Ranks", "Papa San"] },
  "No Games": { titles: ["Don't Wanna Play No Games", "Love Games", "Nuh Play"], artists: ["Gyptian", "Wayne Marshall", "Mavado"] },
  // Modern dancehall
  "Shake It to the Max": { titles: ["Shake It Up", "To the Max", "Bubble It"], artists: ["Tems", "Ayra Starr", "Tiwa Savage"] },
  "God Is the Greatest": { titles: ["God Is Great", "Thank You God", "Greatest"], artists: ["Popcaan", "Masicka", "Alkaline"] },
  "Drift": { titles: ["Drifting", "Dip", "Slide"], artists: ["Skeng", "Intence", "Rajah Wild"] },
  "Toast": { titles: ["Give Thanks", "Gratitude", "Raise Your Glass"], artists: ["Lila Iké", "Protoje", "Chronixx"] },
  "Slip & Slide": { titles: ["Slip Away", "Slide", "Slippery"], artists: ["Alkaline", "Kraff", "Vybz Kartel"] },
  "2K-Era": { titles: ["2000s Era", "Bring Back the Era", "Old Days"], artists: ["Elephant Man", "Busy Signal", "Charly Black"] },
  "Blessed": { titles: ["Blessings", "So Blessed", "Highly Favoured"], artists: ["Spice", "Jada Kingdom", "Koffee"] },
  "Family": { titles: ["Unruly Family", "Real Family", "Family First"], artists: ["Vybz Kartel", "Masicka", "Govana"] },
  "Options": { titles: ["Choices", "Mi Have Options", "Too Much Options"], artists: ["Rygin King", "Ding Dong", "TeeJay"] },
  "Go Down Deh": { titles: ["Go Down Low", "Bend Down Low", "Down Deh So"], artists: ["Shenseea", "Lady Saw", "Jada Kingdom"] },
  "Gyal You a Party Animal": { titles: ["Party Animal", "Every Party You Go", "Gyal Dem a Party"], artists: ["Ding Dong", "Konshens", "Busy Signal"] },
  "Crocodile Teeth": { titles: ["Shark Teeth", "Crocodile Smile", "Big Teeth"], artists: ["Masicka", "Skeng", "Valiant"] },
  "Fever": { titles: ["Gyal Give Me Fever", "Fever Pitch", "Temperature"], artists: ["Popcaan", "Mavado", "Tommy Lee Sparta"] },
  "Talibans": { titles: ["Gangsters", "Bad Man Ting", "Mi Nuh Fraid"], artists: ["Valiant", "Skeng", "Chronic Law"] },
  "Woii": { titles: ["Weh Yuh Seh", "Pree", "Mad Ova"], artists: ["Skeng", "Byron Messia", "Malie Donn"] },
  "NY Girl": { titles: ["New York Gyal", "Brooklyn Girl", "Uptown Girl"], artists: ["Masicka", "Alkaline", "TeeJay"] },
  // Oldies
  "He'll Have to Go": { titles: ["Put Your Sweet Lips a Little Closer", "Closer to the Phone", "Turn the Jukebox Down"], artists: ["Charley Pride", "Don Williams", "Marty Robbins"] },
  "Stand By Me": { titles: ["When the Night Has Come", "Darling Stand By Me", "I Won't Be Afraid"], artists: ["The Drifters", "Sam Cooke", "Otis Redding"] },
  "When a Man Loves a Woman": { titles: ["Can't Keep My Mind on Nothing Else", "Trade the World", "When a Woman Loves a Man"], artists: ["Michael Bolton", "Otis Redding", "Wilson Pickett"] },
  "The End of the World": { titles: ["Why Does the Sun Go On Shining", "Don't They Know", "It Ended When I Lost Your Love"], artists: ["Patsy Cline", "Brenda Lee", "Connie Francis"] },
  "You Send Me": { titles: ["Darling You Send Me", "Honest You Do", "At First I Thought It Was Infatuation"], artists: ["Otis Redding", "Ben E. King", "Jackie Wilson"] },
  "Release Me": { titles: ["Please Release Me", "Let Me Go", "I Don't Love You Anymore"], artists: ["Tom Jones", "Jim Reeves", "Dean Martin"] },
  "Kiss an Angel Good Mornin'": { titles: ["Love Her Like the Devil", "When You Get Back Home", "Kiss Her Good Morning"], artists: ["Jim Reeves", "Don Williams", "Kenny Rogers"] },
  "My Girl": { titles: ["Sunshine on a Cloudy Day", "Talkin' Bout My Girl", "I Guess You'd Say"], artists: ["Smokey Robinson", "The Four Tops", "Otis Redding"] },
};
const SONGS = Object.entries(GENRES).flatMap(([genre, list]) => list.map(s => ({ ...s, genre, fakeTitles: TRICKS[s.title]?.titles || [], fakeArtists: TRICKS[s.title]?.artists || [] })));

// Real money. You can change these on the first screen too, before each game.
const MONEY = {
  on: true,
  symbol: "G$",
  perGold: 60,     // Guyana dollars for each piece of gold. You can change it in the lobby. There's no limit: everybody is paid exactly what their gold is worth
  topGold: 850,    // a great game's winner ends with about this much gold (top 5% of simulated games). Shown to players as the prize to aim for
};

// How much gold things are worth.
const RULES = {
  startGold: 50, mine: 20, steal: 15,
  // Knowing things pays well, and guessing wrong costs. Gold never goes below 0.
  potGold: 40, potPepperpot: 10, potHigue: -30,
  priceWin: 40, priceSecond: 20, priceWrong: 20, priceWayOff: 2, // way off: double or half the real price, or worse
  right: 25, rightLander: 40, wrong: 15, // Granny's sayings: right, right when it's your space, wrong
  tuneOne: 20, tuneBoth: 50, tunePicker: 10, tuneWrong: 10, tuneBothWrong: 25, // song or artiste, both, bonus for whoever picked the genre, and what a wrong guess costs
  tuneClip: 12, // seconds of the song they hear, from a random point in Apple's 30-second preview (which is mostly the chorus)
  bandPay: 10, candle: 30, policeFine: 10, spoon: 10, spoonRest: 4, bacooMax: 17, 
  arrive: [50, 30, 20],
  rent: 10, stakes: [20, 40],     // what the Landlord plays for
  landlordEvery: 7,               // he comes knocking if there's been no fight for this many turns
  claimCost: 30, toll: 10, claimBonus: 10, // mining claims: price to stake one, what others pay to dig there, bonus for digging your own
};

if (typeof module !== "undefined") module.exports = { FAMILY, HOST_NAME, PLACE_NAMES, FAMILY_CARDS, NEWS_CARDS, SURPRISE_CARDS, AUNTIE_QUESTIONS, PRICES, PROVERBS, SONGS, RULES, MONEY, TITLES };

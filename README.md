# The Road to Kaieteur

## Put it online (GitHub Pages)
1. On github.com, make a new **public** repository, for example `kaieteur`.
2. Click **uploading an existing file** and drag in everything inside this folder, including the `lib`, `img`, `fonts` and `songs` folders. Commit.
3. Go to **Settings > Pages**. Under Branch pick `main` and `/ (root)`, then Save.
4. After a minute or two your game is at `https://YOURNAME.github.io/kaieteur/`.

## Play
1. On the laptop, open `https://YOURNAME.github.io/kaieteur/host.html` in Chrome and cast that tab to the TV.
2. **You:** scan the QR code and tap **I'm the host** at the bottom. Your phone is now the Continue button and your secret controller for the Landlord fights.
3. **Everyone else:** scan and type your name.
4. Press **Start the game**. The TV walks through how to play and shows every piece and its power, so you can explain. Press Continue (or Space, or Continue on your phone) to move on.
5. Everyone rolls on their phone, then picks a piece, highest roll first.

The game only moves on when you press Continue.

## Sound
The **Music** button switches the background music between on, quiet and off. **Mute** silences everything. Cast the tab with its sound on so it comes out of the TV.

## Real money
On the first screen, set what 1 gold is worth (G$60 to start). There's no limit: everybody is paid exactly what their gold is worth, so what the phones show is what you pay. Players also see the prize a great game's winner takes home (about 850 gold, so G$51,000+ at G$60). The TV and phones show gold and money together, and the last screen has a payout list. Untick **Real money** to play for gold only. For another currency, change `symbol` in `content.js`.

## Test it before the day
- Press **Check songs**. It takes about 8 minutes the first time, so leave the page open. Play works for songs already found. Listen to a few. Songs that aren't found are skipped.
- Join with one real phone and add a computer player to try a few turns.
- Do this on the same laptop and browser you'll use, because the songs are remembered there.

## If something goes wrong
- **A phone died or closed:** scan the code again (Join code button). They carry on where they were.
- **Someone can't use a phone:** press **Answer for someone** on the laptop.
- **The laptop reloaded:** press **Resume last game**.
- **The 3D is slow:** open `host.html?flat=1` for a simple flat map.
- **Your phone isn't connected in a fight:** press 1, 2 or 3 on the laptop.

## Change things
Everything is in `content.js`: names, family jokes, places, prices, proverbs, songs and how much gold things are worth.
To use your own song clip, put it in `songs` and add `file: "songs/name.mp3"` to that song.

Phones talk to the TV through free public relays (EMQX and HiveMQ). Only first names and game moves are sent.
Song previews come from Apple's iTunes search. Fonts: Bungee and Atkinson Hyperlegible (open licence). 3D by three.js.

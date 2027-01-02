# Ultimate Random Smashers: the notebook

Typed up from the handwritten design pages (Dec 24, 2026). This is the plan the game is built from.

## Gameplay
- [x] A fighting game much like Super Smash Bros, except with something called a **power move**
- [x] Hit people until your bar fills, then press a button to use your special move
- [~] Story mode (land 1 of 7 is playable): travel across the land with other characters, who can be CPUs or other players (up to 4 on the couch)
- [ ] Customize the skins and the weapons how you like (looks, outfits, weapons)
- [~] Pets aid you in battle; when they are old enough you can ride them
- [x] The characters on the left page are the starters
- [ ] You get more characters with the gacha

## Starters (final names, original designs)
| Notebook | In the game | Power move |
|---|---|---|
| Shadow Knight | Sir Inkwell | Ink Tidal Wave |
| The Destroyer | Cinderfist | Volcano Knuckle |
| The Hooded Thief | The Hooded Thief (crimson hood; not green, that looked like Link) | Four Knife Finale |
| The Golden Knight | The Gilded Guard | Giant Gold Spear |
| The Puppet King | Midnight Marionette (a girl: a clockwork doll with a wind-up key on her back) | No Strings Attached |
| The Peacekeeper | Captain Truce | Everybody Time Out |
| The Swan Fairy | Moonfeather | Midnight Featherfall |

Power move scenes come in four looks (Cute, Dark, Comic, Anime) while the style is being decided: `js/scenes.js`.

## Moves
- [x] Hit and Kick buttons, each with different attacks standing, sideways, up, down and in the air
- [x] Block: hold dodge (or a block-only button). Builds up, peaks for a perfect block, then fades until it breaks (`BLOCK` in `js/controls.js`). Power moves go through it
- [x] Controls screen: move, resize and flip the touch buttons, change keys and controller buttons
- [x] Dash: push a direction twice, fast (`TUNE.dash` in js/game.js). Works on the ground and once in the air, where it uses up the air dodge. Jump out of it for a long jump, hit for a harder dash attack, kick for a slide
- [x] Three quick hits end in a big shove; hitting while running is a dash attack

## Battle maps and the map maker
- [x] Map maker (`js/editor.js`): ground, platforms, movers, springs, spikes, scenery, start spots; seven themes; share with a code or link
- [x] Maps can scroll by themselves. Fall behind the left edge and you are out
- [x] Asteroid field maps: meteors and space junk fall now and then, with a warning spot first (`SKYFALL` in `js/maps.js` sets how often)
- [x] Ancient Ruins, Girder Dash (construction site), Meteor Drift (asteroids), Notebook Dash

## Next lands for story mode (ideas from the family)
- [x] Second land: The Lost Ruins (`js/ruins.js`)
- [ ] A space land: hop across debris and chunks of meteor, collecting the important pieces of tech you need to get back to safe ground

## The story: The First Draft
All the words are in `js/plot.js`. Villain's name can still change.
- The world is drawings in a notebook nobody has opened in years. Pages are going blank and what was on them is forgotten.
- The villain is the First Draft, the first character ever drawn. He was crossed out and replaced. He wipes the book clean so nobody is ever thrown away again, and believes he is saving everyone.
- The Randomizer is him rewriting the rules. The bosses were guarding pages from him. The lost pages and idols are his story.
- Midnight Marionette is helping him. Nobody asks who winds her key. (Clues so far: the clicking, "from a book", the third idol.)
1. The Notebook: the doodles are running away from something [x]
2. The Lost Ruins: a carved hero nobody recognizes. He speaks for the first time, and the rest of the map goes blank [x]
3. Ember Peak: Cinderfist finds out he was drawn to be a villain [x]. New rule: what the crew remembers, he can't erase. That is how each lost land comes back
3b. **Portals.** He erased hard enough to tear the paper. Each hole leads to a different drawing, so any kind of world fits, and the crew, pets and villain carry through [x]
   - Sugarcoat (`js/candy.js`): the artist's little sibling drew it on the back of page one to cheer the First Draft up. Nobody is allowed to be sad there. He never erased it [x]
   - Blueprint City (`js/robots.js`): home of the Throttle Bots crew. Every robot has a version number and the old ones get scrapped. They fell through the holes weeks ago, which is why they were already in our fights. Dirt bike stretch, laser gates, boss Version 9 (updates himself twice, overheats). In the scrap heap the First Draft has been repairing the thrown-away robots. The Marionette hides a blueprint of her key, signed X. Unlocks Patch (`js/patch.js`), pet Widget, map look Blueprint [x]
   - Idea: the Throttle Bots fighters come from a robot notebook next door [ ]
   - Every new world adds a fighter to unlock (`js/brittle.js`). First one: Brittle [x]
4. Goldgate Castle (`js/castle.js`): the Gilded Guard has been protecting an empty throne. The king was never drawn, so the guards are chess pieces and the boss is a crown and robe with nobody inside (kneel to dodge, hit him while the crown is thrown). Under the throne: the ending planned on day one, where the First Draft gets the crown. He came back and it doesn't fit any more. The Marionette knows that, and the Thief notices. Catapults, chandeliers, slamming gates. Unlocks Princess Ruckus (`js/ruckus.js`), pet Hopkins, map look Castle [x]
5. Clockwork Theater (`js/theater.js`): the Marionette's betrayal, and why. When her key runs down she stops, and for forty years somebody came in the dark and wound it: the First Draft. She promised him every page the crew found, in return for a key that winds itself. She hands them over, then doesn't use the key. The Thief winds her old one: "You could have just ASKED us." So he has every page now. Street, costume room, makeup room, the cogs, the stage. Boss: The Director (hold your pose, spotlights, props, rewinds everybody, winds down). Unlocks Powderkeg (`js/keg.js`), pet Tock, map look Theater [x]
6. Truce Harbor (`js/harbor.js`): boats crash in the fog and every wall has a wanted poster of a raccoon, Captain Koon, who took the lightning out of the lighthouse. There were two lights: the other was an anglerfish's lure. Boats couldn't tell them apart, so he turned the real one off and walked them home by lantern every night. Captain Truce's secret: the First Draft once came asking for a boat out of the story. Truce refused, and promised to tell nobody he was alive. The light comes back on and shows the lake is already half blank.
7. Moonlit Lake (`js/lake.js`): Moonfeather has been fading since the Notebook and told nobody. She always asks how everyone else is, and nobody ever asked her. What the crew remembers can't be erased, but nobody knows her favorite song, so they sit down and ask. Her reflection, Ripple, is "the part that wasn't fine". The boss, The Hush, is everything nobody said out loud. The First Draft overhears it all: "Nobody ever asked me, either." In the morning the paper ends and there are only stars [x]
   - The thinking land: fakes with no reflection, owls that move when you look away, a turtle to kick over, holes in the page, a stretch upside down inside the reflection, a boss you have to color in. Hints at once on Easy, after a few tries on Normal, after many on Hard
8. The Edge of the Page (`js/edge.js`): the finale. Everything that ever fell out of the book floats out here. Find three rocket parts (engine, nose cone, star map), fly the rocket with star cannons, then face the First Draft behind the nine lands' pages. Hit his paper balls back to knock the pages loose. Afterwards Moonfeather asks him his favorite song. Then somebody opens the box: the artist, grown up, and the artist's kid, holding a pencil. The player chooses: erase him (nobody can remember who wound the key, and pencil can be changed, so you choose again) or finish him and pick his colors. He joins as The Original (`js/original.js`). The kid writes "Can I draw the next one?" [x]
9. What comes next: a shelf of other books. The map has pages (`pg` in LANDS, `js/story.js`), so there is no limit. The Cookbook, The Songbook and The Atlas belong to one family: she cooked, he wrote the songs and drove [x]
10. The Cookbook (`js/cook.js`), playable: a giant kitchen, fight and cook at once. The recipe keeps changing because it was never one recipe: it is a list of the people she cooked for and what each of them needed. The pot was left on low because "somebody is always late". Boss: The Boilover (turn all three stove knobs off, then hit). Pet: Kettle, a teapot elephant who sprays fires. Unlocks Pepper Flint (`js/pepper.js`). Colander, Noodle hair and Flour face to find. Orders are in `ORDERS`, riddles in `RIDDLES`, fires in `COOK.burn`
11. The Songbook (`js/song.js`), playable: a concert that keeps time with the music. The last song is a duet with only the top line written. Viva Encore, the singer in the margin, sings louder so nobody notices the gaps. The empty line was never forgotten: he left it for his daughter ("hers"), and the silences were written down on purpose. Boss: The Earworm, stuck on the last line he wrote (play its tune back on the bells so it can end). Pet: Bongo, a drum-cheeked frog who thumps on the beat. Unlocks Viva Encore (`js/viva.js`). Big headphones, Rock star hair and Star glasses to find
   - `S.bt` counts beats and `GIG.clock()` lines it up with `Game.Music.beat()`. Blink platforms, speakers, Quavers and the drummer all read it. Other lands can use the same clock
   - Fight 1: copy the bells. Fight 2: wake the drummer (hit on the beat), the bass (keep the marker in the green) and the horn (knock the monsters out); each one joins the song. Fight 3: copy, backwards, upside down
   - The song itself has gaps until fight 3, then the second singer comes in (`ans` and `bns` in `js/songs.js`). On the empty page the music stops: stand still for one bar and stairs appear
12. The Atlas (`js/atlas.js`), playable: a road trip across a map with a page of ice, a desert, a night page and a sunset. Every trip is drawn over in red pen, and every line ends at the same hole in the paper. Dot Detour, the YOU ARE HERE in the corner, says there is nothing on that page. It is home: he touched that spot with his finger so often that it wore through. He is the "somebody" who was always late in The Cookbook. One line stops short, so somebody finishes it. Boss: The Runaround (hit a sign so it says DEAD END, then let him charge into it). Pet: Scamper, a turtle with a camper van. Unlocks Dot Detour (`js/dot.js`). You are here hat, All the luggage and Sun cream nose to find
   - The physics trick is folds: `FOLDS` in `js/atlas.js` lists pairs of places that touch. You keep your speed going through, and a fall counts for its real height, so a higher drop throws you further. The purple pair is an endless fall
   - Slippery pages are `ice` in the land. The boss's page freezes at half health on Normal and Hard
   - Fight 1: turn signs into one road. Fight 2: use clues to pick the one right X (every set of clues has exactly one answer). Fight 3: swap panels to put the map back in order, some upside down on Hard
   - If you miss the first big jump a few times (1, 2 or 3 by level), Dot folds you a bridge
13. The Photo Album (`js/album.js`), playable: the player makes the folds. SNAP puts a photo in the empty frame you aim at, and the last two photos are joined. Poppy Snaps took every picture, so she isn't in any: four plates, three people, and a thumb in every corner. The pets are always looking straight at the camera, which is how the crew works out somebody was there. The thumb is the only bit of her that got in. Somebody sets the timer and runs. Same family as the last three books; she is the little one who drew Sugarcoat. Boss: The Thumb (join two frames so his flash bulbs hit him from behind; he smudges the lens and your pet licks it clean). Pet: Cheese, a mouse with a camera. Unlocks Poppy Snaps (`js/poppy.js`). Birthday hat, Bright idea and 3D glasses to find
   - SNAP is the block-only button in this land: B or Q, LB or LT, or the SNAP button on a phone. Frames are the `FR` list
   - Pets have jobs here: tiny frames only a pet fits through. Your own pet opens the door and fetches the missing thing in fight 2. Without a pet, Cheese helps out
   - Next for pets: give each one its own trick to use in later books (Kettle puts out fires, Bongo keeps the beat, Scamper pulls things), and a book that belongs to them [ ]
14. The Field Guide (`js/wood.js`), playable: an autumn forest in an old nature notebook where everything has a label. Chester Nutt buried four hundred acorns and remembers nine. The labels were Grandpa's: near the end he forgot things, so he wrote them all down. He planted a tree for each person he loved, then forgot where. The forest is everything Chester lost ("You just never got to see what they turned into"). So forgetting isn't always an ending, which the First Draft needed to hear. Boss: Gusto, a leaf blower who wanted a tidy path. Pet: Memo, a hedgehog covered in sticky notes. Acorn cap, Leaf crown and Snack storage cheeks to find
   - Stand on a mound and press DOWN to plant. The tree lifts you up. Hit the trunk and it falls the way you hit it, as a bridge, a hammer or a domino. Trees are `S.tr`, mounds are `MD`, tree length is `TL`
   - Fight 1: land a tree on the locked stash. Fight 2: follow the pile with the acorn in it. Fight 3: a few acorns and one push have to ring every bluebell
   - Gusto: a tree that falls on him stuns him. Falling into his wind, it gets blown back at you. He creeps toward you, so he can be lured. Ducking dodges the leaves and the wind
   - Crumbling branches over the second gap, with pinecones coming down. After enough falls Chester nails them up
   - Works from a pet's back, and a tree can be chopped while standing on top. `step3` is the line at the top, `signs` the big arrows: straight away on Easy, after a while or some misses on Normal and Hard
   - The windy stretch before Gusto has three gaps: wind against you, wind behind you, then both in turn (`blows`, `windy`). Whirls of leaves (`whirl`) carry you up, rope planks (`hang`) swing with the gusts, windsocks and a GUST arrow warn you. After enough falls the wind eases
   - Chester is unlocked from the start, so this land has no fighter to win
15. The Flight Log (`js/flight.js`), playable, first land on map page 3: a pilot's log that only talks about going up. The pilot is Poppy's mum, who was away a lot ("She kept leaving." "She kept landing."). Find the propeller, battery and plug, start the giant fan, tumble up the shaft, learn to fly in the wind tunnel, cross two gaps on blowers, get in Koon's plane, jump out, time the parachute, steer to the target. Boss: Heft, a brass paperweight who won't let pages leave. Pet: Crease, a paper crane (hold jump on his back to glide in any land). Flying cap, Propeller hat and Flying goggles to find
   - `S.fy` is the plane ride: climb, door, fall, chute, land. In `fall` the players stay in one patch of sky and everything rises past them; `off` slides the real ground up under the parachutes
   - Green on the dial is 1900 to 3200 ft. Early drifts, late splats. Chester doesn't need a parachute: his tail and low weight keep his falling speed safe (true of real squirrels)
   - Heft can't be dented. He squashes whoever he jumps at, so float on a floor fan until he sits on it: it blows him upside down

## Real bodies (`js/bodies.js`)
Amelia, Tommy, Buddy Dude and the Masked Maniac have their own bodies now instead of the robot one. Maniac is built like the Hooded Thief. Hound, Beanie, Cube and Visor are still robots on purpose: Blueprint City is about robots.

## Chester Nutt (`js/nutt.js`)
A squirrel, unlocked from the start, drawn by the maker's engine to match Captain Koon: giant curly tail (it springs straight when he is hit, `zing` in kit.js), huge legs, green sweatband, acorn club. Winter Stash: three stomps shake acorns loose, then a giant one lands. The squirrel head, ears, face, tail, the acorn club and `haunch` (near leg and tail in front of the body) were added to `js/kit.js` by hand. Add them to the maker in Game-3 before running `tools/kit.py` again, or they will be lost.

## Ice
Any ground with `ice` (js/game.js): quick to speed up, a quarter faster, slow to turn, hardly stops. Crouch to slide even further.

## Your own songs (`js/tape.js`)
Sound screen, Add my songs. The files stay on that device (IndexedDB) and are never sent anywhere. Off, In fights or Everywhere. The Songbook always plays its own music because the land moves to the beat. Songs from streaming apps are locked and will not load.

## The Land (names are suggestions; the kids can change them)
1. The Notebook (Sir Inkwell), playable. Boss: The Scribble King. Pet: Blot
2. The Lost Ruins (The Hooded Thief), playable. Boss: Old Rumblestone. Pet: Pebble (took the place of Pickpocket Alley)
3. Ember Peak (Cinderfist), playable. Boss: The Destroyer. Pet: Toast. `js/ember.js`
4. Goldgate Castle (The Gilded Guard), playable. Boss: His Majesty, Nobody. Pet: Hopkins
5. Clockwork Theater (Midnight Marionette), playable. Boss: The Director. Pet: Tock
6. Truce Harbor (Captain Truce), playable. Jetpack stretch: hold jump to fly. Boss: The False Light. Pet: Bosun, who fishes you out of holes. Unlocks Captain Koon (`js/koon.js`), drawn by hand in the character maker
7. Moonlit Lake (Moonfeather), playable. Boss: The Hush. Pet: Mochi, who floats and spots fakes. Unlocks Ripple (`js/ripple.js`). Moon crown, Water lily and Moondust to find
8. The Edge of the Page, playable, page two of the map. Boss: The First Draft. Pet: Orbit, a baby planet that pulls gems in. Unlocks The Original. Space helmet and Constellation to find

## Pets
- [x] Babies can only help by hurting enemies
- [x] A baby is only as powerful as its level. Leveling it up makes it stronger and older
- [x] Your pet comes to regular fights with player 1 and learns there too (counts as level 4 at most, to keep fights fair). Gems buy food: 100 gems = 30 growth
- [x] Story mode saves after every fight you win. Continue picks up from there
- [x] At a certain level (3) you can ride it into battle. Riding makes you faster, especially on a fast pet
- [x] Speed makes your special move come back faster
- [x] The whole crew's baby pets come along in story mode
- [~] 7 starter pets (4 made: Fizz the cotton candy lamb, slowly heals you; Blot the ink pup, fast to ride; Pebble the stone turtle, you take less damage; Toast the dragon, you hit harder), one for each of the 7 characters. You get them through story mode
- [ ] After you collect all 7 starters, the pet gacha opens
- [ ] Pets can wear armor. Armor boosts different stats

## Gachas
| Gacha | Gets you | 1 pull | More pulls |
|---|---|---|---|
| Character | characters | 1,000 gems | 10 for 10,000 |
| Pet | pets | about 1,000 gems | 5 for 5,000 |
| Special event | special characters, pets, weapons, etc. | usually 100 event currency | 10 for 500 |

Gems are found by playing story mode (they are saved up already; the gachas are not built yet).

## Special events
- [ ] Either a collaboration with another thing, or seasonal. They last a few weeks, then the game goes back to normal
- [ ] Each event has its own lobby: special story modes, gachas, arcade games, and things to buy (costumes, armor, weapons and more)
- [ ] Event things can't be got in normal gameplay

## Arcade
A fun place to do other things besides story mode or the arena. Up to 4 players on the couch, unlimited online.

Couch play works on several phones and tablets: one is the main screen, the others join with a code (`js/net.js`). True online play with strangers is not built.
- [ ] Dirt biking where you make other people crash with powers
- [ ] Cooking with the weapons you have
- [ ] 12 person race with friends
- [ ] Putting on a theater show for other characters
- [ ] Drop a beat with other players
- [ ] ...and so much more

## Added while building (not in the notebook, easy to remove)
- **The Randomizer**: every so often the rules change for everybody (giants, low gravity, ice...). Fits the "Random" in the name. On/off switch in the menu.
- The 8 Throttle Bots riders are playable guests.

## Costumes
- [x] Hats and face paint for every fighter (`js/wear.js`), from the notebook's "customize the skins". Three hats and three faces are found backstage in the Clockwork Theater, the rest cost 150 gems each in the Costumes menu
- [ ] Whole outfits and different weapons

## Create menu
- [x] One button on the main menu: Fighters, Costumes, Maps
- [x] Fighters you draw in the character maker (Game-3/maker) are playable (`js/mine.js`). The maker opens in a window over the game. Both live on sketchyz28.github.io, so they share a save on each device. Pick a type and a power move, up to 8 at once, all on one roster tile
- [x] `js/kit.js` is the maker's drawing code, copied by `tools/kit.py`. Run that again whenever the maker gets new parts
- [ ] Hand-made characters as story bosses or friends to find

## Map maker extras
- [x] Ice: any ground, platform or mover can be made icy. Saved as a 7th number on the piece, so old map codes still work

## Costumes and makeup (`js/makeup.js`, v2.1)
Tabs: hats, face paint, eyes, lips, moustaches, scars, bruises. Makeup stacks (up to 12 on one face), has colors, and can be dragged, resized and turned. Hats and face paint are found or bought; makeup, scars, bruises and all but the fancy moustache are free. Battle bruises (`Look.bumps`) appear by themselves as a fighter takes hits; the switch is in the Bruises tab. The bump (`f.bump`) grows with every hit of 12 or more, wobbles when they run, and pushes hats up. `FACE_AT` says where each fighter's eyes and mouth are: add a line there for every new fighter.

## Outlines (`js/lines.js`)
`THIN.k` sets how thick every outline is: 0.46 now, to match Captain Koon, 1 was the old look. Fighters from the maker keep their own.

## Living skies (js/sky.js)
The sky is a small WebGL picture (the Throttle Bots sky shader), drawn under the painted sun/moon/Earth. Sky.LOOKS has one line per theme: give a new land a line there, or it keeps its painted sky. Controls has "Moving skies: On/Off". Slow frames make it smaller, then switch it off; no WebGL = the painted sky.
The character maker draws finer lines (LW 1.75); tools/kit.py turns that back into 2.6 for the game, which THIN.k is matched to.

## Routes (js/routes.js)
Things any land can use: `climb` (towels, vines, chains, ladders, noodles), `secret` (a cover over a hidden place that fades when you step behind it) and `high` (how far up the camera may follow). The Cookbook has a towel up to a high route over the stove, a bread bin and a cooker hood to look inside. Also `cave` (a room inside solid ground), `swing` (logs and maces that knock you away) and `chests` (100 gems the first time, counted on the map as secrets). Rooms below ground have firm floors.
- `js/paths.js` adds these to older lands: Lost Ruins (vines over the boulder, swinging logs, stone face room, crystal cave) and Goldgate Castle (chains to the ramparts, maces, tower room, cellar hatch) [x]
- Every land has some now (v2.4), each with two hidden places: paperclips and erasers (Notebook), hot chains and fireballs (Ember Peak), licorice and lollipops (Sugarcoat), live cables and wrecking balls (Blueprint City), stage ropes and sandbags (Theater), rigging and anchors (Harbor), a willow and lanterns (Lake), a rope of stars and tiny moons (Edge) [x]
- Rope looks are in `ROPE_BITS`, swinging things in `SWINGS` (js/routes.js). Covers and rooms are drawn by `cover()` and `room()` in js/paths.js
- Idea: a reward for finding every secret in the game [ ]

## The soundtrack (v2.5)
- `js/songs.js`: one tune per land plus the map. Tunes are written as scale steps, so each boss plays its own land's tune in a darker scale, faster and heavier. `TUNES` has the notes, titles and jokes, `BEATS` the drums, `BAND` the extra instruments (the wah horn is the sassy one)
- A level names its songs with `song:` and `bossSong:`, a map theme with `song:`. A new land needs one entry in `TUNES`
- `Soundtrack.heat`: 0 while just walking, 1 when there is a fight. `Juke.heat()` sets it
- `js/juke.js`: the music room and the music volume (`SAVE.vol`). Boss tunes open once you meet the boss (`SAVE.heard`)
- The mixer (`Mixer` in `js/juke.js`): Music, Sound effects and the fight behind the menu, on the Sound screen, the pause screen and Controls. Saved as `SAVE.vol`, `SAVE.sfx` and `SAVE.back`. Any `<div class="mix">` in index.html gets the sliders

## Solo first (v3.0)
Story mode starts with no bots. Tap an empty spot or the Bots button to add up to four; the number is remembered (`urs-bots`). Bots staying home don't hold on to a character.

## Flying and falling (`js/air.js`, v3.2)
One set of air physics and poses for any land. Drag grows with frontal area and the square of air speed, so spreading out (UP) slows you, diving (DOWN) speeds you up, and a forcefield (hold BLOCK) is a sail. PUNCH rockets forward, KICK flips you up. `AIR.fly(f, wx, wy)` does a frame of flight, `AIR.set(f, pose)` picks a pose, `AIR.P` lists them. Poses are joint angles round the middle of the body, not positions, so they fit every body type in both drawing systems. Long falls anywhere use them too. Leaf whirls in The Field Guide lift you higher with a forcefield.

## Ground texture and grass (js/grain.js, v3.3)
- No picture files. The graphics card makes ten repeating tiles (stone, earth, wood, metal, concrete, cloth, paper, sponge cake, cracked rock, water), each once, the first time a land needs it. `Grain.LANDS` says which land gets which, and how strong.
- Grass is one shader strip per kind, drawn every frame and cut to fit each piece of ground. `Grain.GRASS` holds the kinds: height, width, spacing, lean, noise (rolling, patches, tufts, wild), tip (plain, seeds, glowing, flowers, stripes), curl, wind and colors. `Grain.GROWS` says which land grows which. To make a new kind, add a line.
- Blades part around the feet of anyone standing nearby. A short row goes in front of the feet. Ice has no grass.
- On a slow phone: rougher first, then no grass, and only then no moving sky. The Moving sky and grass button stops the movement.

## The view in The Field Guide (js/vista.js, v3.3)
- After the family's photos from an overlook: ridges, a river with rocks, pink fog, a valley of fall trees lit from the left, and pine branches close up. Photo colors were too bland compared with being there, so they are pushed.
- The colors are at the top of the file: `LEAF` (six tree colors), `SHADE`, `FOG`, `RIDGE`, `SKY`.
- The valley, the leaf bunches and the fog are painted once. They slide past as pictures, and only the fog, the branches and the treetops move.
- The closest treetops are mostly in shade on purpose, so fighters stand out.
- Plantable trees and small trees use `Vista.leaves`. Without a graphics card the old trees come back.

## Going over every land (js/views.js, v3.3 on)
- Goal: every land as good looking as The Field Guide. One at a time. For each: a painted view (`Vista.VIEWS.<land>`), something that moves, something big up close, better props, textured walls, its own light.
- Done: The Field Guide (fall valley), The Lost Ruins (jungle, waterfalls, half-buried temples, hanging vines; inside: carved stone, torchlight, sunbeams, shining moss).
- Next: Moonlit Lake, Ember Peak, Harbor, Castle, Edge of the Page, Candy land. Notebook, Blueprint, Road Map and Photo Album stay handmade, with better paper, ink and light.
- Planned new land: The Seed Catalog. Everybody is the size of a bug in a giant summer garden. Zinnias to bounce on, butterflies to ride, a thistle full of bees, vineyard rows, a leaning birdhouse as the boss tower.

## Light (js/light.js, v3.4)
- Dark places with real lamps. `Light.LANDS.<level>` says how dark it is, the color of the dark, and where the lamps are. Torches throw sparks.
- Fighters and monsters get a lit edge on the side that faces a lamp. Power moves, full meters, shots and blasts are lamps too.
- Gems and spikes always have a little light of their own, so the dark is never unfair.
- Slow phones lose the light on fighters first. The dark and the lamps stay.
- The family loves the torches: use this in Castle, Ember Peak, Moonlit Lake and Harbor.
- Done: Moonlit Lake (js/view-lake.js). Snowy mountains, pines and a lit village mirrored in the water, the moon's path, floating paper lanterns, lily pads, willows made of hanging strands. Lanterns, mushrooms and the big flowers light the fighters. Inside the reflection the whole view hangs upside down.

- The temple walls in The Lost Ruins are engineering plans, not magic (`Plans` in js/views.js): block and tackle, gear train, four-stroke engine, battery-switch-lamp, a counting chip, the planets, the plan for Old Rumblestone (ball, wall, crystal: how to beat him), the crystal as his battery, and a rocket to the moon. All of them move correctly. Keep it that way: no mystic symbols.
- Costumes picked up in a level last for that level, and go in the costume screen. Never save them onto a character.

## Level one is the hook (js/page1.js, js/realm.js, v3.6)
- It may be the only level some people ever play. It starts as the plainest doodle on purpose, and then shows what it's hiding.
- Page1: hits and footsteps leave wet paint, and through the paint you see a real painted valley in the same place as the doodles. Nothing happens until the first doodle is knocked out. More paint the further you go. The whole page floods when the king is beaten. Only for the eyes.
- Realm: just before the lift there is a hole in the page (after the third fight). Under it are five small planets with real gravity (1 / distance squared): meadow, fall, jungle, moonlit lake, and the page itself. Each is a taste of a later level. Three stars on the far sides, then a hole home. Walk all the way round, jump across, a second jump and a punch or kick (ZOOM) to steer. No falling off, no dying, and after 100 seconds you get home whatever you do.
- Later: the same planets could be a whole level.
- Speed (v3.7): a cutscene covers the screen, so nothing behind it is drawn. No shadowBlur and no ctx.filter on things made of many strokes: use `actorFx`, `glowLetter`, or a wide see-through line. Cut pieces out of a plain copy, never straight out of a shader canvas, and join neighbors into one piece.
- Done: Ember Peak (js/view-ember.js). A mountain with rivers of lava, smaller ones behind it, a plain of glowing crust, black columns, ash clouds that make lightning, heat shimmer. Lava is a moving painted picture (`Fire9.lava`) with bubbles that pop. Dark, and lit from below: lava, braziers, vents and the flood all light the fighters. Throne room: stone walls, tall windows with lava falling outside, hanging fire bowls.
- Done: Truce Harbor (js/view-harbor.js). A storm at night: sea stacks, five rows of rolling waves with ships between them, rain that lands on the planks, wet docks that mirror the lamps, painted houses, street lanterns, rigging overhead. The town lighthouse is dark, and the green beam far out in the fog is the boss (The False Light). His light passes over everybody. When he's beaten, a warm beam sweeps in: the real lighthouse is back on.
- Done: Goldgate Castle (js/view-castle.js). Sunset over fields laid out like a chessboard, halls lit by chandeliers, torches and stained glass. Every window, portrait, banner and statue shows a king with a blank face, because nobody ever drew him. Beat the boss and somebody pencils in smiles. A chandelier that falls takes its light with it.
- No Strings Attached saves you: use it over a drop (or far out in space) and the strings carry you back to solid ground. Costs the full meter, as always.
- Planet battle maps (js/planets.js): Pocket Planets (four small planets) and Doodle Moon (a paper planet with a face and a moon that goes round it). Pull = 1 / distance squared, the same as the space under the page. Every fighter takes its turn in a flat copy of the world unrolled from its planet, so all moves work; shots orbit and beams bend. You lose a life when you are launched far into space. New map = one line with `orb: [...]`.
- Done: The Edge of the Page (js/view-edge.js). Past the last page is where the book lives: a bookshelf as big as the sky, with one book missing and light coming out of the gap. Lost toys drift by like planets, and you stand on rulers, crayons and erasers. The last page says THE END, crossed out. The boss's page is full of rubbed-out drawings; when he is beaten a warm light opens overhead (somebody lifting the lid off the box) and the drawings come back.
- Done: Sugarcoat (js/view-candy.js). Ice cream mountains that smile a bit too hard and watch you, a layer cake castle, a river of fudge, a smile factory with ovens. The throne room windows show the real land. Beat the queen and it rains there for the first time, the faces stop pretending, and a rainbow comes out.
- Done: Blueprint City (js/view-city.js) gets built while you run through it: white lines, then scaffolding and concrete, then a finished city, then evening on the bikes (with headlights). The boss upgrades himself and the city goes with him: 9.0 dusk, 9.1 lights, 9.2 neon night. Beat him and the sun comes up. That makes every land on page one painted.
- Next: paper, ink and light for the Road Map and the Photo Album, then The Seed Catalog. Then the same comb through Throttle Bots.
- Done: The Atlas (js/view-map.js). The scenery is the road map itself, folded up into paper mountains, with its own weather on every page: summer, ice with northern lights, desert, night, sunset. Paper sun and clouds hang on threads. Nearly every sign points HOME. The red line ends at a glowing hole in the paper; what is inside only shows after you have finished the level.
- Done: The Photo Album (js/view-album.js). You walk past giant family photos with a thumb in every corner, and the two cats always look straight at the camera. Poppy is in none of them. Finish her story and come back, and she is in every one, in the ground and on the strings too.
- Only the last three painted views stay in memory (js/vista.js), so phones don't run out of room.
- Next: The Seed Catalog, a new land.
- Done: The Seed Catalog (js/garden.js, js/view-garden.js, v5.0). Everybody is bug-sized in Gran's garden, and every page says "next year". Fight 1: a bee gives directions by dancing, the way real bees do. Fight 2: blue vineyard tubes, where filling one fills its neighbors. Fight 3: a sundial, where the shadow goes the other way from the sun. Between them: zinnias to bounce on, and swallowtails to ride through raindrops as big as you are.
- The boss is the Landlady, a hungry wren. Hit a sunflower so its seeds land on a wooden board, and her beak gets stuck. She charges rent because nobody filled the feeder.
- New pet: Munch, a caterpillar who is a swallowtail by the time you can ride him. Three hats to find: flower pot, bug feelers, zinnia.
- True things in here: waggle dances, sunflower seeds 137.5 degrees apart, falling raindrops being flat underneath, and a 2,000 year old date seed that grew.
- Done: the fine-toothed comb through Throttle Bots (painted ground and views, longer tracks).
- Done: four battle maps with a trick each (js/arenas.js, v5.1). The Flower Bed: flowers sink under you and throw you when you jump, and a sprinkler blows everybody sideways. Harbor Wheel: you fight in the cars of a turning ferris wheel that changes direction. Treasure Scale: the heavy pan sinks, and a falling chest sends the other pan flying. Fall Forever: the hole in the lake is the hole in the sky, the two side doors are one door, and shots go through too. On the planets, Inkwell's wave goes round up to three times, until it hits somebody.
- Done: the tube puzzle explains itself (v5.2). Drops show which tubes a hit fills, and after a few tries an arrow shows which one to hit and how often. Its hint used to show only on Easy.
- Done: Maybe Hayes, the scarecrow (js/maybe.js, v5.3), unlocked by The Seed Catalog. Gran said "maybe this year" every spring and looked at him, so he thinks it is his name. He is stuffed with the eleven order forms she never mailed. The crow on his shoulder is Tuesday. His move grows a row of zinnias on both sides, then one giant one under everybody.
- Done: four more battle maps (js/arenas2.js, v5.3). Key Change: a piano floor that plays as you land, and chords shoot up. Log Run: logs float over a waterfall. Hot Stuff: the lava rises and falls. Paper Plane: it leans, and you slide.
- Next: more battle maps, or the next land.

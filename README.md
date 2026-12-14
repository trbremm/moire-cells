# Moiré cells

A neon petri dish where cells evolve, eat and build tissues on a landscape of moiré fields. A toy made for beauty, an
artistic project inspired by science: nothing is scripted, behaviour emerges from chemistry, physics and evolution. Live at
https://trbremm.github.io/moire-cells/ (WebGPU). The original CPU version is `reference/neon_organoid_cpu.html`; the steps
below record how it grew.

## Embryo arena

Choose **Embryo arena** or open `?go=embryo`. Start with two cells. Tap water to place more (four maximum),
drag a cell or a beacon, and change the three signal circles with the range slider. Each cell hears only
the enabled sources within range. A steering reflex curls toward a single signal and leaves a pair's overlap
once the internal comparisons settle. No race, division or automatic signal cycling.

Try **Checkpoint**, reverse the tide and step the simulation. Restore, freeze learning and repeat.
The in-memory checkpoint includes every map and regulator, the cells, sources and current. Reloading clears it.
Freeze keeps the map in use while stopping new memories and weight updates. Clear map affects the selected swimmer.
This uses the same bounded CPU model as Tidepool. Run `node tools/embryo.mjs` to check replay and growth.

## Tidepool

Choose **Tidepool** on the home screen or open `?go=tidepool`. Four stem cells race for the fruit marked by the odd signal.
Drag fruit, tap a swimmer to inspect its brain, or flip the signals. All alike lets them wander.
Try 4× speed for 30 seconds, then reverse the tide. Watch the drift error jump while old memories still steer.

This CPU arena runs without WebGPU. It ports the Creepy Crawlers Tidepool experiment into the Moiré Cells launcher.
A frozen eight-regulator circuit compares three Q1 flavours. Each swimmer grows up to 384 place memories that learn the local
current from the difference between commanded and actual motion. Steering, growth timing and the three signal sources are supplied.
The four swimmers do not divide. The full dish simulation, genetics and resource accounting stay in their own modes.
See [Tidepool checks](EXPERIMENTS.md#tidepool) for the deterministic replay.

## Run it

Online: **https://trbremm.github.io/moire-cells/** (GitHub Pages, published from `main`; give it a minute after a
push). Some views to try: `?bio=0` (the loop alone, with exclusion), `?cells=10000&bio=0&excl=0&seed=3&change=1&side=1&partner=1`
(step 8's curling waves); pick a spring in the toolbar (or press 2 or 3) and tap into the empty dish to drop a spring
of atoms (step C3). On a phone, tap the dish with the toolbar's tools; everything else is in its panels.
Since step H2 (2026-11-25) the plain link opens a HOME SCREEN with EMBRYO ARENA (free play), TIDEPOOL (the CPU nursery), CULTURE DISH (a random generated world) and TISSUE LAB
(the hand-designed organ, limb, relay sheet, pili, linking); any link with options starts as before (see "Step H2: a home screen").
Since the toy front (2026-11-22) a culture dish is a toy: a few big buttons, WORLDS and the terrain generators (try
`?terrain=maze&seed=7`, or the dice); the developer toolbar is behind the gear (key D, `?dev=1`). See "The toy front: controls,
worlds and terrain generators". Carbon is on by default since 2026-11-22 (`?carbon=0` the old chemistry): see "Carbon on by
default, and the toy worlds".

Locally:

WebGPU needs a page served over http(s), not opened as a file. In the project folder:

    python tools/serve.py

(like `python -m http.server`, but it tells the browser not to cache, so after an update you never run a mix
of old and new code; add `--lan` to reach it from other devices on the network) then open http://localhost:8000 in **Firefox** (141 or newer on Windows), **Chrome** or **Edge**.

Browsers with WebGPU (checked November 2026):
Firefox 141+ on Windows and 147+ on Apple-silicon Macs; Chrome / Edge 113+ on Windows, macOS, ChromeOS;
Chrome 121+ on Android 12+; Safari 26 on macOS, iOS and iPadOS. Not yet by default: Firefox on Linux, Android
and Intel Macs; Chrome on most Linux setups.
Without WebGPU the page shows a message and links to the CPU version.

**Laptops with two GPUs:** browsers usually pick the integrated one. On this machine both Firefox and Chrome
picked the AMD Vega instead of the GTX 1650. To change it: Windows Settings > System > Display > Graphics,
choose the browser, set "High performance", restart the browser.

## The toy front: controls, worlds and terrain generators

The user, 2026-11-22: "I love the complex terrain with obstacles. Clean up the UI controls and go for something more toylike with focus
on generating interesting mazes and topologies. Don't have the entropy panel opening by default. Shove the development stuff into one
hidden panel. I want to be able to show this to friends." Nothing here changes a rule of the simulation: the toy is the page around it,
and the worlds use only what the dish already offers (the step G0b obstacles, springs, light, currents, perfusion). Code: `src/toy.js`
(the front), `src/terrain.js` (the generators), the styles in `index.html`.

### What a friend sees

A fresh load (since step H2 the home screen's CULTURE DISH, `?go=dish`; from 2026-11-23 to H2 a link with no URL options) opens a
generated world ("A fresh load opens a generated world" below; before, the open dish) and shows only the dish and:

- **top left**, the world's name in neon capitals (OPEN DISH, MAZE seed 4821, ...) with one line about it, which fades after a few
  seconds (a hover or a tap on the name brings it back; the tap opens the worlds);
- **top right**, small buttons: **home** (since step H2: the home screen), **neon / harmonic** (the look, step H1), **share** (copies
  this world's link), **dev** (the gear: the developer mode, below);
- **bottom**, one bar of big buttons (a row on a computer, two rows on a phone), each an icon with a short word:
  - **pause / play** (Space), **speed** (1×, 4×, 16×, MAX, then 1× again: a timelapse; the button shows the speed), **undo** (the last
    wall, block or pillar you drew; a world's own walls stay), **worlds** (the sheet below), **new** (the dice, in hot pink: a new world of
    the same kind with a new seed, built at once; from the open dish or a classic dish: a random kind);
  - the tools, one lit at a time: **touch** (the default: a tap drops a ripple, a drag stirs the water and pushes cells), **wall** (drag;
    tap wall again: a POROUS wall, dashed, that stops only cells), **block** (drag a rectangle), **pillar** (tap, or drag a row), **erase**
    (drag across walls to cut a way), **cells** (a tap drops a small hexagon of seven cells, a drag a line; copies of the largest living
    group), **food** (a tap places a spring: minerals; tap food again for a vent, then oil), **light** (drag the spotlight; tap light again:
    the whole dish lit);
- the zoom buttons at the right edge (as before; the wheel, two fingers), the scale bar, and the job legend (the colours named, without
  the counts; hidden on a phone);
- a short friendly line just above the bar after each tap ("Wall: drag to draw one ...", "Link copied: send it to a friend").

No entropy panel, no stats, no line of key hints, no diagnostic text.

### Where the developer controls went: ONE place, the developer mode

The gear (top right) or the key **D** switches to the developer mode and back. It is the page as it was before the toy: the whole old
toolbar (bottom left: every tool, playback, record, and the panels light, view, rules, dish, molecules, cells), the hint line with the key
hints, and every key. One new panel comes first in that toolbar, **Developer**: back to the toy, the entropy panel (Shift+E), the stats
overlay with the frame time and the graphics card (F), the machinery view (Shift+4), the key list (?), this world's seed and shapes, and
"check the open water" (below). Everything else stays where it was: every rule switch and knob (rules), every view mode (view), new
culture, presets, obstacles and squeeze (dish), the zoos, save and load the state (rules, "Save and load the state"). Nothing was removed.
Every key works in both modes (D is new; it was free since step F0).

- `?dev=1` starts in the developer mode; `?entropy=1` opens the entropy panel (it starts CLOSED now; before, `?entropy=0` closed it);
  `?ui=0` hides every control, toy and developer alike (clean pictures).
- The entropy panel and the F overlay moved a little down so the corner buttons stay free.

### Worlds

The **worlds** button (or a tap on the world's name) opens a sheet:

- **Generate a world**: a card for each terrain generator with a PICTURE of the world it will build (its walls as the dish draws them,
  springs as dots in their inks) and its seed. A tap builds exactly that world, here and now. "other
  seeds" (the dice in the sheet's head) shows another seed for every card. Below: **or by seed**: a kind and a number, "build".
- **Classic dishes**: the open dish and the presets (Chip, Crevices, First maze, Fronts, Deep vents, Sunlit shallows, Oxygen world, Oil
  slick, Crust desert, Oases, Plumes, Colonies, Tissue lab), each with one line in plain words. They open as a fresh page, as before.

A generated world is built IN PLACE (no reload, no shader compile): the obstacles (one raster of all shapes, `obstacles.setShapes`), the
old springs and oases out, the world's springs in (per area, as a preset's), the whole dish lit (unless the URL says `?light=`), the
currents and perfusion as the world asks, the old atoms washed out (booked as gone, as Shift+C), and a fresh culture: the usual 12
founders, every one of the "light + burn" habit (as the Colonies preset's: a founder that cannot eat here only dies), SCATTERED over the
open water, as many as cover 15 % of it (about 990 cells in a maze on a 1280 x 800 screen, 200 in the caves). MY CHOICE after a test:
the first version put two packed colonies at each of the world's homes; they starved (a maze from 840 cells to 29 in 200 s; 432 to 29
with poorer springs), while scattered founders found every spring (247 of 840 left at 200 s, bright clusters round each spring, the rest
dark and dying), as the open dish's own crash (2000 to 279 at 200 s, same page) and the old Maze preset's (587 to 120 at 180 s, back to
342 at 310 s). The address bar follows the world (`history.replaceState`), so a reload or a shared link rebuilds it.

### The terrain generators (`src/terrain.js`)

Each turns a SEED into a world for the dish: obstacle shapes (strokes, rounded blocks, round pillars; solid, porous or erase, in order),
a round dish or not, springs, the colonies' homes and their number, light, currents, perfusion. Sizes are in cell radii, so a seed gives
the same world for the same dish size in R on any screen. Each has its own random stream (the simulation's is never touched).
Long walls are kept as pieces of at most 16 segments (a spiral in one piece took 1.25 s to rasterise). A terrain's springs drip richer
than a tapped one (minerals 16 atoms per s, vents 5, at least 10 and 4: at 6 a maze starved), and the first two "homes" (the places a
terrain marks as the start: a maze's corner, the clearing) get a lasting mineral spring and a slow vent if the terrain gave them none.

Pictures (`experiments/keep/ui/<kind>-s7-t1.jpg` just built, `-t240.jpg` after 4 minutes of simulation; seed 7, 1280 x 800, headless
Chrome on a shared GPU; numbers = live cells at 1 s and at 240 s):

| kind | `?terrain=` | what it is (the card's line) | how it is made | at 4 minutes |
|---|---|---|---|---|
| **Maze** | `maze` | A winding labyrinth. Food drips at one corner, richest in the far one; life gathers there and creeps along the corridors. | recursive backtracker on a grid of 15-21 R cells (long winding corridors), a few extra openings for loops (0-5 %), walls 1.6 R as long straight strokes (collinear pieces merged: 26-38 shapes); the start on the free side of the screen (left of a wide dish, top of a tall one), a vent and a mineral spring at the far end, small springs in dead ends | 973 -> 459: bright clusters in the dead ends with springs, creeping along the corridors, the rest dark |
| **Thicket** | `thicket` | A tangle of short dead ends grown from the middle, with small springs hidden in the nooks. | randomised Prim's algorithm from the centre (many short dead ends), 11-14 R, walls 1.4 R, five springs in dead ends | 876 -> 1161: the middle overgrown, a pink-and-lime tissue filling the nooks |
| **Caves** | `caves` | Chambers hollowed out of rock, joined by twisting tunnels. Food in the deepest cave. | the whole dish solid, then 5-14 round chambers (6-12 R) and tunnels (a minimum spanning tree plus one or two loops, jagged, 4.5-7 R wide) cut out; stalagmites back in the big chambers | 197 -> 263: colonies in the chambers with food, the tunnels glittering with matter |
| **River delta** | `delta` | Fresh water flows in from the left and splits into channels on its way to the sea. The flow carries food downstream. | rock with a lake at the inlet side and a sea at the outlet side, a branching river carved between (3-5 levels, channels 9-11 R narrowing to 4.2, wobbling, sometimes a cross channel), stepping stones in the sea; PERFUSION on (the pressure-driven flow of step G0b threads the channels); on a tall dish the river flows down | 375 -> 1074: the channels lined with cells, the sea's shore colonised downstream |
| **Pillar forest** | `forest` | Pillars, sparse at one side and thick as reeds at the other, with springs in the clearing and deep in the thicket. | dart throwing with a density gradient in a random direction: big pillars (up to 5 R) far apart on one side, reeds (1 R) 2.6 R apart on the other; a clearing; up to 520 pillars | 907 -> 640: flower-like colonies round the springs, the reeds nearly empty |
| **Honeycomb** | `hive` | Six-sided chambers with doorways between them, like a hive. Each door is a choice. | hexagonal chambers (13-17 R), every wall a stroke, doors (5.4 R) on a random spanning tree plus 12 % extra; the hive's rim open to a moat round it | 963 -> 844 |
| **Labyrinth** | `rings` | A round labyrinth of rings and gates. The richest food is in the middle; the way in goes all round each ring. | a round dish; rings 10-13 R apart, one gate in each, set from the outside in so each gate lies half to nearly a whole turn from the one outside it, and one spoke beside each gate forcing the long way round | 416 -> 173: life at the rim's springs and in the centre room |
| **Spiral** | `spiral` | One long corridor winding into the centre (sometimes two), with a few short cuts. | a round dish; an Archimedean spiral wall (one arm, or two interleaved: two corridors), 12-15 R corridors, 0-2 holes cut through | 410 -> 604: a full centre and a crowd at the entrance |
| **Archipelago** | `islands` | Islands in a slowly turning sea. The current sweeps food from shore to shore. | 5-18 islands, each a cluster of overlapping discs, at least 27 R apart, small rocks between; stronger eddies and gyre (0.55, 0.6 R/s) | 1009 -> 1235: the sea filling, swept into streaks between the islands |
| **Filter walls** | `sieve` | Porous walls split the dish: water and atoms pass, cells cannot. Each chamber its own colony and its own food. | 3 or 4 chambers split by wavy POROUS walls (sometimes one solid with a narrow door); each chamber its own food: minerals, a vent, oil and soap | 1075 -> 1313: a different community in each chamber, oil droplets with iridescent rims in the oil chamber |

Also kept: `first-look.jpg` (a fresh load: the open dish with the toy's controls), `worlds-sheet.jpg` (the sheet with its pictures),
`spiral-s7-t150-harmonic.jpg` (a world in the harmonic look; this one built in place over the open dish at 15 s, its founders from
that page's stream: 410 -> 74 at 150 s, where the tour's spiral grew to 604: the founders' crash varies a lot from draw to draw),
`dev-mode.jpg` (the developer mode with its Developer panel and the entropy panel), `phone-maze-s7-t90.jpg`, `phone-worlds.jpg`,
`phone-wall-tool.jpg`, `phone-pillar-tool.jpg` (390 x 844, touch; 360 cells alive at 90 s in the phone's maze).

### Links

`?terrain=<kind>&seed=<N>&dish=<W>x<H>` (kinds: maze, thicket, caves, delta, forest, hive, rings, spiral, islands, sieve; the dish in
cell radii, one decimal). The **share** button copies this world's link: the terrain, its seed and the dish's size, plus `look=harmonic`
when that look is on and any other option of the page (a chemistry switch, a rule); for a classic dish `?preset=<name>&seed=<N>`, for the
open dish `?seed=<N>`. The seed is the simulation's seed too, so opening the link always starts the same way (the same walls,
springs and founders; a world first built in place on the sharer's page had other founders, from that page's stream). On a phone a computer's (wide)
world is shown whole, smaller (zoom in with two fingers); a phone's own worlds are drawn for its tall dish (the delta then flows down).

Seeds that look good (each run 4 minutes above; the dice and "other seeds" give endless more):
- `?terrain=delta&seed=7` (four mouths and a cross channel: cells ride the flow to the sea)
- `?terrain=rings&seed=7` (three rings, the centre room full of food)
- `?terrain=spiral&seed=7` (one long corridor)
- `?terrain=sieve&seed=7` (four chambers, oil droplets in one)
- `?terrain=caves&seed=7`, `?terrain=caves&seed=12` (the Firefox check), `?terrain=thicket&seed=7`, `?terrain=maze&seed=7`
- add `&look=harmonic` for the microscope look.

### A fresh load opens a generated world

(Since step H2, 2026-11-25, the link with no option opens the HOME SCREEN; its CULTURE DISH, `?go=dish`, is the fresh load described here,
unchanged. "Step H2: a home screen".)

The user, 2026-11-23: with carbon on (the default since the carbon merge) the open dish is weak for a first look (about 170 cells at 4
minutes, one colony beside amber mud flecks), while the generated worlds grow well. So the plain link, with NO option at all, now opens a
generated world, picked at random, with a random seed (1 to 9999):

- on a computer (wider than tall): **river delta, archipelago, filter walls, thicket, pillar forest**;
- on a phone (taller than 1.15 x its width): **river delta, archipelago, thicket, pillar forest** (the filter walls left out: on a narrow
  screen their faint porous lines barely show, so the world reads as an open dish, and its cells were still thinning at 4 minutes).

How: a small classic script in `index.html`, before the modules, rewrites the address to `?terrain=<kind>&seed=<N>` when it has no query
at all. Every module then reads exactly that link, so a fresh load IS that link: the share button and a reload rebuild the same world (the
toy then adds `&dish=WxH`, as for every world). **Any option at all keeps the page as it was**: `?seed=`, `?preset=`, `?terrain=`,
`?entropy=1` (which `tools/experiment.py` and `tools/shot.py` always add), `?dev=1`, `?carbon=0`, ... and the new `?world=open`, the plain
open dish. The worlds menu's **OPEN DISH** now opens `?world=open` (it opened a bare link before), and the developer's New culture dialog
adds `world=open` if its link would otherwise be empty. `tools/shot.py --bare` opens the page with no query, as a friend does.

One line for friends: about 50 s in, as the founders' crash begins, a fresh load says once above the bar "Many of the first cells die now;
the survivors find the food and grow back. The speed button makes a timelapse" (`first-load-phone-thicket-s117-t56.jpg`). Nothing else
about the crash was changed: the first minute already looks full and lively in every chosen kind (the thinning comes between 1 and 2
minutes), and hiding it would mean fewer founders (a sparser start) or a speed the friend did not choose.

The candidates, chosen by looking (`experiments/conditions/firstload`: `make.py`, `table.py`): the five worlds that grew with carbon on,
each at seeds 3 and 12, on a 1280 x 800 and a 390 x 844 dish, 4 simulated minutes, headless Chrome on a shared GPU; live cells at
30 s / 2 min / 4 min (the open dish of a fresh load before: 1978 at 1 s, 381 at 2 min, 167 at 4 min):

| world | computer, seed 3 | computer, seed 12 | phone, seed 3 | phone, seed 12 |
|---|---|---|---|---|
| river delta | 352 / 368 / 856 | 409 / 486 / 1372 | 222 / 223 / 277 | 246 / 251 / 356 |
| archipelago | 863 / 459 / 691 | 892 / 671 / 1113 | 438 / 345 / 365 | 452 / 373 / 445 |
| filter walls | 915 / 548 / 703 | 966 / 610 / 782 | 473 / 347 / 260 | 500 / 357 / 314 (left out) |
| thicket | 795 / 364 / 456 | 789 / 416 / 702 | 397 / 230 / 185 | 397 / 267 / 256 |
| pillar forest | 782 / 392 / 500 | 790 / 405 / 587 | 420 / 241 / 240 | 406 / 289 / 378 |

What it looks like (`first-load-desk-sheet-s3.jpg`, `-s12.jpg`, `first-load-phone-sheet-s3.jpg`, `-s12.jpg`: every run at 10 s, 30 s, 2
and 4 minutes): at 10 and 30 s every world is full of small lime-and-pink groups scattered over the open water, the walls crisp; by 2
minutes many have died and life gathers at the springs; by 4 minutes the river delta's channels are lined with a lime-and-pink tissue
(the strongest: no crash, `first-load-desk-delta-s12-t240.jpg`, `first-load-phone-delta-s12-t240.jpg`), the archipelago's sea fills
(`first-load-desk-islands-s12-t240.jpg`), the thicket and the forest grow colonies round their springs, each filter-wall chamber its own
community. Books (carbon, atoms, charge) exactly 0 in every run; energy rounding at most 0.01.

THE DELTA'S MUD, kept on purpose: the page always starts the open dish's culture first (about 2000 founders in one clump in the middle) and
replaces it with the world's once a frame has run (the energy-books fix of the carbon merge). Those founders' carbon bodies stay as tar,
and walls built over the clump push it into the open water, so the river delta's channels start under an amber crust that the cells clear
within 2 minutes (`first-load-desk-delta-s3-t30.jpg`). Washed out (`?toywash=1`, as a world built later in place is: `-washed.jpg`), the
start looks clean, but that tar is the founders' first food (cells graze it into body carbon) and washed worlds grew less (seed 3 at 4
minutes, washed against kept: phone delta 77 against 277, thicket 130 against 185, archipelago 280 against 365; computer delta 790 against
856, thicket 256 against 456). So a fresh load, like every link, keeps it.

Load time: building the world (the generator and the walls' raster, `moire.toy.buildMs`) took 17 to 63 ms on this computer and 9 to 59 ms
for a phone's dish; with Chrome's CPU slowed 4x (`tools/shot.py --cpu-throttle 4`, a mid-range phone's main thread) on a phone's dish 39 ms
(archipelago) and 70 ms (thicket). The page's own start (the shaders) dominates: 60 to 90 s here with the GPU shared by other runs, the
same with or without a world.

Checked: Chrome desktop (`first-load-chrome-sieve-s3560-t8.jpg`), Chrome at phone size, touch, 390 x 844 (`first-load-phone-thicket-
s117-t3.jpg`), headed Firefox one fresh load (`first-load-firefox-thicket-s1998-t20.jpg`): each opened a generated world with the
address showing `?terrain=...&seed=...&dish=...`, no console errors; the worlds menu's OPEN DISH opened the plain open dish
(`first-load-open-dish-entry.jpg`); the survey runs (experiment URLs with `?terrain=`) behave as before.

### For the experiment tools

- `tools/experiment.py` now adds `entropy=1` (the panel's text is still read into `panel.txt`) and hides the toy's controls in its
  pictures (`#toy`, `#toy-corner`) as it hides the old toolbar; it passed `ui=0` before and still does. Conditions and `moire.*` are
  unchanged.
- `tools/shot.py` adds `entropy=1` unless the query names `entropy=`, so it prints the panel as before. Its pictures show the toy front
  now (`dev=1` for the old toolbar; `entropy=0` for a clean toy picture). Since 2026-11-23: `--bare` (no query at all: a friend's fresh
  load, a generated world), `--cpu-throttle N` (Chrome's CPU slowed N times), `--print JS` (a value printed after the shot, e.g.
  `location.href`, `moire.toy.buildMs`).
- Console: `moire.toy.build(kind, seed)` (a world in place), `moire.toy.check()` (the open water: share of the dish, share reachable
  from the colonies' homes, springs reached, shapes), `moire.toy.link()`, `moire.toy.setDev(on)`.

### Checked

- **Connected open water**: `reach()` over every kind at seeds 1, 7, 42, 1234 on a 1280 x 800 and a 390 x 760 dish (80 worlds, Node):
  every open place reachable from the colonies' homes (100 %) and every spring reached (the filter walls by design keep each colony in
  its own chamber: from every chamber's home together, 100 %). Two fixes came from it: the honeycomb's doors were widened (4.6 -> 5.4 R;
  a diagonal door was too tight in one seed) and the river delta turns on a tall dish (on a phone it had squeezed into two vertical
  strips).
- **Each kind built in place and run for 4 minutes** (the table above), one after another in ONE page per browser (so building over an
  old world, clearing its springs, perfusion on and off, the round dish on and off were all exercised): all ten keep a living culture;
  building takes 0.1 to 0.8 s of the main thread (the mask's raster; the caves' full rock is the slowest), nothing per frame afterwards;
  12 to 520 shapes.
- **Founders**: packed colonies at homes against scattered founders, maze seed 7, 200 s: 29 (432 at the start), 29 and 32 (840, without
  and with oases) against 247 scattered (840); the open dish in the same harness 2000 -> 279.
- **Phone** (Chrome, 390 x 844, touch): the bar in two rows (actions above, tools below), the zoom row above it, the scale bar above
  that, no job legend; the worlds sheet as a bottom sheet with two cards a row; a terrain built for the tall dish.
- **Firefox** (headed, the user's browser): `?terrain=caves&seed=12` runs, the toy's controls as in Chrome; no console errors.
- **Console**: no errors in Chrome (desktop, phone) or Firefox over all the runs above.
- **The developer mode**: the gear and D switch; the old toolbar with every panel, the Developer panel first; the entropy panel opens
  from it (and with Shift+E, `?entropy=1`); `tools/shot.py` and `tools/experiment.py` still get the panel's text.
- **Speed**: the toy adds no per-frame work (its buttons refresh every 0.4 s, as the old toolbar's); a world's build is a one-off.
  Frame rates were not compared against main: the GPU was shared with two other workers' runs the whole time (240 s of simulation took
  12 to 15 minutes of wall time at MAX), so any number would be noise.

### Known issues

- A world's culture starts with the founders' crash, as every culture does: in the first minutes many founders die (the dark ones)
  and life gathers at the springs; a friend who looks only at the first minute sees a dying dish. MAX speed helps. How hard the crash is
  varies a lot from one founder draw to the next (a spiral: 74 or 604 left); the dice gives another draw. A world built in place starts
  in the morning (as a fresh page does).
- The corners of the screen hold the controls (the name, the corner buttons, the bar, the job legend on a wide screen): part of a world
  can hide behind them (the maze starts on the free side; other kinds may put food behind the bar).
- A shared link carries the dish's size: on a phone a computer's world is shown whole and small (zoom with two fingers); a world made on
  the phone is tall. The culture of a shared link is the same at the start (the same seed); it then differs as it runs.
- The worlds' pictures are made on the CPU, one per frame, when the sheet opens (40 to 200 ms each here; a slow phone may take a second
  or two to fill the sheet).
- A world built in place keeps the page's heat and its time of day; the old atoms are washed out (booked as gone); the founders are always
  12 of the light + burn habit (photosynthesisers with carbon on, since the carbon merge; `?habit=` overrides; the New culture dialog in the developer mode still offers everything).
- Undo removes only what was drawn by hand; there is no "clear my drawings" in the toy (the developer's Dish panel has clear).
- Fixed on the way: the page's safety net (index.html) said "The page did not start" when the modules took more than 8 s to load and
  then STAYED over the running dish (seen twice here while the machine was busy; a phone on a slow connection could hit it). It now waits
  15 s and goes away by itself once the modules do start (src/main.js).

### Step V1: level of detail from band limits

BUILD QUEUE item 6a6f (the user, 2026-11-25, brought an approach from another project: `design/lod_band_limits.md`). DRAWING ONLY: the
simulation never sees it, and `?lod=0` draws exactly as before (checked pixel for pixel, below). Code: `src/lod.js` (the declared table,
the knobs, `moire.lod.table()`), `src/shaders/lod_common.wgsl` (the one shared fade, `lod_keep`, and `lod_mix`), and the step V1 parts of
`cell_draw.wgsl` (neon `fs` and harmonic `fs_harm`), `matter_draw.wgsl`, `landscape_draw.wgsl`, `motor_draw.wgsl`, `tendril_draw.wgsl`,
`obstacles_draw.wgsl`; `src/kin.js` (the marker stripes no longer switch on at zoom 3), the View panel switch (`src/actions.js`).

### The idea in one paragraph

Every drawn feature is declared once with its size in the world (in R, the cells' radius, or in dish px for the dish's own fixed grids)
and the kind of limit it must clear on screen: PIXEL 1 (the tube's line), GRID 3 (patterns: dust, dots, stripes, fibres, pores), BEAT 6
(parts: engine marks, the battery core, a phagosome, a flagellum) and HOST 12 (marks that sit on a part: pump notches, wall bricks, cilia,
tendrils; their host, the cell, must be 2 beats across). Screen size = world size x s, s = device px per R (dish px per R x the camera's
zoom x the device pixel ratio). A feature is kept by a smoothstep over +-30 % of its limit, so nothing pops while zooming. What fails is
not just dropped: its light goes into its cell's tone or tube (values over details), and zoomed out the walls two cells share dim and
close their seam (merge), so packed tissue reads as one lit mass with a bright outer outline.

### The cell's sign ladder

- FULL (2.5 beats, 15 px across, and more): the neon tube and every part, as before.
- SIMPLIFIED (1.25 to 2.5 beats, 7.5 to 15 px): the tube and ONE core, a fixed small disc in the battery's green as bright as the battery
  is full (the full core's area-by-charge form fails its own beat limit first). The engine marks fade by their own size (beat); 80 % of
  their light lights the tube instead (busy cells shine brighter, as the hum: up to x2), 20 % tints the inside in their inks. Granules
  (grid) fold into an amber tint, a meal's ghost (beat) into the host's tint.
- MINIMAL (below 7.5 px: 10 000 cells, phones, big worlds): a lit blob in the JOB colour, a small lamp brightest at its middle (a little
  brighter the fuller the battery), its tube at 70 %. Colour always means the job.
- MERGE: a side shared with a touching neighbour (Cell.nbr) dims its tube by up to 35 % as the cell falls below the full form, a third
  of that light goes into the inside, and the tubes' gap from the wall closes (the two neighbours' tubes meet as one line). Free sides keep
  their full tube: a colony keeps its outline. Harmonic: half as much (a shared wall is one green interface).
- SILHOUETTE LAST: the tube (and the harmonic rim) never thins below one device pixel; a tube that would be thinner is drawn 1 px wide and
  dimmed by the width it lost. Halos were already in screen px (the neon pass).
- Membrane damage dashes (grid) become a dimmer whole tube; wall bricks (host) a flat rim as covered as the wall; pump notches (host) fade,
  the tube's tinted segment stays; the self-marker stripes fade in by their period (grid) and the cell (host) instead of switching on at
  zoom 3 (they only darken, so they cut in smoothly; zoomed in exactly as before); the machinery's lattice dots (grid) become their tone.
- Harmonic: fibres and striations in cells (grid) become their average orange, granules (orange) and engine granules (violet) their tone,
  the rim's merged green a faint inside tone.

### The dish

- Substances as DUST (the default): the grid square (3.2 dish px) is right at the grid limit at zoom 1 on a desktop (kept 0.66): the specks
  mix with an even glow of the same light (each kind's ink x the share of a square its speck covers); fully a glow on small or squeezed
  dishes. As HALFTONE (machinery): the same at the halftone's spacing (13 px at zoom 1: kept).
- Harmonic crust strands: their average orange below the grid limit (kept 0.5 at zoom 1).
- The fields' machinery dots: their tone below the grid limit. Porous walls' pores and dashes (2 px apart: always below it at zoom 1):
  an even lighter fill and a half-bright edge.
- Flagella (beat, by their length: kept nearly always), cilia and tendrils (host: the cell) fade; a rope keeps a quarter (structure).
  Fading motors light their cell's tube a little. Bone lamellae (grid) become an even ivory tone.

### Switches, knobs, console

- `?lod=0`: off (the drawing as before step V1). View panel, Look: "level of detail".
- `moire.lod.params`: spread 0.3, merge 0.35, wallFold 0.35, fold 1, partTube 0.8, tubeMax 2, signFill 0.18, signLamp 0.7, signTube 0.7,
  coreR 0.34, harmFill 0.3. The limits: `LOD_LIMITS` in `src/lod.js`.
- `moire.lod.table()`: each feature's screen size and kept share at zoom 1, 3, 8 for the dish as it is.

### The table (from `moire.lod.table()` in the page)

Screen size (device px) and kept share. Desktop: 1280 x 800 window, R 6.48 dish px, 1 device px per dish px; 10 000 cells: R 2.90; phone
(headless, 390 x 844, the page draws at 2 device px per CSS px): R 4.99, 2 device px per dish px. The marker row uses a typical period of
0.25 R (its genes range 0.12 to 0.5 R); at 10 000 cells the tube is 0.87 px (0.3 R) and is drawn 1 px wide at 0.87 brightness.

| feature | limit | desktop x1: px, kept | x3 | x8 | 10 000 cells x1 | phone x1 |
| --- | --- | --- | --- | --- | --- | --- |
| cell.full | beat x2.5 (15 px) | 13 px, 0.18 | 38.9, 1 | 103.7, 1 | 5.8, 0 | 20, 1 |
| cell.sign | beat x1.25 (7.5 px) | 13 px, 1 | 38.9, 1 | 103.7, 1 | 5.8, 0.04 | 20, 1 |
| tube | pixel 1 | 1.1 px, 1 | 3.3, 1 | 8.8, 1 | 1.1, 1 | 2.2, 1 |
| walls | beat x2.5 | 13 px, 0.18 | 38.9, 1 | 103.7, 1 | 5.8, 0 | 20, 1 |
| core | beat 6 | 4.7 px, 0.05 | 14, 1 | 37.3, 1 | 2.1, 0 | 7.2, 0.92 |
| parts | beat 6 | 3.1 px, 0 | 9.3, 1 | 24.9, 1 | 1.4, 0 | 4.8, 0.07 |
| granules | grid 3 | 1.3 px, 0 | 3.9, 1 | 10.4, 1 | 0.6, 0 | 2, 0 |
| phago | beat 6 | 4.5 px, 0.02 | 13.6, 1 | 36.3, 1 | 2, 0 | 7, 0.87 |
| notches | host 12 | 13 px, 0.7 | 38.9, 1 | 103.7, 1 | 5.8, 0 | 20, 1 |
| bricks | host 12 | 13 px, 0.7 | 38.9, 1 | 103.7, 1 | 5.8, 0 | 20, 1 |
| dashes | grid 3 | 2.9 px, 0.43 | 8.7, 1 | 23.3, 1 | 1.3, 0 | 4.5, 1 |
| marker | grid 3 x host | 1.6 px, 0 | 4.9, 1 | 13, 1 | 0.7, 0 | 2.5, 0.12 |
| latdots | grid 3 | 4 px, 1 | 12.1, 1 | 32.1, 1 | 1.8, 0 | 6.2, 1 |
| fibres | grid 3 | 1.7 px, 0 | 5.1, 1 | 13.5, 1 | 0.8, 0 | 2.6, 0.19 |
| flagella | beat 6 | 19.4 px, 1 | 58.3, 1 | 155.5, 1 | 8.7, 1 | 30, 1 |
| cilia | host 12 | 13 px, 0.7 | 38.9, 1 | 103.7, 1 | 5.8, 0 | 20, 1 |
| tendrils | host 12 | 13 px, 0.7 | 38.9, 1 | 103.7, 1 | 5.8, 0 | 20, 1 |
| lamellae | grid 3 | 1.9 px, 0 | 5.8, 1 | 15.6, 1 | 0.9, 0 | 3, 0.5 |
| dust | grid 3 | 3.2 px, 0.66 | 9.6, 1 | 25.6, 1 | 3.2, 0.66 | 6.4, 1 |
| halftone | grid 3 | 12.9 px, 1 | 38.7, 1 | 103.1, 1 | 12.9, 1 | 14.3, 1 |
| crust | grid 3 | 3 px, 0.5 | 9, 1 | 24, 1 | 3, 0.5 | 6, 1 |
| fielddots | grid 3 | 6 px, 1 | 18, 1 | 48, 1 | 6, 1 | 12, 1 |
| pores | grid 3 | 2 px, 0 | 6, 1 | 16, 1 | 2, 0 | 4, 1 |

### Checks

All headless Chrome on the development machine unless said (the GPU may have been shared with other work).

- **`?lod=0` draws exactly as before.** Main at the plan commit (`ee6d4e1`, an export) against this branch with `?lod=0`, the same frame:
  `?seed=3&paused=1&warmup=0&hum=0&trails=0` with the background's ripples and sheen set to 0 (they move in real time), compared pixel by
  pixel: neon zoom 1, neon zoom 8, harmonic zoom 1 and 3 (`grain=0`: the grain is random), the islands world with the machinery: **0 of
  1 024 000 pixels differ** in each. With the lod ON at zoom 8 the picture is identical too (0 pixels): zoomed in, nothing changes.
- **The simulation does not change.** The LOD lives only in draw shaders and their uniforms (nothing in a compute pass reads it). The sim
  is not bit-repeatable run to run (GPU atomics): at the same tick (`?until=20`, seed 3) two lod-off runs differ in 42 of the entropy
  panel's 50 lines, lod off vs on in 41 to 42: no more than run to run; atoms' books "rounding 0" in all three.
- **No popping.** A zoom sweep (the camera from zoom 1 to 4.6 over 9 s of simulation, one still a second at zoom 1, 1.4, ... 4.6; the
  mean brightness 0..255 of the middle half; final code): lod off 73, 94, 98, 89, 89, **75**, 72, 74, 70, 75 (the drop from zoom 2.6 to 3.0
  is the old marker texture switching on at once); lod on 61, 85, 85, 83, 75, 77, 74, 74, 69, 75 (no step; darker at zoom 1). The stills
  show the parts fading in smoothly between zoom 1.4 and 2.2. (Not a video: the motion check is these stills; no .webm was made.)
- **A/B pictures**, the same frame with the lod off and on (the run pauses, the lod is switched, the second shot is the same state):
  `experiments/keep/v1/` default dish at zoom 1 (whole and a x3 crop of real pixels), zoom 3, zoom 8; harmonic zoom 1 (crop) and 3; 10 000
  cells (crop); the islands world; phone size.
- Firefox headed: loads and draws with the lod on and off (`tools/shot.py --headed`), no console errors (also none in Chrome
  with the machinery, the harmonic look and the View panel's switch toggled live; the limb and chip presets draw). A sequence of stills
  in headed Firefox shows the WHOLE picture over the ripples blank in a few frames (2 of 11 here); the same happens on main (`ee6d4e1`: 3 of
  13), so it is older than V1 (a Firefox capture or present issue, to look at separately).
- Speed: headless Chrome, seed 3, MAX, samples from 30 to 70 s of simulation, the overlay's GPU probe of the whole drawing (ms per
  frame) and the speed reached; alternating runs; ANOTHER WORKER'S RUNS SHARED THE GPU, so single runs vary up to 2x. 2000 cells neon:
  drawing 4.1 / 3.0 ms off, 3.4 / 3.8 on; speed reached x2.24 / x2.14 off, x2.17 / x2.25 on: no difference to see. 10 000 cells neon: the
  first version (all per pixel) cost ~2.5 ms more drawing (7.5-7.8 against 10.0); with the per-cell values moved to the vertex shader
  8.7 / 11.4 off against 9.3 / 16.6 on (the second pair under heavy sharing); harmonic 7.6 / 7.0 off, 8.4 / 7.1 on. Best estimate: lod on costs
  ~0.5 ms of drawing at 10 000 cells (~5-8 %), nothing measurable at 2000; the simulation dominates (speed reached ~x0.45 either way).

### Known

- At zoom 1 on a desktop the picture is calmer but DIMMER on average than before (the parts were bright lamps; their light now lights the
  tube, x2 at most, and tints the inside, but the neon halo only lights concentrated light): mean brightness at zoom 1 about 61 against 73
  (0..255, the middle half of the frame).
- Merge reads which side touches whom from Cell.nbr (one neighbour per side): a side touching two cells is shared only with the nearest, so
  a few shared walls stay bright.
- Tendrils fade with their cell but their light does not fold into it (the cell pass does not see the tendril buffer).
- Not built: "fewer tones when small" as its own rule (the ladder leaves 2 to 3 tones), "sub-pixel motion becomes tone" (the trails
  already smear motion). The machinery's diagnostic marks (state bar, hand, arrows, ticks) keep their old pixel gates.
- The reporter view's nucleus and the inner glow are soft already and are not faded.
- Spread and limits are knobs; the choices of merge 0.35, fold shares and lamp brightness are judgement by eye (one seed, desktop and
  headless phone size), not derived.

## Files

- new: `src/toy.js` (the toy front: bar, caption, corner buttons, worlds sheet and its pictures, the Developer panel, building a world in
  place, links), `src/terrain.js` (the generators, `makeWorld`, `reach`)
- changed: `index.html` (the toy's styles), `src/main.js` (creates the toy before the toolbar, `?entropy` default, no key hints in the toy,
  `moire.toy`, the safety net's message taken away when the modules start late), `src/ui.js` (a panel can come first), `src/app.js` (the add-cell tool's tap places `cluster` cells: 7 in the toy),
  `src/obstacles.js` (`setShapes`, `shapeSd` exported), `src/culture.js` (the New culture dialog keeps `dev` and `entropy`), the safety net in `index.html` (15 s),
  `tools/experiment.py`, `tools/shot.py`

## Carbon on by default, and the toy worlds

The user, 2026-11-22: "Merge, carbon on by default." Carbon (steps C15a-C15e: carbon is the cells' body, every part paid in carbon) was
already on by default on its branch; this merge brings it to the toy front (U1), which friends see. `?carbon=0` still gives the old
chemistry exactly, and the worlds built with it are as before.

### The merge

- `main` (the toy front) merged into `carbon` with no conflicts. The toy's cells tool (a tap drops a hexagon of 7 cells) goes through the
  add-cell tool's `place()`, which gives each placed cell its carbon body, enzymes and pigment (C15c/C15d), booked in. Checked in the
  archipelago (seed 7): one tap, seven new cells, carbon, atoms and charge books 0 (`experiments/keep/c15merge/islands-s7-cells-tool-tap.jpg`).
- FIXED ON THE WAY (a U1 bug, carbon on or off): every world opened by a LINK (`?terrain=...`) started with the energy books off by
  +3.2e3 (the "rounding" line), constant from the first frame. The page seeds the open dish's culture first; the toy then seeded the world's
  culture again before any frame had run, and the open dish's founders' batteries (2000 starter charges of 1.6), handed back as heat, never
  reached the books. A world built later in place was always exact. Now the page's first world seeds its culture once a frame has run
  (`src/toy.js`): rounding 0 in every run below (the open dish's culture shows for a frame or two before the world's founders appear).

### The worlds with carbon: the founders changed (toy side only)

The first tour (maze, seed 7) with carbon and the toy's founders as U1 made them (every founder "light + burn", `habit=both`) faded: 964 ->
181 cells at 4 minutes, small cells scattered among amber mud flecks, against 459 in U1's table and 364 with `?carbon=0` in the same harness.
The reason is in the founders' genes, not the world: with carbon a light + burn founder's third engine slot holds a carbon fixer (C15d)
instead of the fermenter half of them carry with `?carbon=0`, so it lives on light alone, and its light is held down by its pigment (each
pigment needs a trace atom: the parts "limited by trace" in 63-82 % of the cells). Tried on the maze, one at a time:

| maze, seed 7 | cells at 60 / 120 / 240 s |
|---|---|
| light + burn founders (U1's choice) | 704 / 402 / 181 |
| more sugar at the mineral springs (`?cbsugar=0.2`, x3.3) | 712 / 390 / - |
| a methane seep beside each spring (as the open dish's vent has; 7 seeps) | 703 / 403 / - |
| trace springs (`?oases=4`) | 713 / 429 / - (battery income x1.7) |
| every founder a burner (`?habit=burn`) | 743 / 427 / 290 |
| the usual spread of habits (`?habit=mix`) | 682 / 369 / 327 |
| **every founder a photosynthesiser (`?habit=pigments`)** | **725 / 451 / 407** |
| `?carbon=0` (light + burn, the same harness) | 729 / 212 / 364 |

With carbon a photosynthesiser is a carbon fixer (C15d: light makes its sugar-like body carbon, it burns some of it and bonds the freed g
with t); also best in the caves (188 against 185 for the usual spread at 4 minutes, 168 against 95 at 2) and the rings (216 against 178).
So THE ONE CHANGE: with carbon a world's founders are photosynthesisers (`src/toy.js`, `toyHabit`); with `?carbon=0` they stay light +
burn; `?habit=` still chooses. No sim rule, spring recipe, rate or switch changed. The open dish (a fresh load) is not a world: its
founders are the usual spread, as before.

### Every world with carbon (seed 7, 4 simulated minutes)

Headless Chrome, 1280 x 800, each world opened by its link (`?terrain=<kind>&seed=7`), the GPU SHARED with five to seven other browsers
the whole time (0.2-0.5x real time at MAX: 4 simulated minutes took 15-25 minutes), so no speeds. Cells alive at 1 / 60 / 120 / 180 / 240 s;
U1's numbers (with `?carbon=0`, each world built in place over the open dish, so other founders) and `?carbon=0` in this harness where run.
Books (carbon, atoms, charge) exactly 0 in every run, energy rounding at most 0.04 (of 1-6 M in).

| world | carbon on | U1 (`?carbon=0`, in place) 1 s -> 240 s | `?carbon=0`, same harness |
|---|---|---|---|
| maze | 965 / 725 / 451 / 360 / 407 | 973 -> 459 | 966 / 729 / 212 / 284 / 364 |
| thicket | 884 / 685 / 425 / 479 / 733 | 876 -> 1161 | |
| caves | 184 / 171 / 168 / 172 / 188 | 197 -> 263 | |
| delta | 369 / 399 / 506 / 780 / 1063 | 375 -> 1074 | |
| forest | 910 / 692 / 465 / 457 / 553 | 907 -> 640 | |
| hive | 951 / 718 / 424 / 323 / 325 (seed 12: 983 / 778 / 397 / 347 / 377) | 963 -> 844 | 953 / 832 / 345 / 309 / 484 |
| rings | 419 / 335 / 273 / 234 / 216 | 416 -> 173 | |
| spiral | 416 / 318 / 263 / 230 / 221 (seed 12: 404 / 334 / 260 / 279 / 312) | 410 -> 604 | 416 / 314 / 60 / 93 / 190 |
| islands | 1007 / 802 / 635 / 796 / 1196 | 1009 -> 1235 | |
| sieve | 1069 / 846 / 715 / 806 / 977 | 1075 -> 1313 | |
| open dish (fresh load) | 1978 / 1645 / 381 / 180 / 167 | 2000 -> 279 (at 200 s) | 1977 / 1660 / 162 / 241 / 533 |

What it looks like (`experiments/keep/c15merge/<world>-s7-t240.jpg`): no world dies out or empties. The delta's channels fill with a
lime-and-pink tissue down to the sea (as in U1); the thicket's middle and the islands' sea overgrow; the sieve has a community in each
chamber and oil droplets with iridescent rims in the oil chamber; the maze, hive, rings and spiral keep small groups of lime light eaters
spread along the corridors, more scattered than with `?carbon=0` (which packs bright clusters at the springs: `maze-s7-t240-carbon0.jpg`;
the old founders: `maze-s7-t240-oldfounders.jpg`). New with carbon everywhere: flat amber MUD flecks (the bodies of dead founders, C15b)
and an amber-brown tar haze round the springs; the cells are SMALLER (a body must be full of carbon to grow and divide). Where U1's number
is higher, the same harness with `?carbon=0` was close to carbon (hive 484 against 325-377, spiral 190 against 221): U1's founders came
from another draw, and the founders' crash varies a lot between draws.

The OPEN DISH (the fresh load a friend sees first) is C15e's default scene, unchanged: it crashes deeper than with `?carbon=0` and stays
there at 4 minutes (167 against 533), one colony under the spotlight beside a field of amber mud (`open-s7-t240.jpg` against
`open-s7-t240-carbon0.jpg`); C15e measured it growing from 5 minutes on (half of `?carbon=0` at 20 minutes).

### Checked

- Firefox (headed, the user's browser): `?terrain=caves&seed=12` with the toy's controls, no console errors (`firefox-caves-s12-t40.jpg`).
- Phone size (Chrome, 390 x 844, touch): the maze, seed 7, at 60 s with the two-row bar (`phone-maze-s7-t60.jpg`).
- The toy's first screen and the developer mode (key D: the old toolbar, the hint line, the job legend with counts): `first-look.jpg`,
  `dev-mode.jpg`.
- `?carbon=0`: the worlds and the open dish load and run (the table's last column), other books 0.
- No console errors in any run above.

### Known issues

- The maze, hive, rings, spiral and the open dish hold fewer and smaller cells than U1's tour in the first minutes; the founders that die
  leave amber mud flecks, which may look busy.
- Two harness flakes under the heavy GPU load, both outside the simulation: "The page did not start" (U1's safety net, shown when the
  modules took over 15 s to load) failed one run, and runs started while the page was still loading failed twice with `null.dataset`;
  reruns passed.
- One seed per world (and seed 12 for the hive and spiral); 4 minutes only.

Conditions: `experiments/conditions/c15merge/` (`make.py` the probe, `table.py` the table). Runs: `experiments/runs/c15m-*`.
Code: `src/toy.js` (the first world's culture after a frame; the photosynthesising founders with carbon).

## Controls (step C3b)

(Since the toy front, 2026-11-22, this toolbar and everything below is the DEVELOPER MODE: the gear at the top right or the key D,
`?dev=1`; a fresh load shows the toy's few big buttons instead. See "The toy front: controls, worlds and terrain generators".)

Everything can be done with a finger or the mouse, through the **toolbar** at the bottom left; the keys (below) still
work and do exactly the same (one table of actions, `src/actions.js`, drives both). The toolbar folds away to one
small button (the arrow at its left end; the page remembers it; `?ui=0` starts folded). Hover a button for its name.

- **Tools** (what a tap and a drag on the dish do; one at a time, the active one outlined in cyan):
  ripple (key 1) · light spring (2) · heavy spring (3): a tap drops one, a drag stirs ·
  stir: a tap or drag stirs (ripples, and the cells near your finger are pushed along) ·
  move light (the ellipse): a tap or drag puts the spotlight there (and switches the light to spotlight) ·
  oil spring (the drop; step C12, no key): a tap drops a spring of oil, of oil with a little soap (the default), or of
  soap, as the rules panel's "oil tool drops" says.
  With a mouse: right-drag moves the spotlight, Alt+wheel tilts it, Shift+wheel turns it (the plain wheel zooms since the app step).
- **Pause / play** (Space) · **speed** (keys [ ]; a tap goes to the next speed, after MAX back to 1×) ·
  **record** (Shift+V, see below).
- **Panels** (one open at a time; tap the button again, the ×, or Escape to close):
  - *light* (the sun): spotlight / full field / off, sliders for the tilt and the direction the light comes from,
    day and night;
  - *view* (the eye): first the **look** (step C6n: neon, halo, trails, hum, show the machinery, substances as dust or
    halftone, the lattice inside the cells; step C6b: the charge contours; step C6c: corner rounding; step C12: oil films
    drawn, polarity wash), then the entropy panel, the stats overlay (F),
    the landscape, which substance is shown, colour by job (step F0; by fate until then), lineage, strategy (step C6), charge
    (step C6b) or wall pattern (step C10), the job legend (step F0), and the other drawing switches;
  - *rules*: every rule that has a key, as a switch with a one-line explanation and its key, grouped as below
    (the loop, cell shape (step C6c: honeycomb shapes and their stiffness, panel only), field B, steps 6 to 8, biology, heat and light, chemistry, cells eat, engines, charge, membrane chemistry (step C6c, panel only), charge per side (step C6d, panel only: the dipoles' switches and six knobs with - and +), pumps (step C7, panel only: four switches and five knobs with - and +), catalysts (step C7b, panel only: two switches and four knobs), hard light (step C8, panel only: one switch and three knobs), division (step C9, panel only: the mode and five knobs), patterned walls (step C10, panel only: four switches and six knobs, the sixth, free base glue, since step C11), glue turns cells (step C11, panel only: two switches and two knobs), oils and water (step C12, panel only: four
    switches, what the oil tool drops, and four knobs)); settings with several values show the current one
    and change on a tap; the lever and the stiffness have - and +. The switches follow the state, also when a key changes it;
  - *dish* (the dish with three cells): the speed as a row of buttons, new culture (N), new genomes (G), clear
    springs (C), wash the atoms out (Shift+C).
- **Touch:** one finger on the dish is the active tool; two fingers pinch-zoom and pan the view (since the app step, see "App:
  zoom, zoos, tools, new culture, presets"; before it they were left to the browser). On a
  touch-only screen the bottom line shows only the short messages after a tap, not the keys.
- **Speeds:** 1×, 2×, 4×, 8× as before; **16×** and **32×** are a timelapse: more ticks of 1/60 s between two
  drawn frames (the ticks themselves are the same at every speed, so is the simulation); **MAX** runs as many ticks per
  frame as the graphics card does while the picture keeps about 50 frames per second. The fast speeds adapt to the
  measured time between frames (16× and 32× allow down to about 30 frames per second), at most 256 ticks per frame, so
  the speed a slow card reaches is lower: the speed button shows it under the setting (e.g. "32×" over "×11"), and so
  do the entropy panel's first line and the F overlay. Measured on this machine (the browsers use the integrated AMD
  Vega): 2000 cells, Chrome: 32× reaches ×16 at 34 frames/s, MAX ×17 at 53; Firefox: 8× ×8, 32× ×11 at 33, MAX ×11
  at 57; 10 000 cells, Chrome: 8× ×6.8 at 13 frames/s (as before), 32× ×6.5 at 31, MAX ×6.1 at 55. The energy
  ledger's rounding stays within ±0.11 (in up to 7.6 M) and the atoms ledger's at 0 at any speed. A spring drips on
  each tick it lives, so it gives the same amount at any speed.
- **Recording:** the record button (Shift+V) records **the dish only** (not the toolbar, panels or counters) as a
  video; a small red "REC 0:12" shows while it runs; pressing it again stops and downloads the file,
  `moire-cells-YYYY-MM-DD-HHMM.webm`. WebM with VP9 in Chrome and Edge, VP8 in Firefox, MP4 in Safari; at the
  page's size in CSS pixels (at most 1920 wide), about 8 Mbit/s for 1080p (5 s at 1280 × 800: about 3 MB). Record
  at 32× or MAX for a timelapse. Where the browser cannot record a canvas, the button is greyed out. Browser
  recordings usually carry no total length in the file: most players play them fine, some cannot show a seek bar.
- **On a phone** the page starts with fewer cells (unless `?cells=` says otherwise): 2000 × (shorter side / 800 px)²,
  between 800 and 1500, on touch screens and windows shorter than 600 px; a phone of 390 px gets 800 cells of about
  the computer's size. The entropy panel gets shorter lines, panels take at most about half the screen and scroll,
  buttons are 42 px.
- URL options: `?speed=32` or `?speed=max`, `?paused=1` (start paused), `?ui=0` (start with the toolbar folded);
  step H1: `?look=harmonic` (the harmonic look; also `?look=neon`, `?look=flat`), `?blur=0`, `?grain=0`, `?scalebar=0` (the scale
  bar hidden, in every look);
  step C6n: `?neon=0`, `?halo=off|low|medium|high`, `?trails=0`, `?hum=0`, `?machinery=1`, `?cheap=0|1`, and
  `?until=T` (run to simulation time T, then pause at exactly that tick); step C6b: `?charge=0`, `?qstock=0`, `?qfeel=0` (since step C12g the field, its drift, the feeling and the stock charges are OFF by default: `?chargefield=1` turns them back on, `?qgene=x`, `?qgenes=0`),
  `?contours=1`, `?view=charge`; step C6c: `?honeycomb=0` (the ellipse cells), `?membrane=0` (no membrane chemistry),
  `?bites=0`, `?burst=0`, `?elastic=0`, `?selectivity=0`; step C6d: `?dipoles=0` (off by default since step C12g: `?dipoles=1`), `?dd=0`, `?dphi=0`, `?dfield=0`; step C7: `?pumps=0`, `?pumpcontact=0`, `?voltage=0`, `?v2b=0`; step C7b: `?crystal=0`, `?cofactor=0`; step C8: `?hardmut=0`; step C9: `?divide=0` (the old turnover, a fixed count), `?cap=N` (the capacity), `?divat=`,
  `?divcost=`, `?starve=`, `?crowd=`, `?age=` (the division's knobs); step C10: `?walls=0` (every side as sticky as the
  adhesion gene, as before), `?wallfront=0`, `?wallcost=0`, `?mature=0`, `?view=walls`; step C11: `?turn=0` (the glue does not
  turn the cells), `?divfront=0` (divisions along the long axis, as in step C9), `?freeglue=x` (the free base glue; 0 = all glue costs,
  as in step C10); step C12: `?oil=0` (no oil forms
  or separates), `?phase=0` (no phase separation: everything only spreads), `?amphi=0` (no amphiphiles made, no boundary
  pull, no skin), `?fusion=0` (no membrane fusion), `?oilspring=oil|emulsion|soap` (what the oil tool drops),
  `?polarity=1` (the polarity wash shown); step C12b: `?lipids=0` (the C6c linker membrane, as before), `?lipheat=0` (heat does
  not fluidise the bilayer), `?crack=0` (walls never crack), `?lipheads=0` (the soap heads do not charge the cells), `?graze=0`
  (cells do not graze the crust under them: the C12b supply fix off); step C12c: `?excited=0` (freed light atoms carry no energy:
  the chemistry as before), `?exshare=x` (the share of the photon's surplus an excited atom keeps, 0..1, default 0.5, fixed for
  the page), `?exlife=s` (its lifetime in a cold dish, default 30 s), `?exhot=T` (the temperature at which it fades twice as fast,
  default 4), `?exlook=0` (the excited haze not drawn); step C12d: `?electrons=0` (the previous chemistry, the step C4 table with
  C12c as it was; fixed for the page, the rules panel's switch reloads it), `?fluor=0` (no fluorescence), `?photo=0` (excited
  states do not react: no photochemistry in the open), `?glow=0` (the glow not drawn), `?kabs=x` (a matching gap's optical depth,
  default 1), `?yrx=x` (the share of the excitations that react, default 0.5), `?yfl=x` (the share of the rest that fluoresces,
  default 0.4); step C12e: `?saturation=0` (products never slow a reaction), `?osmosis=0` (no swelling; the stretch genes still
  drift: the neutral control), `?stretch=0` (stretch opens no channels), `?tear=0` (overstretch never bursts), `?tolcost=0` (the
  stretch tolerance is free), `?satscale=x`, `?kosm=x`, `?kstretch=x`, `?wtol=x` (knobs), `?photolysis=0` (light frees no atoms in
  the open dish: any free t is made by life); step C12g: `?ionblock=0` (the bilayer passes free ions like any molecule, as
  before), `?channels=0` (every cell's ion channels at the base level: the channel genes drift without effect, the neutral control),
  `?ionvolt=1` (ions through the intact membrane feel the membrane voltage), `?ionpass=x`, `?chanbase=x`, `?kv=x` (knobs); step C13: `?fgenes=0` (every cell today's field numbers; the field genes
  still drift), `?gateglue=0`, `?gatepump=0`, `?gateengine=0`, `?gatediv=0`, `?gateturn=0` (one gate off; `?gates=0` all five),
  `?pushgene=0` (field A pushes every cell as before), `?gatenull=1` (the neutral control: the gate genes and the push gene drift but
  act on nothing), `?gateref=x`, `?gateturnrate=x`, `?view=guides` (colour by the strongest guide).
  App ("App: zoom, zoos, tools, new culture, presets"): `?preset=vent|shallows|oxygen|slick|desert|lab`, `?spread=`, `?colonies=`,
  `?diversity=`, `?zoom=`.
  Experiments (see "Experiments: tools"): `?mut=0` (mutation off), `?life=0` (life cycle off), `?snap=<file>` (load a
  saved state), `?clone=1` (every cell gets the first cell's genes; `?clone=@N`: slot N's), `?genes=adhesion:0.8,motility:0.5`.

## Keyboard shortcuts

- click: what the tool does (a ripple or spring tool drops, the stir tool stirs, the move-light tool moves the spot) ·
  drag: stir (ripples, and cells near the pointer are pushed along)
- **1** / **2** / **3**: tool: ripple / light spring / heavy spring (step C3; the toolbar shows the tool)
- **Space**: pause / play (step C3b)
- **Shift+V**: record the dish as a video / stop and save it (step C3b)
- **C**: clear the springs (the atoms already in the dish stay; Shift+C washes them out)
- **L**: the whole landscape on/off: the cells' field dots and the substances' dots
- **F**: frame time and adapter overlay
- **?**: the hint line shows all keys / the short line
- **A**: ambient ripples on/off (random drops standing in for the cells' divisions and deaths)
- **N**: new culture (a fresh blob of cells at the centre, the same founder genomes)
- **G**: new culture with fresh random founder genomes
- **P**: contact push on/off (without it, cells slide over each other and the centre pull heaps them up)
- (**D** and **I**, differentiation and inherit fate, went with the fates in step F0: "Step F0: fates removed, colour by job")
- **H**: adhesion on/off (like sticks to like: the glue genes, similar keys)
- **B**: body traits on/off (size, motility and crawling from the genome; off: all alike, no crawling)
- **T**: the life cycle on/off: births and deaths (step C9: by division, the count rising and falling, the default; or by the
  old turnover, a fixed count, where a dead cell's slot goes at once to a neighbour's daughter: rules panel, Division)
- **M**: mutation on/off (off: daughters are exact copies of their parent)
- **`** (backquote, the key left of 1, by its place on any layout): the harmonic look on/off (step H1, "Step H1: harmonic
  view" below); E from it goes back to neon
- **E**: the neon look on/off (step C6n; off: the flat look of steps 1 to C6). Until step C3 E switched rule E,
  nutrient and threat, which went with the sources
- **Shift+1**: halo off / low / medium / high · **Shift+2**: light trails · **Shift+3**: hum · **Shift+4**: show the
  machinery (every diagnostic layer at once; default off: the clean view) · **Shift+5**: substances as dust / halftone ·
  **Shift+6**: the lattice inside the cells (step C6n, "The neon look and the clean view" below; Shift + the digit key,
  on any keyboard layout)
- **Shift+7**: the charge field (and the free atoms' drift in it) · **Shift+8**: cells' charge in field B from their
  stock (off: from the field genes, the default since C12g) · **Shift+9**: cells feel the charge field · **Shift+0**: the charge field's contour lines (step
  C6b, "Charge" below)
- **V**: colour by job (step F0: what the cell does, from its genes as expressed; legend bottom right), by lineage (the key's hue), by strategy (step C6: how the cell's engines make a living), or by
  charge (step C6b: rose net +, blue net -, grey neutral), or by wall pattern (step C10: coral polar, mint two-ended, magenta
  sticky sides, grey uniform)
- **[** / **]**: simulation speed 1× / 2× / 4× / 8× / 16× / 32× / MAX (step C3b: the last three are the timelapse)
- Part C keys are **Shift + a letter** (step C1: Shift+H heat jitter, Shift+E entropy panel, Shift+R ripples simmer;
  see "Heat and the entropy counter" below; step C2: Shift+L light spot / full field / off, Shift+D day and night;
  step C3: Shift+S substances shown (summary / each alone / off), Shift+C wash the atoms out; step C4, "Chemistry in
  the open" below: Shift+M chemistry, Shift+F make fuel by light, Shift+B break fuel, Shift+P swaps, Shift+K sediment,
  Shift+T trace lowers the spark; step C5, "Cells eat" below: Shift+A cells eat, Shift+U everyone burns, Shift+I reactions
  inside, Shift+W battery pays crawl, Shift+X heat damage, Shift+G rich cells divide, Shift+N smell; step C6, "Engines in the genome" below: Shift+O engines, Shift+Y
  pigments, Shift+Q upkeep, Shift+Z gene: heat tolerance, Shift+J gene: permeability)
- right-drag: move the spotlight · Alt+wheel: tilt it · Shift+wheel: turn where the light comes from (step C2, "Light" below) · wheel: zoom toward the pointer (app)

The loop (step 4):
- **S**: field sensing on/off (the force from the field felt on the membrane)
- **O**: cells emit on/off (off: no field at all)
- **W**: active deformation on/off (off: only contact squeezes the cells)
- **X**: where a cell's beat is anchored: pinned to the cell (default) / still in the world / sliding moiré
  (the reference)
- **R**: tuning toward other cells by the genome's receptor instead of likeness to the own lattice (default off)
- **K**: the cells' field drawn in the halftone on/off (drawing only)
- **-** / **=**: the lever, smaller / larger (how different the cells' lattices are from the medium's)

Field B (step 5):
- **Q**: cells feel field B on/off (it is still emitted and drawn)
- **U**: B's sign rule: like repels like / like attracts like (default; `?bio=0` starts with like repels)
- **Y**: what "like" means for B: the same sign of charge (default) / a similar key (lineage)
- **J**: field B drawn on/off (blue rings; drawing only)

Where the fields meet (step 6):
- **4**: leak by deformation on/off (default off): strongly stretched cells leak part of their A into B (blue centre dot)
- **5**: conversion on/off (default on): a cell that feels enough A converts and emits more B (blue outline; a
  converted undecided cell is filled blue)
- **6**: what conversion does: boost B (default) / flip the sign of the cell's B charge
- **7**: relay through B on/off (default on; needs 5): converted cells excite their neighbours, tire and rest, so
  conversion travels as waves

Exclusion (step 7):
- **8**: exclusion on/off (default off; on with `?bio=0`): cells of the same founder line (step F0; the same fate until then) in the same state (the bar across each cell) keep a
  gap; other states may touch
- **9**: state flip on/off (default on; acts only while 8 is on): a cell crowded by its own state turns to the state
  least represented around it
- **0**: number of states: 2 / 3 (default) / 4
- **`\`** (backslash): squeeze on/off: the pull to the dish centre normal (0.25) or hard (1.2). With 2 states, exclusion on and
  field B not felt (Q): the woven checkerboard (`?bio=0&states=2&squeeze=1`, then Q)

Partner fields (step 8; all off by default, and the page looks as before until one is on):
- **Z**: rule a, the partner A′ felt as a phase current (cells pushed the way the pair's phase travels)
- **,** (comma): rule b, change makes the partner: each cell's emission turns between A and A′ (yellow fill and hand)
- **'** (apostrophe): rule b's mode: clock (default) / felt change
- **.** (full stop): rule c, sideways push: the partner's force turned 90 degrees
- **;**: the partner A′ drawn (yellow dots) on/off, while a step 8 rule is on

Until step C3 a fresh load started with the reference's sources, two nutrient (green) and one threat (red); they are
gone (CLAUDE.md, "NO NUTRIENT, NO THREAT"): springs of atoms took their place (step C3 below), and food and harm are
to emerge from the chemistry.

Cells (step 3): a fixed number of cells, 2000 by default, starting as a packed blob of cells. They push
each other apart where they overlap, drift slowly, jitter a little and stay off the dish edge. Since step 4
they also emit into the field and feel it (below). Their radius is the reference's R (5 to 9 px), smaller when that many cells
would not fit (about 2.9 px at 10 000 and 1.3 px at 50 000 on a 1280 × 800 window). Since step C9 the number changes: cells
divide and die, in buffers with room for 3 times the starting number (`?cap=N`); `?divide=0` keeps the old fixed count.

## Genome and specialisation (step 3b)

**Step F0 (2026-11-17): the fates described below are gone** (user: "I dont want the fates anymore"): no stem, epithelium,
muscle, neuron or cartilage, no counters, no commitment, no same-fate glue or fate body traits, no keys D and I. The genes
`threshold`, `output`, `response` and `relay` are no longer used; their words hold the cells' job scores. Cells are coloured by
their JOB instead: "Step F0: fates removed, colour by job" below. The section is kept as the history of step 3b.

Every cell carries a small random genome. Cells meet by touching; a cell recognises some neighbours and not
others (SPECIFIC), adds up what it recognises over time (SUFFICIENT: only lasting contact counts), and
committed to a fate when one of four counters passed its threshold (until step F0). Cells die now and then and a neighbour
divides into the gap, copying its genome with small mistakes, so lineages compete, spread and drift.
What it looks like after a minute or two at 8×: tissues of one fate gather into patches (cyan epithelium,
amber cartilage, violet neuron, pink muscle when a lineage evolves it), stem cells end up in a loose rim
and in seams between the patches, and in the lineage view (V) related cells form colour patches whose hue
slowly drifts. (Until step C3, rule E made the tissue drain away from a threat source and grow towards nutrient.)

The genes (`src/genome.js`, struct `Bio` in `cell_common.wgsl`, 28 floats per cell):
- **key**: the cell's own lattice, an angle (0 to 60°, the hex repeats every 60°) and a period factor
  (0.86 to 1.16). It is also the lattice drawn inside the cell, and its hue in the lineage view. Two keys are
  alike when their lattice wavevectors are close (as the reference's receptor tuning).
- **receptor**: the key it listens to (angle, period) and a width (pickiness, 0.06 to 0.25; 0.03 to 0.4
  after mutation). A touching neighbour counts by a Gaussian in the difference between its key and this
  receptor.
- **threshold** (0.6 to 1.6), **output once committed** (0.4 to 1.4).
- **response** (one per fate channel, −1 to 1): how recognised contact feeds that channel.
- **relay** (one per fate channel, −1 to 1): how a committed neighbour's signal on that channel feeds it
  (positive recruits, negative inhibits).
- **body**: adhesion (0 to 1), size factor (0.85 to 1.15), motility factor (0.5 to 2).
- **founder** id (for the lineage count), plus state that is not inherited: the four counters, the crawling
  heading (two spare state numbers held the nutrient and threat felt, until step C3).

The rules, each with its key:
- **D, differentiation**: per channel, counter += (response × recognised contact + relay × committed
  neighbours' output − counter) × dt / tau (tau 2 s). A stem cell commits to its strongest channel above
  threshold; a committed cell goes back to stem only below release × threshold (0.3), so fates do not flicker.
  Committed cells are drawn with a flat fill in their colour, stem cells stay dark inside.
- **H, adhesion**: touching cells pull together by both cells' adhesion genes × how alike their keys are
  (Gaussian, width 0.12) plus 0.5 if they share a committed fate, minus 0.25 for every pair (so unlike
  neighbours push off a little, which lets the tissue sort itself out). The pull fades below 0.85 × contact
  distance, so sticky cells touch without piling up.
- **B, body traits**: size and motility from the genes times a fate-typical factor (epithelium 0.95 / 0.6,
  muscle 1.1 / 0.8, neuron 0.85 / 1.4, cartilage 1.15 / 0.4). Each cell also crawls slowly on a wandering
  heading (0.6 R per s × motility); without crawling a packed blob is jammed and hardly sorts.
- **T, turnover**: each cell dies at 0.02 per s, up to 3× faster when it recognises none of its neighbours.
  A touching neighbour, picked at random (since step C5, rule Shift+G: weighted by its battery), divides into its
  place; the daughter starts small and grows.
  The genome is double-buffered on the GPU, so the daughter copies its parent's genome from last tick.
- **M, mutation**: every gene of a daughter is nudged a little (key angle by about 2°), and with chance 3 %
  one gene is drawn afresh.
- *(gone in step C3)* **E, nutrient and threat**: each cell felt the sources' beat at its centre (the same maths as the
  halftone dots, positive part). Threat raised the death rate (× 1 + 6 × threat), and a cell killed by
  threat was refilled far away instead of from next door. 30 % of all births went to a well-fed cell anywhere in
  the dish. Growth by energy (step C5, "Cells eat") took its place.
- **I, inherit**: daughters take their parent's fate and counters instead of starting as stem cells.
  Off by default (in the one run compared, seed 3, it gave larger, bolder epithelium areas).

Births and deaths drop small ripples into the background (`moire.genome.params.ripple`, 0 = none).
The F overlay shows cells per fate, founder lines still alive, "key clusters" (key-space bins, 24 angles ×
6 periods, holding at least 0.25 % of the cells: a rough count of distinct lineages), births and deaths per
second (simulation time), and which rules are on. The counts are read back from the GPU a few times a
second without waiting for it.

Live-tunable in the console: `moire.genome.params` (founders, tau, release, reach, adhesion, adhSigma,
fateAdh, adhBase, crawl, turnRate, turnover, unhappy, mutSize, mutJump, ripple)
and `moire.genome.rules` (the switches above). `founders` is the number of founder genomes at a fresh start
(12; 0 = every cell its own random genome, which gives more fates at first and lineages dying out fast).

URL options: `?overlay=1` (overlay from the start; `?overlay=ghost` keeps it up to date but invisible, so
`tools/shot.py` can print it without it covering the shot), `?bio=0` (start with D H B T M off: the loop alone; field B like repels like, exclusion on), `?ripple=1` (a ripple every 0.7 s),
`?debug=1` (console warnings into the overlay), `?nogpu=1` (show the no-WebGPU message),
`?cells=N` (number of cells, default 2000), `?check=1` (every 2 s, count the cells' contacts through the
neighbour grid and by brute force, and check the sort; result in the console and the overlay),
`?excl=0|1`, `?flip=0|1`, `?states=2..4`, `?squeeze=0|1` (step 7, keys 8 9 0 and `\`), `?partner=0|1`, `?change=0|1`, `?clock=0|1`,
`?side=0|1` (step 8, keys Z , ' .), `?seed=N` (repeatable start: positions, genomes; the run itself drifts apart after a while, because the
GPU's neighbour order varies), `?speed=1|2|4|8`, `?founders=N`, `?view=1` (lineage colours),
`?heat=0`, `?entropy=0` (since the toy front the panel starts closed: `?entropy=1` opens it), `?simmer=0` (step C1, Shift+H E R), `?light=spot|full|off`, `?spot=x,y,r`, `?tilt=`, `?az=`, `?day=0`,
`?hour=`, `?clouds=0` (step C2, see "Light"), `?show=summary|off|<substance>` (step C3, e.g. `?show=G`), `?chem=0` (step C4),
`?eat=0`, `?springs=0` (step C5, see "Cells eat"), `?engines=0`, `?burners=1`, `?view=strategy` (step C6, see "Engines in the
genome").
In the browser console, `moire.background.params`, `moire.landscape.params`, `moire.medium.params`, `moire.heat.params`, `moire.light.params`, `moire.matter.params`, `moire.eat.params`,
`moire.cells.params` (physics), `moire.cells.look` (drawing) and `moire.genome.params` / `.rules` hold
live-tunable numbers.

## The loop (step 4)

Every cell is an emitter: its lattice (its key, its fate's period until step F0, and its stretch) beats against the
medium's lattice, and that beat, times a power-law envelope (range r0 = 2.2 R), is its field. Every cell feels
the field of its neighbours (within 3.6 R, found through the grid; until step C3 also the sources') on its membrane, moves
along it, and is stretched by it, which changes its lattice, which changes what it emits and feels: the loop.
Ported from the reference, with the changes marked:
- **Membrane sensing**: 6 straight segments of the stretched outline; the field is averaged exactly along each
  (cos at the midpoint × sinc of half the phase change). Force = Σ segment × outward normal (area × gradient),
  × 1.3 R / r, saturating (tanh) at 3 R/s. Weights (until step F0, which put every pair at the stem cells' 0.15): the reference's sign table (fate × emitter kind: like fates
  attract, unlike repel a little; its nutrient and threat rows went in step C3) × tuning (a Gaussian in the difference
  between the two strained lattices) × a smooth taper near 3.6 R (new; the reference cut off hard).
  New: the cells' part has a gain of 10 (`sense`; the reference's 1 is too weak to matter against the contact
  push at 2000 cells; the sources kept 1 until step C3); the tuning width is 0.5 (`tuneW`; reference 0.177,
  which lets only near-identical keys feel each other).
- **Deformation**: an area-preserving stretch (capped at 0.5) relaxing toward a target: contact squeezes along
  the contact axis; actively (W) a stretch along the cell's motion and toward the field's pull on its outline;
  muscle along its crawling heading. The stretched lattice is the one the cell emits and senses with, and the
  one drawn: cells are drawn as ellipses with their dots on it. (Since step C6c the outline is an elastic honeycomb cell
  by default and the stretch is worked out from it; the ellipse cells are the switch's off state. See "Step C6c: elastic
  honeycomb cells" below.)
- **Beat anchor (X), new**: in the reference a cell's lattice is anchored at the cell, so its moiré slides many
  times faster than the cell moves (the same lever as in the LESSON of the brief). With thousands of moving
  cells that turns the field into noise: at gain 1 nothing changes, at high gain the blob only jitters.
  Pinned (default) keeps the beat's pattern still relative to the cell, bright at its centre with hex rings at
  the beat period; still in the world anchors the cell's lattice at the dish centre like the medium's.
- **The lever** (`- =`, default 0.4): scales how far each cell's lattice angle and period are from the
  medium's. Smaller = longer beats = bigger rosettes; 1 = the genome's keys as they are.
- **Receptor tuning (R), option**: a cell feels other cells through its genome's receptor (angle, period,
  width) instead of likeness to its own lattice, so A may feel B without B feeling A. No clear gain in the look
  so far; off by default.
- **Drawing the cells' field (K)**: summing thousands of emitters per pixel does not scale, so each cell adds
  its field over one quad into a half-resolution float texture (additive), and the halftone dots read it: pale
  warm dots (`moire.landscape.params.cellColour`, `cellLevel` 0.32, `cellGain` 0.5), positive part only. Under a
  packed tissue they are hidden; they show as halos around loose cells and clusters.

What it looks like (seed 3, 2000 cells): with the biology off (`?bio=0`) the middle stays packed and the rim
breaks into small rosettes (one cell with 3 to 7 around it, each with a halo of pale dots) that drift off as
groups. With the biology on, stem cells gather into flower-like rosettes with radially stretched "petals",
epithelium forms ribbons and sheets of stretched cells, and the culture spreads wider. W off keeps the
rosettes but rounds the cells; X to the sliding moiré loosens everything into a mixed, noisier culture.

Live-tunable in `moire.cells.params`: `sense`, `senseMax`, `tuneW`, `lever`, `anchor` (0 sliding,
1 pinned, 2 world), `receptor`, `emit`, `r0`, `cut`, `active`, `shapeRate`. The F overlay's "loop" line shows the
switches and, once per simulation second, the cells' mean speed, net displacement per second (low against the
speed = jittering on the spot), mean stretch and spread (RMS distance from their centre, in R).

Cost (F overlay probe, per simulation tick, GPU time): GTX 1650 in headless Chrome, grid 0.1 ms + physics
0.3 ms at 2000 cells, 0.14 + 0.6 ms at 10 000; the AMD Vega in Firefox, physics 2.5 ms at 2000 cells (so 8×
speed there costs about 20 ms a frame).

Fixed in step 5: the beat paired each lattice direction of an emitter with the wrong direction of the medium's
lattice whenever the emitter was turned more than 30 degrees from the medium (`make_beat` in
`field_common.wgsl`, and `prep()` in the CPU reference: m - s instead of m + s). Those beats were fast (about
0.6 medium periods), so about half of the cells, those with key angles above 30 degrees, were in effect silent.
With the fix every cell emits its slow beat: loop only, the middle pulls together into a tighter drop (spread
25 R instead of 31 R at 90 s, seed 3); with the biology, the rosettes are rounder and more frequent.

On the lattice scale: the field's lattice keeps the medium's period (0.62 × the screen-based R, 9 px here)
rather than following the cells' radius (6.5 px at 2000 cells, 2.9 px at 10 000). Tried at 2000 cells: tying
it to the cell radius makes the source rosettes smaller and sparser and the cells cluster less; and at 10 000
cells it would bring the beats down toward the halftone pitch.

## Field B (step 5)

A second field, a separate sum that is never added to field A, in its own lattice band: every lattice of field B
(the medium's and each cell's) is `band` = 1.5 times longer than field A's, so A and B make no slow beat with each
other. A cell's B lattice is its key and stretch as for A, with its own lever, 0.1: B's beat is then far longer
than its reach, so each cell's B is a smooth bump (at lever 0.4 its rings make the summed force jitter, a gas).
B reaches further than A: power-law envelope from r0 = 5 R (A: 2.2 R), cut at 10 R (A: 3.6 R), always pinned.

Charges: each fate had a charge per field, how strongly it emits into that field and listens to it
(`moire.cells.fields.chargeA`, all 1, and `chargeB`: stem 1, epithelium 1, muscle -1, neuron 0.5, cartilage -1). Since step F0
one charge for all (`chargeA` 1, `chargeB` 1); field B's sign comes from each cell's own genes since step C12g.
Sign rule (U): like repels like. By charge (Y, default) the two charges multiply: same sign repels, opposite
attracts. By lineage, two cells repel by how alike their keys are (Gaussian, width 0.15) times the size of their
charges; unlike keys ignore each other.

Sensing: B is smooth over a cell, so the membrane integral is taken as area x gradient at the centre, summed over
the neighbours within 10 R (the neighbour block grows from 3 x 3 to 7 x 7 grid cells while B is felt), scaled as
field A's force, gain 0.6, saturating at 2 R/s.

Drawing: B goes into the field texture's G channel and has its own halftone screen (8 px, turned 45 degrees,
A's is 15), in a faded print blue: open rings where B is positive, filled dots where it is negative. B sums many
cells (about 20 in a crowd), so gain 0.03 with a high threshold (0.35): the rings mark the crowded parts and leave
black where the culture is loose. Knobs in `moire.landscape.params`: `fieldB`, `bGain`, `bThresh`, `bColour`,
`bLevel`, `bAngle`, `bPitch`, `bMaxDot`, `bRing` (0 = filled dots).

What it looks like (seed 3, 2000 cells, compare with Q):
- Loop only (`?bio=0`): without B the culture is one packed drop with a few rosettes breaking off at the rim.
  With B (like repels like) the drop opens into rounded islands of 7 to 20 cells at the rim, evenly spaced with
  about a cell's width of black between them, each with its pale halo, and a labyrinth of short worms in the
  middle where the blue rings show the crowding (spread 44 R instead of 22 R at 180 s). The islands form within
  about 30 s and then keep their size. U (like attracts) pulls everything into one tighter drop (19 R).
  By lineage (Y), the culture stays more compact (36 R), islands only at the rim, each a mix of lineages.
- With the biology: like repels like spreads the culture over most of the dish as islands of stem rosettes, and
  the fates mostly fail to form (at 180 s: 1814 stem cells of 2000, against 1366 without B), because the cells
  no longer keep their contacts. Like attracts like (U) does the opposite and is the richer picture with the
  biology: a compact culture (29 R) with bold tissue domains, large cyan and violet sheets, amber worm-like
  chains and round pink muscle clumps (at 400 s: 828 stem, 638 epithelium, 81 muscle, 349 neuron).
  So the default follows the biology: like attracts on the normal page, like repels with `?bio=0` (U flips).

Live-tunable in `moire.cells.fields`: `chargeA`, `chargeB` (5 numbers each), `band`, `lever`, `r0`, `cut`,
`emit`, `on`, `gain`, `sat`, `sign` (1 / -1), `like` (0 / 1), `likeW`, `strain` (how much the stretch strains
B's lattice, 1 = as A; for step 6).

Cost (physics per tick, B felt vs not): GTX 1650 in headless Chrome, 0.38 vs 0.24 ms at 2000 cells, 0.81 vs
0.46 ms at 10 000; the field scatter's quads grow to B's 10 R. The AMD Vega in Firefox: about 3.2 ms per tick at
2000 cells either way (the probe there is too rough to see B's share).

## Where the fields meet (step 6)

Fields A and B never mix by themselves; step 6 adds three rules, carried by the cells, through which A turns into
B. Each has a key; the F overlay has two "step 6" lines (counts, stretch, the A felt and the thresholds).

**Leak by deformation (key 4, off by default).** A stretched cell's A lattice is squeezed the other way, so along
its stretch its wavevector shrinks toward B's band (B's lattices are 1.5 times longer: a stretch of about 0.4 along a
lattice direction gets there). Of the cell's three strained A wavevectors and B's three medium wavevectors, the
closest pair makes a slow beat, and the leak level is a Gaussian in that pair's beat wavevector (width `leakW` 0.1
of the medium's wavenumber; an unstretched cell is about 0.33 away, so it leaks nothing). That share of the cell's A
emission goes into B instead, as that one beat: a plane wave pinned to the cell (stripes across the stretch axis),
with B's envelope. The cell also listens to B through its A charge in the same share. A leaking cell gets a flat
blue centre dot, its area growing with the leak.
What it does: loop only (`?bio=0`), nothing: cells there hardly stretch (90 % below 0.05), so no cell leaks. With
the biology about 10 % of the cells leak, mostly stretched neurons (their lattice period is the medium's, and they
move and stretch the most); epithelium is stretched as often but its shorter period needs more stretch than the cap
allows. At `leak` 1 the culture looks the same with and without (seed 3, 120 and 300 s); at 15 the fates sort a
little less. So the blue dots show where the strain bridges the two bands, but the bridge does not change the
picture yet: off by default.

**Conversion A to B (key 5, on).** Every cell adds up the A its neighbours' fields give at its centre (tuned, as
the sensing), through a leaky integrator (`convTau` 1 s). It converts above a threshold and converts back below a
lower one (hysteresis, so it does not flicker). A converted cell emits and listens to B x (1 + `conv`) = 3 (boost,
default) or x -2 (flip, key 6). It gets an outline in B's ink, and a converted stem cell is filled flat with it.
The thresholds follow the culture (`convAuto`): the A felt differs a lot between cultures (loop only, median 1.2 at
2000 cells and 2.4 at 10 000, where the cells are smaller than the field's lattice and sit in each other's bright
cores; with the biology a long tail, median 1.8 and 90th percentile 6.5), so the census keeps a histogram of the A
felt and the thresholds are its 90th percentile (`convUp` 0.9) and its median (`convDown` 0.5), smoothed over 20 s.
Without the relay: loop only, the converted cells are the centres of the rosettes (one blue cell with six around
it), the "nuclei" of the islands; with the biology, converted tissue gathers into islands wrapped in B's blue rings.
Flip (6) pulls the loop-only culture into one tight blob (opposite charges attract), so boost is the default.

**Relay through B (key 7, on).** The converted share of a cell's neighbourhood (within B's reach, 10 R, weighted by
B's envelope; its own integrator) adds to the trigger, measured in units of the gap between the two thresholds:
with `relay` 4, a cell at the median converts once a quarter of its neighbourhood has. A converted cell tires
after `relayOn` 2 s and then rests `relayRest` 6 s before it can convert again: an excitable medium, as in the
chemical waves of a Belousov-Zhabotinsky dish.
What it looks like: loop only, the culture pulses. Every 8 to 9 s a burst of conversion starts in the dense middle
and a blue ring travels out to the rim, behind it the resting cells; then the next starts in the middle (a target
pattern). At 2000 cells the bursts are patchy (from about 60 to 300 converted cells); at 10 000 cells the ring is
clean and sharp (from about 100 to 3500 converted). With the biology the pulses are there too (160 to 480 converted, every
9 s), but they read as a blue shimmer moving over the tissues rather than a ring, since only converted stem cells
are filled. The fates come out about as without it (seed 3 at 160 s: 953 stem, 507 epithelium, 406 neuron, 129
cartilage). Tried and dropped: summing the converted neighbours instead of taking their share made the whole
culture flash in sync (all 2000 at once, then none); fixed thresholds made 10 000 cells flash in sync and kept the
relay from spreading with the biology.

Live-tunable in `moire.cells.fields`: `leakOn`, `leak`, `leakW`; `convOn`, `conv`, `convMode`, `convAuto`, `convUp`,
`convDown` (quantiles with `convAuto`, else absolute A), `convTau`; `relayOnKey`, `relay`, `relayOn`, `relayRest`.
Drawing in `moire.cells.look`: `leakDot` (0.42 of the radius), `leakMin` (0.2), `convFill` (0.55).
State: `Bio.env.z` the A felt, `Bio.env.w` converted / resting time, `Bio.conv.x` the relay share (Bio is now
32 floats); `Cell.flags` bit 1 converted and bits 8 to 15 the leak level (the drawing and the scatter read them).

Cost (physics per tick): GTX 1650 in headless Chrome, 2000 cells 0.77 ms with the step 6 rules off and 0.80 ms on;
10 000 cells 1.30 and 1.56 ms. The AMD Vega in headed Firefox: 3.9 ms at 2000 cells (3.2 ms before step 6), 31 fps
at 4x speed.

## Exclusion (step 7)

The brief's "Pauli exclusion", as a pattern rule, not physics: two cells of the same TYPE in the same STATE do not
share a place; cells in different states may.
- **Type = founder line** since step F0 (the founder id each cell inherits, `Bio.rec.w`: its lineage). Until then:
  **type = fate** (stem, epithelium, muscle, neuron, cartilage). It is the cell's "kind of particle", and it is what
  the biology already uses for "like" (adhesion, field A's sign table). Loop only (`?bio=0`) every cell is stem, so
  the state alone decides.
- **State = the cell's lattice angle, cut into 2, 3 or 4 bins** (key 0), like spin up / down: the key angle's 60
  degrees (the hex lattice repeats every 60) in equal parts. It lives in the lattice, as the brief asks, and costs
  no memory. Rule 2 below adds an offset (`Cell.flags` bits 16-17, 0 at birth) that changes the state without
  turning the lattice, so a flipped cell keeps its key, its adhesion and its field.
- Drawn as a flat **bar** through the cell's centre in the cell's colour, turned 180 / states degrees per state
  (2 states: upright and lying; 3: three directions 60 degrees apart), with the lattice dots cleared around it, so it
  reads as one clean print mark. Only while exclusion is on (`moire.cells.look.stateMark`, `bar` brightness).

**Rule 1, exclusion (key 8, off by default, on with `?bio=0` since the user chose that).** Same type, same state: the contact push reaches out to `reach` 1.3 x
the contact distance (the two radii) and is `hard` 4 times as stiff. Same type, other state: they push apart only
below `pack` x the contact distance (default 1, plain contact; 0.85 lets them sink into each other, which looked
cluttered, worst with 3 states). Different types: as before. The motion integration stays stable at these numbers
(the damped update tolerates a stiffness far beyond this), so no extra cap was needed, and no jitter showed.
The F overlay's "step 7" line counts, among same-type neighbours, the share in the same state, touching and within
1.6 x contact distance, against what random mixing of the states would give.

**Rule 2, state flip (key 9, on; needs 8).** A cell that has more neighbours of its type in its own state than in some
other state (within the "shell", 1.05 x the exclusion reach) moves, at a random moment (`flipRate` 1 per s, so
neighbours do not all flip at once), to the state least represented around it. Like a crowded shell spilling into
the next one. It also evens out the states: the 12 founders give the states unequal shares (seed 3, 2 states: 494 /
1506 cells; 3 states: 494 / 0 / 1506, as no founder key lies between 20 and 40 degrees), and the flip brings them to
a third each within seconds.

What it looks like (seed 3, 2000 cells, at 90 s loop only and 160 s with the biology; shots compared at the same seed
with the keys on and off):
- **Rule 1 alone, 2 states, loop only** (`?founders=0` for even states): the rosettes break up. A rosette needs a
  centre touching six neighbours, and two states cannot alternate around a triangle, so the packing opens into
  short tangled chains in which upright and lying bars alternate (| - | -), with small 2 x 2 checkerboards. Touching
  same-state pairs: 0 % (57 % without; random 50 %); touching neighbours per cell 2.0 instead of 3.0.
- **Squeezed** (`moire.cells.params.squeeze = 1.2`, field B not felt): 2 states turn the hex packing into a
  **square checkerboard**, rows of | - | - like a woven basket, the clearest picture of the rule. The drop also
  swells: spread 29 R instead of 19 R, exclusion holding the crowd up against the pull ("degeneracy pressure").
- **3 states + flip, loop only** (the defaults when you press 8): the picture is the loop's again (rosettes, worms;
  spread 46 R, 2.9 touching neighbours per cell against 3.1 off), but each rosette is a **pinwheel**: the centre in
  one state, the ring around it alternating the other two, a perfect 3-colouring (touching same-state 0 %, within 1.6
  x contact 17 % against 33 % random). Seen best zoomed in; at 10 000 cells the bars become a fine texture.
- **With the biology**, rule 1 alone pulls the tissues apart: a lineage shares one key, so a clonal patch is all
  one state and may not touch itself (touching same-fate neighbours per cell 1.2 instead of 6.4; at 160 s cartilage
  16 cells instead of 153). The culture becomes a speckled mix of cyan and violet chains. With the flip and 3 states
  the tissues hold again (stem 1127, epithelium 397, neuron 352, cartilage 123 against 952 / 549 / 374 / 121 off),
  each tissue a mosaic of bar directions, but looser than without exclusion (2.8 touching same-fate neighbours per
  cell), so the domains are smaller. With 2 states and the flip they stay loose (frustrated, as above).
- Shells around a source (the sources were removed in step C3): not seen at the scale of a nutrient source; the stem cells do not crowd there enough. The
  shell picture shows at the scale of one rosette (its centre is the attractor; the first ring fills with the other
  states).
- Squeezed hard with 3 states and the flip, the drop "boils" (mean speed 17.5 px/s against 3.4 off): the pull presses
  same-state cells together faster than flips can sort them.

Live-tunable in `moire.cells.excl`: `on`, `hard`, `reach`, `pack`, `states`, `flip`, `flipRate`. Sim uniforms `excl`,
`exclReach`, `pack`, `states`, `flip`, and `xCount` (the frame's last tick counts neighbour pairs into
`Stats.xPairs`, cleared every frame); the census counts cells per state (`Stats.extra[70..73]`).

Cost (physics per tick): GTX 1650 in headless Chrome, 2000 cells about 0.37 ms off and 0.40 to 0.45 ms on; 10 000
cells 1.05 and 1.14 ms. The AMD Vega in headed Firefox: 3.3 ms at 2000 cells with 8 and 9 on, 62 fps at 1x.

## Partner fields (step 8)

The user's idea after electric and magnetic fields: a field with a partner at right angles, where a change in one makes
the other, so signals travel instead of sitting still. Three rules, built and looked at one at a time, each with its key,
all off by default. Since waves and swirls are motion, a new overlay line measures rotation (below).

**The partner A′.** Field A of a cell is its pinned beat, three cosine waves; the partner is the same beat a quarter
period out of step, the sine twin. Together (A + i A′) they carry a phase. Which way each of the three sine waves runs is
a choice: the cell's three beat waves lie 0, 60 and 120 degrees apart, and "one way" gives every cell an arrow (its
partner is a dipole across it; `moire.cells.partner.arrow = true`), while "symmetric" (default) makes them a triad 120
degrees apart, so a lone cell has no arrow and its partner is weak close to it. Every cell carries a phasor z (`Cell.z`)
that turns and scales its beat: at 90 degrees its A has become A′. The partner goes into the field texture's B channel
and is drawn on its own halftone screen (75 degrees, filled dots in a faded yellow; `moire.landscape.params.pColour`,
`pLevel`, `pGain`, `pAngle`, `pPitch`, `pThresh`; key ;), only while a step 8 rule is on.

**Rule a, phase current (key Z).** On the membrane (in one pass with field A, with the same weights) the cell feels A
and A′, their means and gradients, and is pushed along the current j = A grad A′ − A′ grad A divided by A² + A′² + eps²:
the direction in which the pair's phase runs, `gain` x R x (R x the phase gradient) per s, saturating at `sat` R/s.
What it does: nothing visible on its own. With every phasor at (1, 0) the pair has almost no phase to follow (seed 3,
2000 cells loop only: speed 4.4 px/s and spread 43.8 R at 60 s, as without). At gain 20 to 50 it turns the rosettes into
a gas, and with the arrow it drives the whole culture off to one side. On top of rule b it adds little to the motion
(swirl 1.2 against 1.1 deg/s at 10 000 cells), but it sharpens rule c's curls (below). Kept, off.

**Rule b, change makes the partner (key ,; its mode, key ').** Two readings of "a change in A makes A′ and back":
- *Felt change* (mode 0): a cell emits A′ in proportion to how fast the A it feels changes, and A in proportion to how
  fast the A′ it feels changes (`chGain` 2 s; the rates are the slopes of the step 6 integrator; the phasor follows in
  `chTau` 0.3 s, soft cap `chMax` 1.5, `chSign` −1 as in Faraday's law). Measured: the phasors only shimmer with the
  cells' jitter (65 % of the cells off (1, 0) by more than 0.25, each hand its own way), no waves. For a field that sits
  still this rule just damps out; it is the cells' small motions that keep kicking it.
- *Clock* (mode 1, default): the change happens inside the cell. Its A turns into A′ and its A′ into −A, so its phasor
  turns at `omega` (2.5 rad/s), a clock hand; the pair it feels from its neighbours (their phasors, each seen through its
  beat) pulls its hand toward theirs turned back by `lag` (1.0 rad), at up to `pull` (1.5 rad/s). Each clock starts at a
  random hour. A clock in step with its neighbours runs at omega − pull x sin(lag), a turn in about 5 s.
  Drawn as a hand on each cell (`moire.cells.look.hand`; hidden on cells smaller than 5 device px), and stem cells are
  filled with the partner's yellow as far as they emit A′, so the waves read as yellow bands at any size.
  What it looks like: loop only at 10 000 cells (`?cells=10000&bio=0&excl=0&change=1`, clearest with key 5 off), after about
  20 s of patchy disagreement, rings of yellow run INWARD from the culture's rim to its middle, one every 4 to 5 s (the
  rim leads), and the culture breathes with them: field A's bright cores turn dark and back, so the pull between cells
  comes and goes. With a lag of 0.3 or less everything falls into step and blinks as one; at 0.6 with omega 1 the clocks
  nearly stop in step (omega − pull x sin(lag) close to 0) and the culture freezes into a mottle. At 2000 cells the culture
  turns looser and busier (speed 7.5 against 4.4 px/s) and the rings are patchy. With the biology the fates form as usual
  (seed 3 at 160 s: stem 957, epithelium 375, neuron 529, cartilage 133, against 975 / 513 / 391 / 108 without).

**Rule c, sideways push (key .).** The force the partner A′ makes on the membrane (from its gradient, scaled and
saturating as field A's) applied at right angles (mode 0, default; `sideGain` 1). Mode 1 (`sideMode`) instead turns the
cell's velocity by the A′ it feels, as a charge in a magnetic field. Alone it does nothing visible (no phases, a weak
partner). With the clock (rule b) the inward rings break up and their fronts CURL: hooks and small spirals of yellow,
and of the step 6 relay's blue, wrap round each other like marbled paper or breaking waves. Each curl lives about 2 to 3 s
and then dissolves into wavy bands; no spiral core lasted. Measured at 10 000 cells loop only: local swirl rms 2.8 to 3.0
deg/s against 1.0 to 1.1 with rule b alone, about 140 bins of 6 R turning each way (of 950), and the eddies turn over
fast (correlation with the second before 0.11 to 0.17). Mode 1 changes little (swirl 1.1 to 1.3).
**The highlight of step 8**: `?cells=10000&bio=0&excl=0&seed=3&change=1&side=1&partner=1`, curls from about 40 s of simulation
time on (`&speed=2` gets there in 20 s; zoom in on the middle). In comparison runs at the same seed and zoom: b + c makes
the curls, a sharpens them, the relay (key 5) adds the blue ones; a + c without b stays a calm packing. Rotating clusters
(a group turning as one) were not seen.

**Rotation numbers (F overlay, "rotation" line).** About once a second the cells are read back and compared with the
copy before: the culture's spin (the best rigid-rotation fit about its centre, deg/s, + = clockwise on screen); the local
swirl (the velocity averaged in 6 R bins, half its vorticity, RMS over the bins), the same after taking out the spin
("eddies"), how many bins turn faster than 3 deg/s each way, and how well each bin's turning matches the second before
(near 1: the same eddies keep turning; near 0: new ones every second). Baselines (seed 3): spin about 0, swirl 0.9 to 1.5
deg/s, loop only and with the biology. 5 s means in brackets.

Tried and dropped: the arrow partner with the clock scrambles the phases (each direction couples with its own delay), so
symmetric is the default. Spirals by stirring across a step 6 relay ring (no step 8 rule): the cut front curls for a few
seconds, then the dense middle's pacemaker takes over again with target rings.

Live-tunable in `moire.cells.partner`: `on`, `gain`, `sat`, `eps`, `arrow` (rule a); `change`, `chMode`, `chGain`,
`chTau`, `chMax`, `chSign`, `omega`, `pull`, `lag` (rule b); `side`, `sideGain`, `sideMode` (rule c). State: `Cell.z` the
phasor (the Cell is now 56 bytes), `Bio.conv.y` the A′ felt (felt change), `Bio.conv.z` 1 while the clock runs; census
`Stats.extra[74..75]` (phasors off (1, 0), in the step 8 overlay line). Fields uniform 192 bytes.

Cost (physics per tick, GPU probe, GTX 1650 in headless Chrome; the probe drifts by about 0.1 ms between runs): 2000 cells 0.59 to
0.64 ms with step 8 off and 0.64 to 0.66 ms with all three rules on; 10 000 cells 1.10 to 1.21 and 1.05 to 1.09 ms. The
commit before step 8, measured in the same session, gave 0.66 to 0.71 and 1.11 to 1.21 ms, so the larger Cell (56
bytes) and the partner's extra sine on the membrane cost nothing measurable. The AMD Vega in headed Firefox: 3.9 ms at
2000 cells with all three on (3.3 ms in step 7), 80 fps at 1x; `?check=1` passes there and in Chrome.

## Heat and the entropy counter (Part C, step C1)

The first step of Part C (light, chemistry and heat; see `CLAUDE.md`). Every bit of motion the cells lose ends up as
**heat**, the lowest band of the energy ladder. Heat is a field like A or B but *incoherent*: it has no lattice and no
phase, only an amount per place, so it pushes nowhere in particular; it only shakes. The cells' Brownian jitter is now
"feeling the heat": a cell is kicked in a random direction each tick, harder where it is hot, and the kick uses that
heat up. Heat spreads fast, leaks out of the dish "to the sky", and makes the soft ripple background simmer.

**What it looks like.** About as lively as before, a little more where the culture is busy. The heat gathers where
the cells are and move most: under a busy culture the temperature is about 10 times the empty dish's (seed 3, 2000
cells with the biology: about 3.4 per R² under the cells, from 1.7 to 4.9 between the coolest and hottest tenth; 0.3 in
the empty dish). There the background simmers with small soft blips, while the empty dish stays smooth. Stir hard with
the mouse and the stirred path heats up (the stir's work becomes heat through the drag): for a few seconds the cells
there boil, then the heat leaks away. Stragglers out in the cool dish barely shiver. The loop-only view (`?bio=0`) is
calmer, so it runs cooler: its kicks are about as big as the old constant jitter.

**Energy.** One unit is the motion of a cell moving at 10 CSS px/s carrying 0.5 (energy 0.5 x (v / 10 px/s)^2). Each
tick a cell's velocity update is split into three parts, each booked:
- drag (the damping, v x 0.85): the motion it removes becomes heat in the 3 x 3 heat pixels under the cell;
- force (+ 0.15 x the sum of the forces: fields, contact, crawling, centre pull, walls, stirring): the change of motion
  energy it makes is the **work** coming in (it can be negative: a force that brakes a cell gives energy back);
- kick (a random velocity, Gaussian per axis): its mean energy is a share `grab` (0.004 per tick) of the heat under the
  cell, capped at `kickMax` (2 R/s per axis), times the cell's motility; its actual energy change is taken from the heat
  (a kick against the motion gives some back).
A cell that dies hands its motion to the heat too, and so does every cell when N or G starts a new culture. Kicks
consume heat and the heat leaks out, so the loop motion -> drag -> heat -> kicks -> motion cannot run away: at 8x for
600 s of simulation the temperature, the kick size and the rates stayed level.

**The heat grid.** One channel on a coarse grid, about one pixel per half a cell radius (396 x 247 for 2000 cells on a
1280 x 800 window; coarser beyond 300 000 pixels, e.g. 693 x 434 at 10 000 cells). All amounts are whole numbers of
counts (65 536 per unit) in i32, because WebGPU's atomics are i32 / u32 only: the cells add to a delta with atomic adds,
and whole numbers make the spreading exact (what one pixel gives, its neighbour receives, to the count). One storage
buffer holds `[ledger | delta | heat copy 0 | heat copy 1]` (`heat_common.wgsl`); each tick the spreading pass
(`heat.wgsl`, explicit, 4 substeps of k = 0.2 at 2000 cells) takes in the delta, adds the base warmth, leaks a share,
and spreads. The layout is channel-major, so later steps can add the other channels (atoms, fuels, sediment: 14 in
all) as more blocks of the same buffer. The step pass was at WebGPU's limit of 8 storage buffers, so it now finds where
a grid cell's cells end from the next grid cell's start instead of reading `counts`, which frees the slot for the heat.

**Ripples.** Each ripple cell gets a small random bump with a chance that grows with the square of the temperature
under it (`ripple_step.wgsl`), so hot places fill with small rings and cool places go still. The ambient drops (key A)
stay as they were.

**The entropy counter** (top right, every frame; Shift+E hides it):

    ENTROPY  2.06 M  +10.5 k/s
    moving 924 · heat in dish 21.1 k · in 2.09 M · rounding +0.027

- ENTROPY: all the heat that has left the dish so far, and how fast it leaves now (per second of simulation time);
- moving: the cells' motion energy now; heat in dish: the heat on the grid now;
- in: all the energy put in so far: the work of the forces on the cells plus the base warmth;
- rounding: in − (moving + heat in dish + ENTROPY), what does not add up. It is the rounding of each cell's energy
  changes to whole counts and of the 32-bit float arithmetic: the "free entropy" of numerical error. Measured: it
  wanders within a few hundredths of a unit (0.07 at most, at 10 000 cells) while in grows to millions (1e-8 of in
  or less), through new cultures, hard
  stirring, Shift+H and window resizes. Growing fast would mean a bug.
The GPU sums the heat and the motion once per frame, and copies the ledger (4 KB) into one of three read-back buffers,
read without waiting (the panel is 1 to 2 frames behind; if all three are busy, the counters keep adding up until the
next copy). The F overlay has two more lines: the grid and its knobs, and the energy flows per second (work in,
warmth in, drag to heat, kicks from heat, out), the mean temperature and the mean kick size.

Keys (Part C uses Shift + a letter; every plain letter is taken):
- **Shift+H**: jitter from heat on/off (off: the old constant jitter, which moves the position and involves no energy;
  the heat is still made, spread and leaked)
- **Shift+E**: entropy panel shown/hidden
- **Shift+R**: ripples simmer with heat on/off

URL options: `?heat=0` (kicks off at the start), `?entropy=0` (panel hidden; since the toy front it starts hidden, `?entropy=1` shows it), `?simmer=0` (ripples not driven by
heat). `tools/shot.py --key shift+h` presses Shift + a letter, and the tool prints the entropy panel.

Live-tunable in `moire.heat.params`: `kicks`, `spread` (12 R²/s; a warm patch spreads over about sqrt(spread / leak)
= 5 R), `leak` (0.5 per s), `edge` (extra leak at the dish edge, 0), `warmth` (0.05 per R² per s), `grab`, `kickMax`,
`pxR` (pixel size in R, 0.5; applied at the next resize). In `moire.background.params`: `heatDrops` (1e-4; since step C2
grab is 0.00125 and heatDrops 1e-5, see "Light"),
`heatAmp` (0.3), `heatMaxP` (0.004). The ledger itself: `moire.heat.ledger`, `moire.heat.tot`.

Measured energy flows (seed 3, 2000 cells with the biology, after 60 s): work in about 10 k per s, warmth 1.2 k,
drag to heat 16 to 17 k, kicks from heat 6 to 7 k (the kicks recycle about 40 % of the heat the drag makes), out
11 k; mean kick 0.35 R/s per axis against 0.13 R/s for the old jitter (the old one moved the position; as a velocity
kick that is the same spreading). Loop only (`?bio=0`): work 5 k per s, kicks 0.14 R/s. 10 000 cells loop only: 0.23 R/s.

Cost: GTX 1650 in headless Chrome, frame time unchanged (9.7 ms before and after; physics probe 0.74 to 0.86 ms
against 0.85 before at 2000 cells, 1.19 against 0.98 ms at 10 000: the 9 heat reads and 9 atomic adds per cell);
the heat's spreading pass 0.03 ms per substep on the 396 x 247 grid (4 substeps: 0.12 ms per tick, so about 1 ms
per frame at 8x) and 0.09 ms on the 693 x 434 grid of 10 000 cells (3 substeps: 0.26 ms per tick); the ledger's sums
and read-back once per frame are small next to that. In headed Firefox on this machine: 32 to 38 ms per frame, the
same as the commit before measured in the same session (25 to 45 ms; Firefox was slow on this machine that day either
way).

## Light (Part C, step C2)

A light falls on the dish. Where it falls, whatever catches it warms up: the caught light becomes heat in the heat grid
of step C1, so the cells there shiver more, the ripples simmer more, and the entropy panel shows "light in". The rest
passes through the dish and is lost. Two modes (Shift+L cycles spotlight / full field / off; the page starts with the
**spotlight**, because the contrast between the lit middle and the darker rim is the picture):
- **Spotlight**: a disc of light, by default at the dish centre with a radius of a quarter of the dish's shorter side. Tilt
  the beam and the spot becomes an ellipse stretched away from the light: the same power spread over a larger area (so
  dimmer on average, by cos(tilt)), and brighter on the near side (a linear slope across the spot, x (1 + 0.6 sin(tilt))
  on the near rim, x (1 - 0.6 sin(tilt)) on the far rim; its mean over the ellipse is zero, so the total stays the same).
- **Full field**: the whole dish lit evenly, with soft cloud patches drifting slowly over (low-frequency noise, about 380
  px across, drifting 6 px/s; a full cloud takes 45 % of the light).
- Both follow a gentle **day and night**: the power rises and falls over 240 s of simulation time, between 15 % (night)
  and 100 % (noon); the page starts at about half past eight in the morning (70 %), and noon comes after 36 s. Shift+D
  turns the cycle off (then it is always noon).

**Bands.** The light carries four bands on the one energy ladder of Part C (table `BANDS` in `src/light.js`, with
comments): WARM (photon energy 1, 40 % of the power), VISIBLE 1 (2, 22 %), VISIBLE 2 (3, 22 %) and HARD (5, 16 %). What
catches a band is a list of absorbers, each with an optical depth per band (Beer-Lambert: the share caught is
1 - exp(-sum of depth x amount)). In C2 there are two: the bare medium (warm 0.4, so 33 % caught; hard 0.08, 8 %) and the
cells (one full layer: warm 2.3, 90 %; hard 1.2, 70 %). Nothing catches visible light yet (no pigments, no atoms), so both
visible bands pass straight through. Later steps add their absorbers (atoms, sediment, the cells' pigment genes) as more
terms in `absorb()` in `heat.wgsl`.

**How it is computed.** Nothing new per cell except one number: during its step, while the light is on, each cell adds its
area (in heat pixels) at its centre into a fourth block of the heat buffer, the "cover" (the step pass is at WebGPU's limit
of 8 storage buffers, so this lives in the heat buffer it already has; the light's numbers come in as a uniform). On each
tick's first spreading substep every heat pixel works out the light falling on it (`light_factor` in
`light_common.wgsl`: the spot's ellipse with a crisp 1.5 px rim, or the clouds), reads the 3 x 3 mean of the cover, and
per band books what arrives and what its absorbers catch (whole counts, random rounding); only the caught part enters the
pixel, as heat. The cover is cleared after every tick. The drawing reads the same uniform, so what is drawn is exactly
where the heat goes.

**Ledger.** The entropy panel's "in" is now work + base warmth + absorbed light, and it still balances: over 330 s at 8x
(seed 3, through a full day and night) the rounding wandered between -0.005 and +0.04 while in grew to 7 M (5e-9). A
third panel line:

    light in 41.9 k/s → heat 15.9 k/s · passed 26.0 k/s · spot · day 100%

The F overlay adds three lines: the light's settings (mode, power, day level and the hour, spot position, size, tilt and
direction), the flows per s (in, absorbed, passed, and per band in → absorbed, with totals), and the temperature under the
cells in the spot and outside it (with the kick size it gives: sigma per axis, before the cell's motility), and of the
dish's pixels in and out of the spot.

**Retuned heat.** Most heat now comes from light, so a cell's kick takes a smaller share of the heat under it (`grab`
0.004 -> 0.00125 per tick) and the ripples' simmer chance per temperature squared is smaller (`heatDrops` 1e-4 -> 1e-5);
the base warmth stays at 0.05 per R² per s as a floor, so the dark dish is never frozen. Measured (seed 3, 2000 cells with
the biology, light at noon, after 60 s):

| | temperature under the cells (per R²) | kick (R/s per axis) |
|---|---|---|
| C1 (before; no light, the old grab) | 4.4 | 0.31 |
| spotlight: cells in the spot | 14.8 | 0.32 |
| spotlight: cells outside it | 5.0 | 0.18 |
| full field (all cells lit) | 12.7 | 0.29 |
| light off | 4.3 | 0.17 |

So the lit culture shivers about as C1's whole culture did, and the unlit rim visibly less (about 55 %). At 10 000 cells
loop only (`?cells=10000&bio=0`) the kicks are 0.36 R/s in the spot and 0.12 outside (C1: 0.23 everywhere), and the
difference shows plainly: inside the spot the labyrinth of worms melts into an even, shimmering crowd; outside it stays. Energy per s with
the spot at noon: light in 42 k, absorbed 16 k, passed through 26 k; work by the forces 10 k; warmth 1.2 k. Full field: in
268 k, absorbed 53 k. The empty dish in the spot warms to about 2 per R² (the bare medium catches 14 % of the light) and
simmers with small dimples; in full field the whole empty dish simmers that way.

**What it looks like.** A thin, hard-edged ellipse outline in a faded warm white lies over the culture, with a small
triangle on its rim on the side the light comes from, pointing inward. Inside, a very faint flat tint, posterised into
bands across the spot when it is tilted (brighter toward the light). The cells inside shiver about as in C1; those outside
the rim are calmer; the background inside the spot simmers. Over the day the lit middle calms down toward night (at 15 %
the cells in the spot are only about twice as warm as the rest) and livens up again in the morning. Full field: no outline,
only a very faint tint over the whole dish, in three flat levels where the clouds pass.

Keys and mouse:
- **Shift+L**: light: spotlight / full field / off
- **Shift+D**: day and night cycle on/off
- **right-drag**: move the spot (its centre follows the pointer; the context menu is off on the canvas)
- **Alt+wheel**: tilt the beam (5 degrees a notch, 0 to 70; the plain wheel tilted it until the app step, it now zooms)
- **Shift+wheel**: turn the direction the light comes from (15 degrees a notch; browsers report Shift+wheel as a sideways
  scroll, so either wheel axis counts)

Left tap and left drag keep their meaning (drop, stir). In full field the mouse does not move the light (the hint says so).

URL options: `?light=spot|full|off`, `?spot=x,y,r` (shares of the dish's width, height and shorter side, e.g.
`?spot=0.3,0.6,0.15`; CSS px if any number is above 2), `?tilt=deg` (0 to 70), `?az=deg` (where the light comes from: 0 from
the right, 90 from below, 180 from the left, 270 from above; default 225, the upper left), `?day=0` (no cycle: noon),
`?hour=h` (the hour at the start, 12 = noon), `?clouds=0`. `tools/shot.py --rdrag x1,y1,x2,y2` right-drags and
`--wheel x,y,dy[,shift]` turns the wheel (dy 100 = one notch down), e.g.
`python tools/shot.py --wheel 640,400,1000,alt --wheel 640,400,-300,shift` tilts by 50 degrees and turns by -45.

Live-tunable in `moire.light.params`: `mode`, `power` (33 per 100 CSS px² per s at noon: per dish area, not per cell, so
the kicks it gives scale with the cells' radius; about 14 per R² at 2000 cells), `x`, `y`, `radius`, `tilt`, `maxTilt`,
`az`, `near` (0.6), `edge` (1.5 px), `day`, `dayPeriod` (240 s), `dayMin` (0.15), `dayStart`, `clouds`, `cloudSize`,
`cloudDrift`, `cloudDepth`; drawing: `colour`, `lineAlpha` (0.55), `lineWidth` (1.25 px), `marker` (7 px), `tintAlpha`
(0.045), `fullTint` (0.025), `tintSteps` (3). The band table: `BANDS` in `src/light.js` (read every frame).

Cost: GTX 1650 in headless Chrome, no change at 2000 cells (8.3 ms per frame before and after, held by the display rate;
physics probe 0.55 to 0.86 ms against 0.60 to 0.75 before, within its drift); 10 000 cells at 8x, 69 to 74 ms per frame
against 66 to 69 ms before. Headed Firefox on this machine (it picked the AMD Radeon): 22.7 to 27.8 ms per frame with the
light on and 19.8 with it off, against 19.5 to 23.3 ms for C1 in the same session; the runs scatter by several ms, so the
light costs perhaps 2 to 3 ms there (the absorption in the first spreading substep, the cells' cover, two small draws).
The spot is drawn on a quad around the ellipse only.

## Matter: springs and the atom grid (Part C, step C3)

The hand-made nutrient (green) and threat (red) sources are gone, and with them rule E and key E (CLAUDE.md, "NO
NUTRIENT, NO THREAT": food and harm are to emerge from the chemistry). In their place: **springs** that drip atoms into
the dish. Tap mode 2 drops a **light spring** (the row 1 atoms g, t, l in equal shares), tap mode 3 a **heavy spring**
(G, T, L, plus 4 % trace). A spring drips 6 atoms per second for 60 s of simulation time, then dries up and is
removed; C clears all springs at once. The atoms spread out, light ones quickly and heavy ones slowly, and slowly leave
at the dish's edge. There is no chemistry yet (no reactions, so no fuel or sediment is made) and the cells ignore the
atoms entirely: that is C4 and C5.

**What it looks like.** A small crisp ring where you click, in the colour of its atoms (pale for a light spring,
deeper red and thicker for a heavy one), with a centre dot that shrinks as the spring runs dry. Around it a disc of flat
dots grows, largest at the spring and smaller outward. After 10 s the light spring's dots reach about 45 px out, the
heavy spring's barely past its ring; after a minute the light cloud is some 250 px across with small dots at its rim,
the heavy one about 120 px with big dots packed near the middle; after three minutes the light cloud is a wide, faint
field of pinpricks (some 400 px) while the heavy one is still a compact disc of about 220 px. The dots sit on the
medium's own lattice, so a cloud is a crisp hex pattern, and it turns very slowly with the medium's breathing (about 1
degree).

**The periodic table** (`src/matter.js`, one table with comments). Each atom is two numbers, ROW (size) and GROUP
(role: giver, taker, linker; trace is the inert row 3 atom), and every property of every substance is derived from
them, never set per atom. For C3 only spreading matters (R² per s): row 1 spreads at 1.2, each row further down 0.12
times as fast (row 2: 0.14, trace: 0.017, "almost not at all"); a bonded pair spreads at its heavier atom's speed times
0.7 (gt 0.84, gT Gt GT 0.10); sediment does not spread. A patch spreads over about sqrt(4 × rate × t): in a minute the
light atoms 17 R, the heavy ones 6 R, trace 2 R. The inks come from the same table (by function, lighter for row 1).

**The grid.** 13 channels: the 6 atoms g t l G T L, the 4 fuels gt gT Gt GT (giver + taker), the 2 sediments ll LL
(linker chains) and trace; heat (step C1) is the 14th. They share the heat grid's pixels (half a cell radius each), so
C4 can react them with the heat, and they live in the heat's own buffer, behind its blocks, in two ping-pong copies:
the cells' step pass is at WebGPU's limit of 8 storage buffers and already binds that buffer, so the cells can reach the
atoms in C5 without one more. Fuels and sediment have their channels, spreading and drawing already; they stay empty
until C4 makes them. Amounts are whole numbers of counts (4096 per atom), like the heat, so matter is exactly conserved:
- each tick the springs drip on a disc of about 1 R (shared evenly over its pixels, random rounding);
- spreading is explicit and conservative: across each edge between two pixels flows k × the difference, rounded at
  random (so thin tails keep spreading instead of sticking at the last count), capped at a quarter of the giver's
  amount (so no pixel goes below zero); both pixels work the edge out from the same numbers, so what one gives the
  other receives, to the count;
- the sink: the pixels on the dish's rim lose 1 per s of what reaches them. An edge sink rather than a slow decay,
  because atoms are never destroyed: they leave, and the ledger says where. Light atoms reach the edge within minutes
  and drain; heavy ones mostly stay (the springs dry up, so the dish cannot fill up forever; Shift+C washes it);
- channels with nothing in them (and no spring dripping them) for 2 s are skipped, so an empty dish costs nothing.

**The atoms ledger** (a line in the entropy panel; details in the F overlay, per element too): added by the springs =
in the dish + lost at the edge + washed out (Shift+C) or dropped with the old grid on a window resize. Every amount is a
whole count, so the rounding is exactly 0, and it stayed 0 in every test: 300 s at 8×, a window resize, a wash, 10 000
cells.

**ORDER** (the entropy panel's fourth line): how patterned the dish's matter is. In one sentence: it is 1 minus the
Shannon entropy of where the atoms are (each pixel's share of each substance), divided by the entropy the same atoms
would have if they were smeared evenly over the whole dish, so 1 means all in one spot and 0 means evenly smeared.
Computed on the GPU in the same once-per-frame pass that counts the atoms (the sum of m ln m per workgroup), read back
with the heat's ledger, never waiting. With a light and a heavy spring (seed 3, 8×):

| simulation time | 10 s | 30 s | 60 s | 120 s | 180 s | 300 s |
|---|---|---|---|---|---|---|
| ORDER | 0.47 | 0.37 | 0.32 | 0.23 | 0.20 | 0.18 |
| atoms in the dish / out at the edge | 77 / 0 | 317 / 0 | 677 / 0 | 714 / 6 | 686 / 34 | 625 / 95 |

(The springs dry up at 60 s; everything that left by 300 s was light atoms.) The panel then reads, for example:

    ENTROPY  3.86 M  +13.6 k/s
    moving 766 · heat in dish 28.3 k · in 4.03 M · rounding −0.056
    light in 9595/s → heat 4217/s · passed 5378/s · spot · day 24%
    ORDER  0.204 · atoms in dish 686 · added 720 (+0/s) · out 33.7 · rounding 0

**Drawing** (the user's look then: crisp halftone dots, flat colour, no glow; since step C6n this halftone is the
machinery view, Shift+4 or Shift+5, and the default draws the substances as dust, see "The neon look and the clean
view"). The dot screen is the medium's own lattice,
every 2 lattice spacings (about 13 px). A triangular lattice has three interleaved sets of points (the points and the
centres of its two kinds of triangle), and each carries one layer, so layers never sit on each other:
- **free atoms** on the lattice points: one dot for all of them, its area c / (c + 0.6 per R²); its ink by chemical
  function, mixed by what is there: the reactive atoms (givers g G and takers t T, hungry for a partner) in the old
  threat red, faded; linkers (l L) a dim, quiet grey-blue; lighter for row 1, deeper for row 2;
- **fuels** on one set of triangle centres, in the old nutrient green (C4 on);
- **trace** on the other set, as small pale silver diamonds;
- **sediment** not as dots but a flat, dim brown-grey layer under the dots (C4 on); since step C5 a flat patch with
  hard edges and a lighter core, see "Cells eat".

Shift+S cycles: summary / each substance alone (g, t, l, G, T, L, gt, gT, Gt, GT, ll, LL, trace) / off; a short flash
names what is shown (and says when a substance is not in the dish yet), and so does the F overlay. A paint pass sums the
grid into two small textures once per frame; the drawing reads them once per dot.

Keys: **2** / **3** tap mode light / heavy spring (then click), **C** clear the springs, **Shift+S** what is shown,
**Shift+C** wash every atom out (booked as gone), **L** hides it with the rest of the landscape. URL: `?show=G` (or
`summary`, `off`, any substance). `tools/shot.py` presses keys before it clicks, so for both kinds of spring use
`--eval "moire.matter.addSpring(220,220,'light'); moire.matter.addSpring(1060,580,'heavy')"`.

Live-tunable in `moire.matter.params`: `rate` (6 atoms/s), `life` (60 s), `radius` (1 R), `maxSprings` (12), `edge`
(1 per s), `spreadGain`; drawing: `step` (2), `half` (0.6 per R²), `thresh`, `maxDot`, `level`, `traceDot`, `sedStep`,
`sedAlpha`, `ringR`. The table itself: `ATOMS`, `SPREAD`, `INKS`, `SPRING_KINDS` in `src/matter.js`. The ledger:
`moire.matter.ledger`, `.tot`, `.dish`; ORDER over time: `moire.matter.orderHist`.

**Cost.** An empty dish costs nothing (its channels are skipped): 10 000 cells loop only at 8× in headless Chrome,
8.3 ms per frame before and after. With a light and a heavy spring (7 channels moving): 2000 cells at 8×, still 8.3 ms
per frame (held by the display rate; the GPU finishes after about 8 to 9 ms against 7 before); 10 000 cells at 8× (a
693 × 434 grid), 13.3 ms. Headed Firefox, 2000 cells at 4× with two springs: 13.7 to 16.1 ms per frame against 15.7 to
16.4 before (no difference within the scatter). One lesson: the first version read the grid through atomics, as the
heat does, and on Direct3D (Chrome and Firefox on Windows) an atomic load is a read-modify-write: 73 ms per frame at
10 000 cells. The grid is now read through a second binding of the same buffer that covers only the grid, as plain
numbers (WebGPU forbids two writable bindings over the same bytes, but not over separate ranges), and the drip moved
into the spreading pass, so the grid needs no atomics at all.

## Chemistry in the open (Part C, step C4)

The atoms of step C3 now react with each other, out in the dish, with no cells involved (the cells still ignore the
atoms; eating is step C5). Light of the right band bonds a giver and a taker into **fuel** (green); heat breaks fuel
apart again; linkers chain into dark **sediment** crusts that warm up in the light and slowly crack under hard light; a
free light atom can take a heavy one's place in a fuel (a **swap**); and **trace** makes every reaction start more
easily where it sits. Energy is the currency throughout: every reaction is paid and booked, and what it releases ends
up as heat.

**Where to watch it.** (Since step C5 the page starts with a light and a heavy spring beside the culture and the spot
between them, see "Cells eat"; with `?springs=0` it starts as described here.) The cells are drawn over the substances,
and the culture sits in the middle of the default spotlight, so most of the chemistry there is hidden (it runs: the
culture is hot, so fuel made there burns quickly).
To see the substrate alone, move the spot beside the culture (right-drag, or the "move light" tool) and drop a light
and a heavy spring a hundred or two px apart inside it; or switch to full field (Shift+L) and drop springs in the empty
corners. For example:

    python tools/shot.py --query "spot=190,400,175&speed=8&day=0&springs=0" --at 30,90,240 \
      --eval "moire.matter.addSpring(110,400,'light'); moire.matter.addSpring(270,400,'heavy')"

**What it looks like** (that example, seed 3, 2000 cells, noon). After **30 s** both clouds are green: around the light
spring a disc of pale green fuel dots (gt) with pale pink free atoms and grey linkers between them; around the heavy
spring, which spreads much more slowly, a tight disc of deeper green (GT) and red (free G and T) dots (its trace
diamonds show once the spring's marker is gone). By **90 s** the springs have dried up; the light cloud has spread over most of the spot, still
pale green, and a small flat **crust** of warm grey has formed at the light spring's centre (sediment ll, about 1 per
R²). The heavy spring has its own crust (LL), smaller and thicker (1.4 per R², fastest there because trace sits there).
Between the two clouds the fuels mix: gT and Gt, a middle green. By **240 s** the light spring's fuel has mostly burned
away in the warm spot, leaving a sparse field of grey linkers and the crust, with an empty, fuel-free ring around the
crust (it is the warmest place in the spot: 6.1 per R² against 4.5 around, because the dark crust catches warm light);
the heavy cloud is a wide disc of green with red; the mixed fuels between them keep growing (gT and Gt from 0.01 to
0.05 per R²). Fuel that drifts out of the light keeps (cold and dark: frozen), so the clouds stay green a little beyond
the spot's rim while they fade inside. In full field the same happens around each spring, everywhere at once.

Honestly: in these runs nothing organises itself into fronts, rings or spots beyond that (the crust with its
fuel-free halo, the fuel kept just outside the light). The crusts stay small (a few heat pixels at the spring centres),
so the warming they cause does not feed back strongly enough to spread them.

**The energy table** (`CHEM` in `src/matter.js`, next to `ATOMS`; every number derived from row and group, nothing
set per substance):

| substance | energy (per unit) | spark | made by |
|---|---|---|---|
| free atoms g t l G T L, trace | 0 | | |
| fuel gt | 0.75 × (1 + 1) = 1.5 | 0.125 × 2 = 0.25 | visible 1 (photon 2 ≥ 1.75) |
| fuel gT, Gt | 2.25 | 0.375 | visible 2 (photon 3 ≥ 2.625) |
| fuel GT | 3 | 0.5 | hard (photon 5 ≥ 3.5) |
| sediment ll | −0.25 × 2 = −0.5 | 0.25 | (heat, downhill) |
| sediment LL | −1 | 0.5 | (heat, downhill) |

The band that makes a fuel is the lowest whose photon covers the fuel's energy plus its spark. All the factors are
multiples of 1/16: one count of a substance (4096 per unit) then carries a whole number of heat counts (65 536 per
energy unit), so every reaction moves energy **exactly**.

**The reactions** (`REACTIONS`, derived from the table; 22 of them), per pixel per tick:
- **make fuel** (Shift+F): giver + taker → fuel, by light of the fuel's band. The pair catches that band (its optical
  depth is `kMake` × a b / (a + b) per R²); the photon pays the bond and its spark, the rest becomes heat.
- **break fuel** (Shift+B): fuel → giver + taker, by heat: rate `kBurn` × exp(−spark / (theta × temperature)), with
  the temperature the pixel's heat per R². The bond's energy comes out as heat. And by hard light (the fuel catches
  it, `kPhoto`): photon and bond energy become heat. So fuel keeps where it is cold and dark and burns where it is hot.
- **swaps** (Shift+P): a free atom takes a partner's place in a fuel and leaves the old one free, by heat (spark of
  the bond it breaks, rate `kSwap` × amounts). They run by themselves only **downhill**, into a poorer bond. Because
  heavier fuel holds more energy, the swaps that run are the light atoms taking a heavy atom's place:
  t + gT → gt + T, g + Gt → gt + G, g + GT → gT + G, t + GT → Gt + T (each releases 0.75 as heat). A choice for you to
  judge: CLAUDE.md's example T + gt → gT + t would go uphill with this table (it would need 0.75 put in), so it does
  not run; it could only run if heavy fuel held LESS energy, or if free heavy atoms carried energy of their own.
- **sediment** (Shift+K): linker + linker → chain, by heat (rate `kSed` × amount², spark of the chain); releases 0.5
  (ll) or 1 (LL) as heat; it does not spread, so it piles up where it forms. **l + L do not link**: a chain is one row's
  linkers (there is no mixed sediment channel, and none is needed). Hard light cracks chains back into linkers
  (`kCrack`; photon minus the chain's energy becomes heat).
- **sediment is dark**: it catches the warm band (optical depth `dark` per unit per R²), which becomes heat, so crusts
  warm up in the light. This goes with the chemistry switch, not with Shift+K.
- **trace lowers the spark** (Shift+T): spark × 1 / (1 + `traceK` × trace per R²), for the reactions driven by heat (the
  light reactions use a fixed band per fuel). Trace itself never reacts.
- **chemistry** (Shift+M): everything at once. Off: the atoms only spread, as in step C3. URL `?chem=0`.

**How it is computed** (`react` in `matter.wgsl`). The substances now spread and react tick by tick, inside the heat's
pass of each tick, after the cells' step and before the heat spreads: so the reactions read this tick's temperature and
the cells' cover, and the heat they release goes into the heat grid's delta, taken in by the heat's next substep. Each
pixel works out the light that reaches its substances (the same light as the heat's absorption, after the bare medium
and the cells took their share), shares each band among its absorbers by optical depth (Beer-Lambert), then runs the
reactions in table order: each makes floor(x + random) events, capped by what its reactants hold, and an event moves
whole counts of matter and whole heat counts. So the atoms stay exact to the count, and so does the chemical energy.

**The books.** "Stored" is now the chemical energy in the dish: each substance's amount times its energy (fuel
positive, sediment negative). Light caught by the substances counts as energy in; it is not heat until a reaction
releases it. The entropy panel:

    ENTROPY  1.50 M  +15.1 k/s   8×
    moving 699 · heat in dish 30.6 k · stored 337 · in 1.54 M · rounding +0.0013
    light in 31.7 k/s → heat 4763/s · chemistry 276/s · passed 26.7 k/s · spot · day 100%
    ORDER  0.335 · atoms in dish 698 · added 719 (+0/s) · out 20.2 · rounding 0

where in = work + warmth + light absorbed by the medium and cells + light caught by the substances, and rounding = in −
(moving + heat in dish + stored + heat out + chemical energy that left with matter at the edge or by a wash). On a phone
the second line is "heat · moving · stored · rounding" and the light line shows what was caught in total. The F overlay
adds the energy table, the switches and knobs, and per second: fuel made, fuel burned (by heat, by hard light), swaps,
sediment formed and cracked, and the light the substances caught per band.

Measured (seed 3, two light and two heavy springs, spot): energy rounding between −0.018 and +0.015 over 300 s at 1× (in grew to 5.4 M), −0.086 to +0.009
over 400 s at 8× (7 M), −0.012 to +0.052 over 400 s at MAX; the same run with the chemistry off: −0.008 to +0.055, so the
chemistry adds no drift of its own; atoms rounding exactly 0 in every run.

**Knobs** (live in `moire.matter.chem`): `theta` (1/32: the temperature scale of the sparks; the cold dish, about 1 per
R², is frozen: e^−8 for gt; the empty spot, about 4.5, reacts: e^−1.8; the culture in the spot, about 15, fast),
`kMake` (1), `kBurn` (0.5 per s), `kPhoto` (0.03), `kSwap` (5 R² per s), `kSed` (2 R² per s), `kCrack` (0.01), `dark`
(3), `traceK` (3), and the switches `on`, `make`, `burn`, `swap`, `sediment`, `trace`. The sediment's look:
`moire.matter.params.sedStep` (0.3 per R² per level; it was 1.5, too high to ever show) and `sedAlpha`; a crust is drawn
as one flat warm-grey patch, its thicker parts as subtle steps inside it (step C5: two levels with hard edges, see "Cells
eat"). Tuning aid:
`moire.matter.probeLine(y, x0, x1, step).then(console.log)` prints every substance per R² and the temperature along a
row of the dish.

**Cost.** At 1× and 8× nothing to see: headless Chrome on the GTX 1650, 2000 cells, two light and two heavy springs,
9.5 ms per frame at 1× and at 8× (before C4: 9.6 and 9.6; held by the display rate); headed Firefox at 1×, three runs
each, alternating: 16 ms per frame before, after, and with the chemistry off (the 60 Hz display), the GPU done after
16 to 20 ms in all three. At the timelapse speeds it shows: MAX reached ×11.6 to ×13.1 against ×13.6 to ×16.5 before
(Chrome, two runs each); with the chemistry off ×13.9 to ×17.0, so moving the substances' passes into each tick costs
nothing and the chemistry about 15 to 20 % of the fastest speed. Most of that is spreading: once fuel and sediment
exist, 13 channels move instead of 7 (sediment does not spread, but it is still copied between the two copies every
substep). Firefox MAX: ×9.2 against ×12.2 (one run each). The reaction pass itself is light: each pixel reads its 13
channels, empty pixels stop there, and it needs no atomics on the grid.

## Cells eat (Part C, step C5)

The cells now live on the chemistry of C4. Every cell holds a small **stock** of the substances and a **battery**
(energy). Its membrane lets substances in and out, a built-in **burner** turns the fuel it holds into battery charge,
and the battery pays for crawling. Cells that sit in fuel fill up; cells far from it run down and go quiet; where a
cell dies, what it held goes back into the dish. No engines in the genome yet (C6), no pumps between cells (C7).

**What it looks like** (the default scene, seed 3, 2000 cells, 8×). The page now starts with a light and a heavy spring
just beyond the culture's right rim (below it on a tall phone screen), with the spotlight centred on the rim between
them, so the chemistry and the eating show without doing anything (`?springs=0`: the old empty start). Every cell
has a flat pale-green **core** in its middle (since step C6n, under the neon look, a soft-lit disc with a bright rim):
its battery, the core's area in proportion to the charge (green: the
fuel's colour, energy). At the start every cell has a small core (the starter charge). Within a minute the cells on
the rim by the springs have big cores, the light spring's cloud of green fuel dots has a bite out of it where they sit,
and a few of them crawl out into the cloud. Far from the springs the cores shrink to dots and vanish, and those cells
are drawn dimmer (down to 60 % at an empty battery) and stop crawling: they only shiver with the heat, so they pack
rounder and still. By 2 minutes a lobe of fed cells (cyan epithelium, violet neuron, white stem cells, all with big
cores) has pushed into the light spring's cloud; the cloud's edge against the culture is a clean front with no
dots behind it. By 10 minutes (MAX) the culture has shifted over both springs: the fed half sits in the spot with big
cores, the cloud survives only beyond the culture's front, and the far half is dim and still. The dish never runs
away: over 600 s the number of cells with more than half a battery rose from about 10 to 150-170 (8 %), the empty ones
(under 5 %) fell from 1700 to about 1300 of 2000, births and deaths stayed at 40 to 65 per s (as before C5).

**Stock and battery.** One more storage buffer, 16 numbers per cell: the 13 substances in the dish's own units (4096
counts per atom-unit) and the battery in the heat's units (65 536 counts per energy unit), all whole counts, so the
atoms stay exact. Stock and battery are only ever moved: through the membrane, by a reaction (the energy table's
numbers), at a death (the dead cell's stock goes back to the dish where it died, spread over its 3 × 3 pixels; its
battery becomes heat there), at a birth (the newborn takes half its parent's stock and battery: a split, not a copy),
and at a new culture (N, G: every cell's stock goes back to the dish, its battery becomes heat, then every cell gets a
**starter charge** of 40 % of a battery, booked as energy coming in). A cell holds at most `capR2` = 2 atom-units per R²
of its area; its battery holds `batMax` = 4 energy units.

**The membrane** (rule *cells eat*, Shift+A, the master switch): passive exchange with the 3 × 3 heat pixels under the
cell, by concentration: outside, what those pixels hold over their area; inside, the stock over the cell's area. Each
tick every substance moves a share of the way to equal concentrations: `perm` (3 per s) × its spreading speed from the
table, relative to the light atoms. So the light atoms pass at 3 per s, light fuel gt at 2.1, heavy atoms and the heavy
fuels at 0.25 to 0.36, trace hardly at all (0.04), sediment never. Inflow is scaled down as the stock fills
(1 − fill). A cell full of fuel near an empty patch lets fuel back out; a cell that burns its fuel keeps pulling more in.

**The burner** (Shift+U; since step C6 the rule "everyone burns", off by default, see "Engines in the genome"): every
cell's one built-in engine until C6 puts engines into the genome. Fuel → its two
atoms (gt → g + t, GT → G + T, ...), at `kBurner` (2 per s) of the fuel in stock, at most `burnMax` (2 fuel units per s
per cell). The bond's energy (1.5 for gt up to 3 for GT) goes into the battery, minus `ineff` (25 %) that becomes heat
at the cell. Each event's **spark** is paid from the battery first and given back (the reaction is downhill), so a
battery holding less than one spark starts nothing; trace inside the cell lowers the spark, as in the open. A full
battery burns nothing more. The atoms the burner frees leave through the membrane, and the light remakes fuel from them
out in the spot: a cycle.

**Reactions inside** (Shift+I): the table's heat-driven reactions of C4 run inside every cell by the same rules as in
the open, with the stock's concentration over the cell's area and the temperature under the cell: fuel breaking by heat
(wasted as heat, not into the battery), swaps (a light free atom that got in degrades rich fuel, t + gT → gt + T, heat
out) and sediment forming from linkers. There is no light inside (until pigments in C6), so no fuel making and no hard
light inside. **Sediment formed inside is expelled** where the cell is, onto the dish (it cannot pass the membrane, and
kept inside it would fill the cell with dead weight; expelled, a busy culture leaves crusts behind). Measured, the
inside reactions are small next to the burner (fuel broken by heat inside: 0.3 to 6 units per s, while the burners put
2 to 30 energy units per s into the batteries; swaps under 1 per s).

**Energy pays** (Shift+W, battery pays crawl): a cell's crawling (its wandering heading, and smell's steering) is
gated by its battery: full speed from `crawlFull` (30 %) of a battery up, in proportion below it, none when empty.
Brownian kicks from the heat stay free, so an empty cell still shivers. Crawling costs the battery `crawlCost` (0.012)
× the work of crawling at that speed against the drag (its motion energy × (1 − 0.85²) per tick). The battery's energy
goes into the motion, which the drag turns into heat as before; in the books it replaces that much of the "work coming
in". A choice for you to judge: paying the full work (cost 1) emptied every battery within seconds (2000 cells crawl
away about 3000 energy units per s, more than the springs' fuel holds), so the motor is 80 times "better than physics".
The other cost of living is turnover: every death turns a battery into heat (deaths run at about 2.5 % of the cells per
s), and that is what empties the cells far from fuel within a minute or two.

**Heat damage** (Shift+X): a cell's death rate rises where the temperature under it is above the **tolerance** `tol`
(15 per R²; a global knob now, a gene in C6): by `heatKill` (0.1 per s) × (temperature / tol − 1), at most `heatKill`
(from twice the tolerance). The culture in the spot is 12 to 16 per R² at noon, so the effect is a gentle extra turnover
in the hottest middle of the spot around noon (heat deaths a few per s then, none at night). It needs turnover on (T).
Lesson: the first version had no cap, and a hot patch ran away (deaths and births heat the dish, which killed more,
up to 30 000 deaths per s and 400 per R²); the cap keeps it bounded.

**Energy-biased turnover** (Shift+G, "rich cells divide"): when a cell dies, the touching neighbour that divides into
its slot is picked with weight `biasFloor` (0.05) + its battery share, so full cells win the slots around them and
their lineages spread from the fuel side (colour by lineage, V, shows it). This replaces the old nutrient rule.

**Smell** (Shift+N): the membrane's 6 corners (the outline's own geometry) read the fuels in the substance grid (each
weighted by its energy); their spread across the corners gives the fuel gradient, which steers the crawl up toward the
fuel: `smellGain` (0.5 R per s) × tanh(gradient / `smellHalf`), gated by the battery like the crawl. A/B at 180 s: with
smell, 40 to 67 cells above half a battery at 80 to 120 s against 14 to 35 without, and the fuel in the dish eaten down
to 224 units against 325.

**The books.** The atoms ledger is now added = in the dish + **in cells** + out; the panel's ORDER line says "in cells".
The energy books: "stored" = the dish's chemical energy + the cells' stock's chemical energy + their batteries, and
"in" includes the starter charges. A fifth panel line:

    CELLS  batteries 948 (full 8%, empty 64%) · atoms inside 658 · fuel inside 45.1 · burner +24.8/s · crawl −5.98/s

(full: more than half a battery; empty: under 5 %; fuel inside: the chemical energy of the cells' stock; burner: energy
into batteries per s; crawl: paid per s). The F overlay adds the switches and knobs, the flows per s (fuel burned →
battery + heat, crawl paid, inside reactions, atoms in and out, what deaths hand back), what the cells hold per
substance, how many cells are above half, empty, stuffed, and hotter than the tolerance, and the heat deaths per s.
Measured (seed 3, default scene): 600 s at MAX, energy rounding +0.02 to +0.07 while in grew to 10 M, atoms rounding
exactly 0 throughout; 600 s at 8×, +0.046 to +0.059 (in 7.9 M), atoms 0; a run at 8× through N, Shift+C, a window resize, G, and Shift+A off and on again: energy
rounding within ±0.021, atoms 0.

**How it is computed** (`src/eat.js`, `cell_eat.wgsl`). The cells' step pass is at WebGPU's limit of 8 storage
buffers, so eating is its own pass each tick, after the step and before the dish spreads, with four dispatches:
*dump* (a slot whose cell died this tick hands the dead cell's stock and battery back), *split* (each newborn takes
half its parent's), *plan* (every cell reads the dish plainly: what its membrane lets in or out this tick, the
temperature under it, and the smell at its corners) and *eat* (pays the crawl, moves the planned matter with atomic
adds and "takes" only where something moves, runs the burner and the reactions inside, expels sediment). A "take"
subtracts what is wanted and gives back what was not there, so two cells drawing on one pixel never drive it below
zero and never get more than it held. The step reads only a few numbers from the Cell record (battery share, the
smell gradient) and writes the crawl's cost, the dead cell's place and the parent for the eat pass. Matter written
into the dish must go into channels the dish is moving this frame (a channel left out must be zero in both copies), so
the matter's list of moving channels now also counts what the cells hold and what their insides can make, and keeps a
channel on until a ledger read-back has seen what went into it.

**Keys** (all on by default; each acts only while Shift+A is on; since C6 Shift+U is "everyone burns", off): **Shift+A** cells eat · **Shift+U** burner ·
**Shift+I** reactions inside · **Shift+W** battery pays crawl · **Shift+X** heat damage · **Shift+G** rich cells divide
(energy-biased turnover) · **Shift+N** smell. URL: `?eat=0` (start not eating), `?springs=0` (no default scene).

**Knobs** (live in `moire.eat.params`): `perm` (3 per s), `capR2` (2 per R²), `batMax` (4), `kBurner` (2 per s),
`burnMax` (2 per s), `ineff` (0.25), `starter` (0.4 of a battery), `crawlFull` (0.3), `crawlCost` (0.012), `tol`
(15 per R²), `heatKill` (0.1 per s), `biasFloor` (0.05), `smellGain` (0.5 R per s), `smellHalf` (0.05 energy per R²
per R). The look in `moire.cells.look`: `core` (0.55: a full core's radius as a share of the cell's), `coreInk`,
`starve` (0.12: below this share of a battery a cell dims) and `starveDim` (0.4). The default scene: `SCENE` in
`src/main.js` (springs' life 240 s, distance from the culture). The sediment's look (step C5's first fix): crusts are now
flat patches with hard edges, thresholded per screen pixel in two levels (the patch from `sedStep` and a lighter core
from 4 × `sedStep`), no smoothing; the C4 version anti-aliased each level along the slope of the amount, which on a
gentle crust spread each edge over several pixels and read as a soft blurred disc.

**Cost** (headless Chrome on the GTX 1650, seed 3, compared with C4 at commit 1ae88e5 with the same two springs and
spot). 2000 cells: 9.4 ms per frame at 1× against 9.3 (held by the display); MAX reached ×11.3 to ×12.7 against ×12.7
to ×13.8 (about 8 % slower). 10 000 cells at 8×: 111 ms per frame (×4.8) against 89 ms (×6.0); with the cells not
eating (`?eat=0`) 98 ms, so the eating itself costs about 0.4 ms per tick there and the rest is the larger cell record
(88 bytes instead of 56) and the extra dispatches. A lesson: the first version read the dish through atomics in the
eat pass and smelled in the step: on Direct3D an atomic load is a read-modify-write, and the step's probe at 10 000
cells went from 3.7 ms per tick (C4) to 6.4; with the plain-read plan dispatch it is 5.3.

## Engines in the genome (Part C, step C6)

Cells no longer all make their living the same way. Every genome now carries three **engine slots**, each one reaction
of the chemistry's table with a rate (and, for an uphill reaction, the light band its pigment catches), plus two more
genes, a **heat tolerance** and a **permeability**. Some lineages catch light with a pigment and make fuel with it, some
burn the fuel they find, most winners do both; a few swap atoms or make sediment for a small gain. The engines are drawn
as small coloured **parts** inside each cell, and turnover with mutation decides which engine sets spread where. C5's
built-in burner is now a switch, "everyone burns", off by default.

**The chemistry is symmetric** (the user: "as long as our chemistry enables endothermic and exothermic reactions and their
inverse, it is close enough"). Every reaction that changes energy exists in both directions, in the open and as an engine:
- downhill needs only its spark (in the open from the local heat; in a cell from the battery, given back) and releases
  its energy (in the open as heat; in a cell into the battery, minus `ineff`, 25 %, as heat);
- uphill needs the energy difference plus the spark (in the open from light of a band that covers both; in a cell the
  difference from light caught by a pigment, or from the battery, and the spark always from the battery).
New in the open: the four swaps also run **uphill by light** (gt + T → gT + t, gt + G → Gt + g, gT + G → GT + g,
Gt + T → GT + t: light upgrades a fuel with a heavy atom and frees a light one), slowly (`kUpSwap` 0.02, a fiftieth of
fuel making's depth), so C4's look does not change; they count with the swaps (Shift+P). The table now has 24 reactions.

**The engines** (`ENGINES` in `src/matter.js`, derived from the reaction table; a slot names one by its index, and the
order is part of the genome's meaning):

| # | engine | kind | energy per unit |
|---|---|---|---|
| 0-3 | g + t → gt, g + T → gT, G + t → Gt, G + T → GT | uphill: make fuel | stores 1.5, 2.25, 2.25, 3 |
| 4-7 | gt + T → gT + t, gt + G → Gt + g, gT + G → GT + g, Gt + T → GT + t | uphill swap (frees a light atom) | stores 0.75 |
| 8-9 | ll → l + l, LL → L + L | uphill: crack sediment | stores 0.5, 1 |
| 10-13 | gt → g + t, gT → g + T, Gt → G + t, GT → G + T | downhill: burn | releases 1.5 … 3 |
| 14-17 | t + gT → gt + T, g + Gt → gt + G, g + GT → gT + G, t + GT → Gt + T | downhill swap ("breathing") | releases 0.75 |
| 18-19 | l + l → ll, L + L → LL | downhill: make sediment (expelled) | releases 0.5, 1 |

A slot holds the engine's index + 32 × a band (0 to 3). For an uphill engine the band says what pays the difference:
- band 1, 2 or 3: a **pigment** for visible 1, visible 2 or hard light. Its optical depth is `pigK` × the slot's rate; it
  catches its share of that band of the light falling on the cell (shared by depth with the medium and the cell's body,
  as the dish's absorption does), in whole photons, one per event. The photon pays the energy that goes into the bonds;
  a weaker photon takes the rest from the battery; what is left of a photon, and photons with nothing to work on, become
  heat in the cell. This is a **harvester**.
- band 0: no pigment, a **storer**: rate × what it works on per s, the battery pays the whole difference: battery energy
  banked in the stock as fuel (burning it back returns 75 %).
In every case the uphill engine's **spark is paid from the battery** and lost as heat, and **light never charges the
battery**: only the downhill engines (and the C5 burner, when "everyone burns" is on) fill it. So a harvester without a
burner or a breathing swap runs its battery flat and stops: **pure harvesters do not exist** as a strategy that lasts
(the user: "harvesters should not be able to operate without burning at least a bit"). Downhill engines work as C5's
burner: rate × what they work on per s (the fuel; the scarcer of an atom and a fuel; pairs of linkers), the spark from
the battery first (an empty battery starts nothing), at most `engMax` (2 units per s) per slot, a full battery takes
nothing more. Slots run in order 1, 2, 3, after the membrane and before the reactions inside.

**The other genes.** **Heat tolerance** (founders 10 to 20 per R², C5's global was 15): heat damage uses the cell's own
(rule Shift+Z; off: the global `tol`). **Permeability** (founders 1.5 to 6 per s, C5's global 3): the membrane's rate for
the light atoms, each substance scaled by its spreading speed as in C5 (rule Shift+J; off: the global `perm`).

**Tradeoffs** (no gene is free; rule Shift+Q, upkeep): engines cost `upEng` (0.003 energy per s) × the sum of their
rates, and tolerance costs `upTol` (0.003 per s) × tolerance / 15, from the battery, as heat (what an empty battery
cannot pay is not paid). Permeability has no upkeep; its cost is emergent: a leaky cell loses its own fuel and atoms and
lets the light free atoms in (which degrade its rich fuel by the reactions inside); a tight one takes up fuel slowly.
A harvester also heats itself (each photon's rest, and photons with nothing to make), so tolerance matters in the light.

**Founders** (G, N; `STRATEGIES` in `src/genome.js`): founder k gets the k-th of 12 engine sets, so the default 12 founders
are 5 burners (gt fast, one heavier fuel slower), 3 harvest + burn (a visible 1 pigment for gt and a gt burner, half also
a heavy-fuel burner), 2 pigment-heavy cells (gt by visible 1, gT by visible 2, and a small gt burner: every founder that
harvests also burns) and 2 others (sediment from light linkers, and a breathing swap). With `founders = 0` every cell
draws one of the 12. Rates are drawn within each set.

**Mutation** (rule M, at every birth): rates × e^(0.1 g), tolerance × e^(0.04 g), permeability × e^(0.08 g) (g a standard
normal draw; an empty slot stays empty); and with chance `engJump` (0.04 per birth) one slot jumps: to another of the 20
engines (45 %; an empty slot starts up at a rate of 0.4 to 1.4), to another band, 0 to 3 (30 %), or it empties (25 %).

**What it looks like** (the default scene, 2000 cells, MAX, seeds 3 and 7, Chrome on the GTX 1650; these are the
numbers with every rule above). At the start the culture is a mix: most cells show a green diamond or two (burners),
many a small gold disc at the top (a visible 1 pigment), some a sky-blue disc (visible 2), a few a red triangle (a
breathing swap) or a grey square (sediment). In the first two minutes the cells on the rim by the springs fill their
green cores; from 2 to 5 minutes the cells in the spotlight with a gold disc AND a green diamond (harvest + burn) have
the fullest cores (mean battery 0.4 to 0.75 against 0.05 to 0.3 for the burners beside them), win the freed slots
around them and fill the spot: by 10 minutes 89 % of the cells in the light are harvest + burn, by 20 minutes 88 to 94 %,
and their lineage has spread into the dark part of the culture too (77 to 82 % of all cells), where it carries its
pigments uselessly (all batteries in the dark are empty, so there is nothing to select by there; it changes by drift and
by the lit lineage pushing in). The visible 2 pigment dies out in the light (its fuel gT needs the heavy taker T, which is
scarce). Cells with a pigment but no burner keep appearing by mutation (a slot jump empties or replaces the burner): 1 to
5 % of the cells at 2 to 10 minutes, 5 to 10 % at 20 minutes, every one of them with an empty battery (mean 0.00 in the
light and in the dark): they run flat, never win a slot and are replaced as turnover reaches them. The colour-by-strategy
view (key V, third press) shows it as areas: the spot a block of gold-and-green split cells, green burners around it.

Census over time (share of all cells harvest only / burn / harvest + burn / other; in brackets: among the cells in the light):

| sim time | seed 3 | seed 7 |
|---|---|---|
| 120 s | 1 / 39 / 52 / 8 (1 / 33 / 59 / 8) | 1 / 39 / 40 / 19 (1 / 43 / 41 / 15) |
| 300 s | 2 / 35 / 58 / 6 (2 / 20 / 76 / 2) | 4 / 31 / 50 / 15 (1 / 33 / 62 / 5) |
| 600 s | 2 / 33 / 63 / 2 (2 / 7 / 89 / 1) | 5 / 21 / 66 / 8 (0 / 9 / 89 / 1) |
| 900 s | 3 / 30 / 66 / 1 (1 / 28 / 71 / 0) | 10 / 14 / 71 / 5 (3 / 8 / 84 / 4) |
| 1200 s | 5 / 18 / 77 / 1 (1 / 5 / 94 / 0) | 10 / 7 / 82 / 1 (7 / 3 / 88 / 2) |

Births and deaths stayed at 41 to 74 per s, cells above half a battery rose from 5 % to 17 to 38 %, and nothing
collapsed. Seed 7 had two bursts of heat deaths around noon (up to 36 per s for a while, capped by `heatKill` as in C5):
a dense patch of harvesters in the spot heats itself. An earlier tuning with the pigments at a quarter of their strength
(pigK 0.03) let the burners win instead (65 % of all cells, 76 % in the light at 15 minutes): the dish's own light
chemistry, which then caught four times more light than the pigments, fed them.

**Free light atoms and breathers** (the user's question: a "great oxidation"-like moment?). The uphill swaps free light
atoms (g, t) as waste; the breathing swaps eat them with rich fuel. The panel's FREE LIGHT ATOMS line shows the free g and
t in the dish and how many cells carry an uphill swap with a pigment and how many a breathing swap. Honestly, at the defaults there was no
such moment. Over 20 minutes the free light atoms did build up slowly (g from 44 to 73 in seed 3, from 45 to 106 in seed
7; t the same), but not from the uphill swaps alone (the springs stop at 240 s, and the harvest + burn cells' cycles and
the dish's own chemistry move light atoms too), and the breathers did not rise after it: cells carrying a breathing swap
fell from 171 to 89 (seed 3) and from 407 to 155 (seed 7), and the cells carrying an uphill swap with a pigment stayed
few (6 to 112, mostly in the dark, where they do nothing). The knob that came closest: the uphill swaps in the open 15
times faster (`moire.matter.chem.kUpSwap = 0.3`, seed 7): the free light atoms rose earlier (88 by 300 s against 60) and
reached 112 at 20 minutes, the dish's swaps ran at 23 per s, and the breathers kept a foothold in the light (11 % of the
cells in the spot are "other", mostly breathers, against 0 to 2 % at the defaults; 113 breathers in the light) though
their total still fell (468 to 293). No rule forces it.

**The census.** The entropy panel has two new lines:

    ENGINES  harvest 10% · burn 7% · both 82% · other 1%  (batteries 0 · 1 · 43 · 0 %) · in the light 7 · 3 · 88 · 2 % · tolerance 16.4 · perm 3.53
    FREE LIGHT ATOMS  g 106 · t 108 in the dish · cells with an uphill swap 51 · breathers (downhill swap) 155

(share of the cells per strategy, their mean battery, the shares among the cells in the light, the mean tolerance and
permeability; on a phone a short form). A "harvester" is a cell with an uphill engine that has a pigment; "both" also has
a burn engine; a storer alone does not make a harvester. The F overlay adds the switches and knobs, the engines' flows per
s (light the pigments caught per band, made uphill, made by storers, what the batteries paid for sparks and differences,
idle photons, burned / swapped / chained, into the batteries, the engines' heat, upkeep), per strategy in the light and in
the dark (cells, mean battery, cells above half, mean rates, tolerance, permeability), the uphill slots per band (storers,
visible 1, visible 2, hard), the shares every 10 s and the free light atoms, uphill swappers and breathers every 60 s. It
is counted on the GPU in the ledger pass once per frame and comes back with the energy ledger's read-back (never waits).

**Parts** (the user's body-plus-parts plan; colour means function). Each non-empty slot is a small flat mark with a hard
edge around the battery's core, at a fixed place (slot 1 up, slot 2 lower right, slot 3 lower left), its area in
proportion to its rate up to `partRate` (2): **harvester** a disc in its band's colour (visible 1 gold, visible 2 sky
blue, hard pale violet; `ink` in `BANDS`, `src/light.js`), **storer** a ring in the battery's pale green, **burn** a
diamond in the fuel's deeper green, **breathing swap** a triangle pointing out, faded red, **sediment** a square, dim warm
grey. The body keeps its fate colour (its job colour since step F0); the lattice dots dim to 45 % and keep a clear margin around each part; the core is a
little smaller at full charge (0.36 of the radius instead of 0.55). The parts show while the engines run (Shift+O). A cell
is about 13 px across at 2000 cells on a computer screen, so zoom in (pinch, or the browser's zoom) to read them.
Since step C6n the inks are in `src/palette.js` (`band`, `core`, `burn`, `swap`, `sed`), and under the neon look the
parts are small bright lamps, whiter at their centres; the lattice dots are off in the clean view (Shift+6).

**Colour by strategy** (key V cycles fate (job since F0) → lineage → strategy; `?view=strategy`): harvester only = its band's colour,
burn only = green, both = split down the middle (band colour left, green right, a crisp edge), the rest = dim grey; every
body gets the same flat fill (`strategyFill`, 0.5). Starving cells still dim.

**The books.** Light the pigments catch is energy in (the light line shows "pigments …/s"; "passed" is what nobody
caught). The pigments put their optical depth down in the heat buffer (three blocks behind the substances, one per band,
each cell spreading its depth over its 3 × 3 pixels; cleared after each tick), so the dish's absorption (`absorb` in
`heat.wgsl`) and the substances' light reactions (`react` in `matter.wgsl`) see that much less of the band: light is not
used twice. Everything else moves whole counts as in C5. Measured (final code, seed 5, MAX): a run through N (120 s), Shift+C (220 s), a resize
(300 s), G (400 s), a resize back (480 s) and a new spring (520 s): energy rounding between −0.001 and +0.091 while in
grew to 11.8 M, atoms rounding exactly 0 throughout; the 1200 s runs ended at −0.12 (16.8 M) and +0.092 (20.4 M), atoms 0
(an earlier version's stress run drifted to −0.18 at 11 M and the same run with the engines off and everyone burning
stayed within −0.04 to +0.08; the final code's runs are back within ±0.12, of the size C5 showed).

**Rules** (group "Engines in the genome (step C6)" in the rules panel; each acts only while Shift+A is on): **Shift+O**
engines · **Shift+Y** pigments · **Shift+Q** upkeep · **Shift+Z** gene: heat tolerance · **Shift+J** gene: permeability;
and in the C5 group **Shift+U** everyone burns (C5's built-in burner, now off by default). URL: `?engines=0`,
`?burners=1`, `?view=strategy`.

**Knobs** (live in `moire.eat.params`): `engMax` (2 per s per slot), `pigK` (0.12: a pigment's optical depth per unit of
rate; a rate of 1 catches 11 % of its band), `upEng` (0.003), `upTol` (0.003), `tolRef` (15); `moire.genome.params.engJump`
(0.04); `moire.matter.chem.kUpSwap` (0.02); the look in `moire.cells.look`: `parts`, `partSize` (0.24 of the radius),
`partDist` (0.58), `partRate` (2), `partDots` (0.45), `coreParts` (0.36), `burnInk`, `sedInk`, `swapInk`, `otherInk`,
`strategyFill` (0.5).

**How it is computed.** The genome grew from 32 to 40 floats (`Bio.eng`: the three slots and the tolerance; `Bio.rate`:
the three rates and the permeability). The eat pass (`cell_eat.wgsl`) also binds the light and this tick's genome copy
(one bind group per copy of the double-buffered genome): `plan` reads the permeability, `eat` runs the pigments, the
engines and the upkeep, `ledger` counts the strategies. The step reads the tolerance for heat damage; the drawing reads
the genome for the parts. The engine table travels in the eat uniform (struct `Eng`). The ledger grew by 3328 words (16
engine counters and the census).

**Where the colours are decided** (one place, for restyling): the parts' and the strategy view's inks are
`moire.cells.look` (`burnInk`, `sedInk`, `swapInk`, `otherInk`, `coreInk` for the storer's ring) and the light bands'
`ink` in `BANDS` (`src/light.js`) for the pigments; the shapes and places are in `cell_draw.wgsl` (step C6 block).

**Cost** (headless Chrome on the GTX 1650, seed 3, 2000 cells, against C5 at commit 0ead2fd, alternating runs): MAX
reached ×11.4 and ×12.0 against ×12.1 and ×11.4 (no difference beyond the noise); at 1× 8.3 ms per frame in both (held
by the display), the step's physics 0.62 ms per tick against 0.67. The pigments' blocks are read as one word per band per
pixel (each cell spreads its depth over its 3 × 3 pixels when it puts it down), as atomic reads are slow on Direct3D.
Firefox (headed) ran the page without errors.

## The neon look and the clean view (step C6n)

The user, 2026-11-15: "I don't want the rendering to look like 80s computer graphics, I want it to look like 80s neon
colour lights. Think of video clip graphics." And: "Simplify what is shown: fields (dots) can be hidden, just the cells,
interesting materials, the substrate. Nothing algorithmic." Only the drawing changed: the simulation, the ledgers and
the census are the same code (see "Checked" below).

**What it looks like.** Black dish, the soft ripples underneath as before (the one soft layer), and on it the cells as
thin bright **neon tubes**: each outline is a tube about 1.1 px wide whose centre line is nearly white-hot and whose
edges carry the fate's colour, with a tight coloured halo around it; the inside of the cell is dark, with only a faint
tint and a soft glow just inside the tube (as a lit tube lights the wall behind it). Inside, the battery is a small
**soft-lit disc with a bright rim** (its size is still the charge), and the engines are tiny bright **lamps** (the same
shapes and colours as in C6, whiter at their centres). Fates in neon colours: stem warm white (peach), epithelium cyan,
muscle hot pink, neuron violet, cartilage amber (since step F0 the jobs: "Step F0: fates removed, colour by job"). In a packed tissue every cell stays a separate ring: the halo is about
a tube's width, and only bright light makes one (the dark insides do not), so the dish does not fog over. The
substances are **material**, not a dot screen: fuel is green glow-dust, free atoms are fainter specks (red to grey-blue
by their mix), trace is a rare small spark, sediment is a solid dark crust. The spot's outline is a quiet warm-white
line, the springs are small lit rings.

**Trails.** Moving cells leave short fading streaks, as a long exposure or video feedback: the cells are drawn into
their own buffer, which is faded each frame (by exp(-real time / 0.15 s); the ghosts lose their opacity three times
faster than their light, so they glow and never shade what lies under them) before the new frame is drawn over it.
Only the cells trail: the substances, springs, spot and the panels never do. The fade runs on real time, and above 1x
it shortens by the square root of the speed reached (at 16x a quarter, at MAX about a third or less), so a timelapse
shows short ghost outlines instead of smear. At 1x the cells crawl slowly, so the trails show mostly where cells are
stirred, shoved or jitter in hot spots (a slight softness on shivering cells).

**Hum.** Every tube's brightness wobbles by about 5 % at its own slow rate (0.5 to 1.3 per s) and phase (from the cell's
seed), and rises with the cell's **activity**: how fast its battery changes, either way (burning fuel or a downhill
engine fills it; crawling, sparks and upkeep empty it), smoothed over about 0.6 s of real time. An idle cell is at 0.8,
the busiest at about 1.1 (they look whiter: the tube saturates toward its white core). In the default scene at 1 to 2
minutes most batteries are empty and the busy cells are the few percent near the springs and in the spot, so those
light up. A division flares briefly (the parent's battery halves, the daughter's jumps). Measured: the activity's
median is near 0, the top 1 % about 0.04 to 0.07 battery per s (`humAct`, 0.03, is where a cell is 63 % of the way to
the busiest). The activity is worked out by a small compute pass of the drawing's own (`cell_glow.wgsl`), which reads
the cells and writes only its own buffer.

**The clean view (default) and the machinery.** The default screen shows the cells, the materials, the light and the
ripples. Everything diagnostic is behind one switch, **show the machinery** (Shift+4, view panel; `?machinery=1`):
the cells' field dots (K, J, ;), the lattice inside each cell (Shift+6), the substances as the halftone on the medium
lattice (Shift+5), and the marks of steps 6 to 8 (the blue leak dot and converted outline, the state bar, the clock
hand). Each layer keeps its own switch too. The short hint line at the bottom goes quiet 8 s after the start on a
computer (flashes still show, ? still lists all keys); the entropy panel stays (Shift+E hides it).

**Switches** (keys, and the view panel's new "Look" group at its top):
- **E**: neon look on / off. Off is the flat look of steps 1 to C6 (crisp shapes, the faded palette, no glow, no
  trails, no hum), kept for comparison; with Shift+4 too it is the old page exactly (`?neon=0`).
- **Shift+1**: halo off / low / medium (default) / high (`?halo=high`).
- **Shift+2**: light trails on / off (`?trails=0`).
- **Shift+3**: hum on / off (`?hum=0`).
- **Shift+4**: show the machinery (above). **Shift+5**: substances as dust / halftone. **Shift+6**: the lattice
  inside the cells.
Every Shift + letter was taken, so these are Shift + a digit key. The page reads the key's place on the keyboard, so
it works on any layout; where Shift + that key types a symbol that is already a key of its own (Shift+7 is / on a
German keyboard, Shift+1 is 1 on a French one), the symbol keeps its meaning and the view panel has the switch.

**How it is drawn** (`src/neon.js`, `neon.wgsl`). Every layer but the background now draws into float buffers
(rgba16float, the canvas's size), and the frame is: (1) the ripple background onto the canvas; (2) the cells into the
trail buffer, after fading it; (3) the light buffer: the layers under the cells (field dots, substances, the light's
tint), the trail buffer copied over them, then the spot's outline; (4) the halo: the light at half resolution (the
cells at full weight, the rest at 45 %, each pixel through a soft knee so only light brighter than about 0.1 to 0.45
makes a halo), blurred by a Gaussian of 1.4 CSS px; with halo medium and high once more at a quarter resolution, 4.5 px,
added faintly; (5) the composite onto the canvas: the light as drawn, plus 1.2 x the tight halo and 0.25 x the wide one
(medium), through a soft shoulder above 0.82 so a tube brighter than white saturates toward white instead of clipping
in one channel. With the neon look off, steps (2) to (5) only copy: no fade, no halo, no shoulder, and the result is the
old picture (premultiplied "over" in a float buffer and then over the background is the same as drawing in order).
Recording (Shift+V) copies the canvas, so videos get the finished picture.

**Palette.** Every colour is in one place, `src/palette.js`: `FLAT` (the faded palette) and `NEON`, with the same
meanings (fates; the light bands; the battery, burn, swap, sediment engines; the strategy view's "other"; the
substances by function; the spot; the field dots) and the levels of the quieter layers (substances 0.62, field dots
0.2, spot 0.4 under neon). E swaps every colour at once. The cells' fate colours moved from the shader into it; the old
`moire.cells.look` inks (`coreInk`, `burnInk`, `sedInk`, `swapInk`, `otherInk`), `BANDS[].ink` and the landscape's
`cellColour` / `bColour` / `pColour` now live there.

**Knobs** (live from the console): `moire.neon.params`: `halo` (index), `trails`, `hum`, `sigma1` (1.4 CSS px),
`sigma2` (4.5), `res` (2: the tight halo at half resolution; 4 = quarter), `level2` (the wide level), `knee` ([0.1,
0.45]), `others` (0.45), `trail` (0.15 s), `trailSpeed` (0.5), `trailAlpha` (3), `shoulder` (0.82), `autoMs` (26).
`moire.cells.look`: `tube` (1.1 px), `white` (0.6), `innerGlow` (0.08), `innerReach` (0.3), `nFill` / `nFillC` /
`nFillA` (the inside: 0.03, 0.06, 0.8), `nLine`, `nDots`, `nStrategyFill`, `nStarveDim` (0.25: a starving cell dims
less than in the flat look, as the hum already dims idle cells), `coreRim`, `coreDim`, `partWhite`, `humDepth` (0.05),
`humRate` (0.9 Hz), `humIdle` (0.8), `humAct` (0.03), `humTau` (0.6 s), `innerDots`, `marks`. `moire.matter.params`:
`style` ('dust' or 'halftone'), `dustCell` (3.2 px: at most one speck of each kind per square), `dustR` ([0.45, 0.95]
px), `dustAtoms` (0.55). For tuning the hum: `await moire.cells.glowStats()` gives the activity's percentiles.

**Phones and small screens** (touch-only, or the shorter side under 600 px; `?cheap=0|1` overrides): the cheap path,
the tight halo at a quarter resolution, no wide level, trails 0.1 s. On any device, if frames are slower than 26 ms for
3 s at 1x to 8x (not paused), the halo steps down by itself (the wide level off, then quarter resolution, then halo
low) and says so in the hint line.

**Cost** (this machine; F overlay's "drawing per frame (gpu, probe)": all the drawing timed on its own). Headless
Chrome, 1280 x 800, 2000 cells: the flat look 0.65 ms, neon (halo medium, trails, hum) 0.75 ms, halo high 0.78 ms,
the cheap path 0.68 ms; 1920 x 1080 at MAX: 3.0 ms flat, 3.6 ms neon (measured while the simulation runs flat out, so
rough). MAX reached at 1920 x 1080: the old page (before C6n) x11.4 and x12.1, neon off x12.2, neon x12.0: no
difference beyond the noise. Firefox (headed, 1600 x 1000): 11.6 ms per frame at 8x, drawing 2.6 ms. Phone size
(Chrome, 390 x 844 at 2 device px per CSS px, cheap path): drawing 0.67 ms. Memory: two float buffers of the canvas's
size (8 bytes per device pixel each: 16 MB at 1920 x 1080) plus the halo levels.

**Checked.** No WebGPU errors in Chrome (headless) or Firefox (headed). Recording: 3 s in Chrome gave a 1.5 MB VP9
WebM whose frames are the finished picture (mean brightness 45 of 255, not black). The simulation: the drawing only
reads the cells (the hum's pass writes its own buffer). The numbers cannot be compared to the last digit, because the
simulation is not bit-for-bit repeatable between runs on the GPU (the same seed with neon off twice, stopped at the same
tick with `?until=40`: batteries 154 and 161, atoms in cells 80.3 and 83.5); neon on falls inside that spread
(batteries 154, atoms in cells 81.4). `?until=T` (new) runs to simulation time T and pauses at exactly that tick.

## Charge (Part C, step C6b)

The atoms now carry **charge**, and charge makes a field of its own on the substrate. Everything follows from the
periodic table's GROUP (`GROUP_CHARGE` in `src/matter.js`), nothing is set per substance: a **giver is +1**, a **taker
-1**, a linker and the trace 0. A substance's charge is the sum of its atoms', so every fuel (a giver and a taker) and
every sediment is neutral, and only the four free atoms g G (+) and t T (-) are charged. Every reaction moves atoms
without changing their groups, so every reaction and every engine conserves charge; the page checks that at startup
(and would stop with an error if a later table change broke it). The F overlay lists the charges.

**The screened charge field** (Shift+7, on). The free charged atoms, and the cells' net charge (below), make a potential
**phi** on the substrate grid, like charge in salty water: phi - lambda² ∇²phi = strength × rho, where rho is the charge
per R². Its decay law is an exponential cut-off: a charge's field fades over the **screening length** lambda (3 R), so it
reaches a few cells and no further. The free charged atoms **drift** in it, + down the potential and - up it, at their
own spreading speed (Einstein's relation, phi in units of the thermal energy), on top of their spreading. So a fast light
atom cannot run far ahead of its slow partner of the other sign: where they part, the charge they leave behind pulls
them back together, and the cloud spreads as a pair.

What it looks like, on a test spring of light givers g (fast, +) and heavy takers T (slow, -) only (not one of the
page's springs; in the console: `import('./src/matter.js').then(m => { m.SPRING_KINDS.ion = { label: 'ion', mix: { g:
0.5, T: 0.5 }, stroke: 1.5 }; moire.matter.addSpring(200, 200, 'ion'); })`, with `?springs=0&chem=0&light=off`). Without
the field the light givers run out into a wide faint haze around a tight core of heavy takers; with it the cloud is one
compact disc with a clear edge, and grows as one:

| simulation time | 30 s | 60 s | 90 s | 120 s |
|---|---|---|---|---|
| rms radius of g / T, field off (R) | 8.1 / 2.9 | 11.6 / 4.2 | 16.0 / 5.8 | 19.1 / 7.1 |
| rms radius of g / T, field on (R) | 5.0 / 3.9 | 6.8 / 5.6 | 9.6 / 7.8 | 11.7 / 9.5 |
| largest charge density (per R²) off / on | 4.3 / 0.17 | 5.3 / 0.15 | 1.7 / 0.045 | 1.0 / 0.039 |

(The heavy takers are pulled out a little and the light givers held back a lot: the "ambipolar" spreading of a plasma.
At `strength` 300 the pair stays tighter still (10.8 / 10.0 R at 120 s) but the dripping spring's centre starts to flicker
between + and -; 80 is the default.) With the contour lines on (Shift+0) the test cloud is a set of blue rings (its core
holds the slow takers' excess) inside rose rings (the givers' fringe).

In the **default scene** the field does almost nothing: the springs drip givers and takers in equal shares, a row's giver
and taker spread at the same speed, and every reaction conserves charge, so the clouds are neutral to a few counts.
There phi is tiny (rms 0.003, at most 0.1 to 0.3 near the most charged cells) and the dish looks the same with the field
on and off.

**Cells' charge from their stock** (Shift+8, on). A cell's charge in field B (step 5) is now the net charge of what it
holds: q = tanh(net / qHalf), qHalf 0.01 atom-units, replacing the fixed charges per fate (Shift+8 off gives them back,
with their own sign rule: exactly the page of step 5). With the charge field on, each cell also puts its net charge down
where it is, so a charged cell gathers a small cloud of the other sign around it. And field B's sign rule for these
charges is **like repels like** (`moire.charge.params.bSign`, U flips it), the way real charge and the substrate's field
behave; the per-fate charges keep "like attracts like" with the biology, as before.

What makes a cell charged: not much, honestly. A cell lets givers and takers of one row through at the same rate, and
its reactions conserve charge, so most cells are neutral to a few counts (they hold about 0.3 atom-units of each light
atom). The cells that do get charged are the ones running **swap engines**: a swap such as t + GT → Gt + T turns a light
taker into a heavy one, which leaks out eight times slower than light takers come in, so the cell piles up takers (-);
g + Gt → gt + G piles up givers (+). At 300 s (seed 3, MAX) 100 to 150 cells of 2000 are net + and as many net - (|q| above
0.1), mean |q| 0.05; the most charged hold 0.03 to 0.07 atom-units more of one sign. The new **colour by charge** view
(key V, the fourth press; `?view=charge`) shows them: grey neutral cells, rose for net +, blue for net -; they sit mostly
in the spot by the springs, where the breathers work.

What it does to the culture: since most cells are neutral, field B mostly falls silent. The culture is then held by
adhesion and the pull to the centre alone, and at 300 s it is a little more compact, a finer mosaic of small tissue
patches (with the per-fate charges, Shift+8 off, the opposite charges of stem and epithelium against muscle and
cartilage push the patches apart into a looser culture with larger domains). The charged cells do not form anything of
their own yet that the eye picks out. Charge separation that matters will need what the chemistry does not have yet:
pumps that move one sign (C7) and charge per side (C6d).

**Cells feel the substrate's field** (Shift+9, on). A charged cell is pushed down (+) or up (-) the gradient of phi
across its membrane: the eat pass reads phi at the membrane's six corners (the same corners that smell), and the next
step pushes the cell by `feelGain` (20 R/s per unit of phi per R) × q, at most `feelSat` (1 R/s). Around a charged cell
phi changes by about 0.01 to 0.05 per R, so a charged cell drifts at 0.2 to 1 R/s toward cells and clouds of the other
sign. Measured: no change in the culture's mean speed (4.3 to 4.5 px/s) or spread (28 to 29 R) at 60 to 240 s, with and
without, and nothing runs away.

**Do like charges keep apart?** Measured at 290 s (seed 3, MAX) with `moire.charge.cellStats()`: among the strongly
charged cells (|q| above 0.3, about 45 of 2000 at the defaults) the pairs within 2.5 R of each other, and how many of
those have the same sign, against random mixing of the signs: like repels like 50 % (random 49 %), like attracts like 61 %
(random 62 %): no ordering the eye or the numbers can find, the charged cells are too few and too packed in. With a
smaller `qHalf` (0.003: about 300 strongly charged cells) like repels like still gives 51 % (random 50 %), while like
attracts like gives 58 % (random 50 %): the same signs gather a little. With the charge field off (Shift+7), cells are
not neutralised by the cloud they gather, so there are more charged cells (143) and like charges sit together more
(68 %, random 56 %), as the breathers of one lineage are next to each other.

**Look.** The charge field is not drawn in the clean view. With the machinery (Shift+4), or on its own (Shift+0), phi is
drawn as thin crisp contour lines over the cells (the cells hold most of the charge, and their dark insides hid the lines
when they were drawn under them): **+ in a warm rose, - in an ice blue**, the colours of an electrostatic map (`charge` in
`src/palette.js`). The levels double, 0.01, 0.02, 0.04 ... 1.28 (`step`, `levels` 8; the zero level is left out, as most
of the dish sits there), so both the faint field of the default scene and a strongly separated cloud get a few lines.
Under the neon look they get the tight halo like every line; lines closer than about two pixels fade out instead of
filling the place. In the default scene there is little to see: a ragged rose line or two by the springs at the culture's
rim and a few small blue rings round charged cells; the test spring above shows the field clearly.

**The books.** A line in the entropy panel (on a phone a short one):

    CHARGE  free +212 −212 (net +0.088) · in cells −0.083 · cells + 142 · − 147 · |q| 0.05

(free charge in the dish, each sign and the net; the cells' net charge; cells net + and net - with |q| above 0.1; their
mean |q|). The F overlay adds the switches and knobs, cells neutral, the mean |net| in atom-units, phi's rms and its
largest size, and the charge's books: charge added by the springs = in the dish + in the cells + out (at the edge,
washed, dropped on a resize). The springs drip givers and takers with random rounding, so the dish's net charge wanders
a little (between -0.65 and +0.61 against 20 to 250 of each sign in a 660 s run); the books balance exactly (rounding 0),
as the atoms do.

**Switches** (group "Charge (step C6b)" in the rules panel; contours in the view panel's Look group): **Shift+7** charge
field (and the drift of free atoms) · **Shift+8** cells' charge from their stock (off: from the field genes, the default since C12g) · **Shift+9** cells feel
the charge field · **Shift+0** charge contours. Shift + the digit keys, by their place on the keyboard, as in step C6n.
URL: `?charge=0`, `?qstock=0`, `?qfeel=0`, `?contours=1`, `?view=charge`. (Since step C12g the field and the stock charges are OFF by default: "Step C12g: ion flow", "The charge field off by default".)

**Knobs** (live in `moire.charge.params`): `lambda` (screening length, 3 R), `strength` (phi per unit of charge per R²,
80), `drift` (the free atoms' drift, x their spreading, 1), `sweeps` (3 per tick), `omega` (1.5), `cellsIn` (the cells'
charge counts in the field, true), `qHalf` (0.01), `qB` (1), `bSign` (1), `feelGain` (20), `feelSat` (1 R/s); drawing:
`step` (0.01), `levels` (8), `lineW` (1.1 CSS px), `alpha` (0.85). Tuning aids: `await moire.charge.probe(x, y)` (phi's
and rho's range; with a centre, each charged atom's amount and rms distance from it) and `await moire.charge.cellStats()`
(the cells' net charges).

**How it is computed.** Two more blocks of the heat buffer, behind the cells' pigments: phi (f32 bits, kept from tick to
tick) and the cells' net charge put down this tick (cleared after each tick, like the pigments). Each tick, inside the
heat's pass, after the substances spread and react, three red-black over-relaxation sweeps (`relax` in `matter.wgsl`; two
dispatches each, the even and the odd pixels, so each half reads only the other) update phi in place from last tick's: the
charges move little in one tick, so phi follows them closely. The drift is part of the spreading (`spread`): across each
edge a charged substance moves k × (the difference + z × drift × the potential's difference × the amount on the upwind
side), capped at 0.2 of the pixel it leaves and, as before, at a quarter of the giver, rounded at random and worked out
the same way from both sides, so the counts stay exact. The eat pass (`cell_eat.wgsl`) sums each cell's stock into
`Cell.qNet` and `Cell.q`, puts the net charge down over the 4 pixels around the cell (cloud in cell), and its plan reads
phi at the membrane's corners into `Cell.efield`; the step adds the push. The Cell record grew from 88 to 104 bytes (q,
qNet, efield). The ledger grew to 19 712 words (the cells' charge census, phi's spread, its largest size). One lesson: in
the matter's count pass a loop that tested a boolean `let` (true) skipped its body on Direct3D in Chrome; the loop now
tests the uniform itself.

**Cost** (headless Chrome on this machine, seed 3, MAX, the commit before C6b alternating with this one in one session):
2000 cells, ×12.4 and ×13.3 before, ×13.2 and ×13.4 now; with the charge field off (Shift+7) ×16.2, faster than before
because field B now skips the many neutral cells, so the field itself costs about 18 % of the fastest speed. 10 000 cells:
×3.8 before, ×3.7 now, ×4.8 with the field off.

**Checked.** A 660 s run at MAX (seed 5) through N (120 s), Shift+C (220 s), a window resize (300 s), G (400 s), a resize
back (480 s) and two new springs (520 s): energy rounding between -0.0016 and +0.12 while in grew to 9.2 M (as in C6),
atoms rounding exactly 0 throughout; the charge's books balanced to exactly 0 in a 260 s run through N, a wash and a
resize. No WebGPU errors in Chrome (headless), Firefox (headed, 1600 x 1000) and Chrome at phone size (390 x 844); the
rules panel shows the new group, and Shift+7 to Shift+0 and U switch as described.

## Step C6c: elastic honeycomb cells

The user, 2026-11-15: "I want them to cluster in honeycomb shape and deform elastically." This is the first half of
C6c, the shape and its drawing; the membrane's chemistry (integrity, bites, repair, bursting, material genes) is the
second half, in its own section, "Step C6c: membrane chemistry", below.

**What it looks like.** A lone cell is a soft hexagon with rounded corners, nearly round. Where cells touch, the sides
facing each other press flat into one **shared straight wall**, so a packed tissue reads as a neon **honeycomb**, or
rather a foam: most cells have 5 to 7 sides, and patches of one fate look like stained glass. Two neighbours' tubes run
side by side along their wall with a thin dark gap between them, like two real neon tubes (on a phone or a zoom; at one
device pixel per CSS pixel they merge into one lit wall). At the culture's rim the free sides stay round and bulge a
little outward (a cell pressed flat on some sides makes up the area on the others). Cells are **elastic**: stir the
dish and the cells you hit squash on the side they were pushed (to about two thirds of their radius), spring back within
half a second, overshoot a little and settle; in a jostling tissue the walls keep breathing by about a tenth. A small
newborn squeezed between big neighbours gets a small, often three- or four-sided tile until it has grown. At 10 000 cells
the loop's rosettes show as pinwheels of kite-shaped cells (`?cells=10000&bio=0&excl=0&seed=3&change=1&side=1&partner=1`,
zoom in).

**How the shape works** (all in the step pass, `cell_step.wgsl`, "honeycomb"):
- The outline is **6 corners**: corner k at distance `rad[k]` from the centre, in the direction theta + k × 60 degrees +
  `alpha[k]`. Side k runs from corner k to corner k + 1; these are the same 6 membrane segments the sensing always used
  (`membrane()` in `cell_common.wgsl` now returns the real corners).
- **Rest shape:** the hexagon whose corners lie on the ellipse of the cell's active stretch (`ea`: the old target's
  active part: along its motion, toward the field's pull, muscle along its heading; it follows its target at `shapeRate`
  as the ellipse did), scaled to the rest area pi r² (the ellipse cell's area).
- **Walls:** for every neighbour closer than 1.4 × the sum of the radii, the wall is the line where the two cells'
  power distances |x - p|² - r² are equal: the midline between the centres, shifted toward the smaller cell. Both cells
  find the same line, so they share it. No corner may pass it (the polygon stays inside the half-plane exactly when its
  corners do), which is why the state is corner distances rather than side distances. Along each corner's direction the
  nearest wall is the edge of the cell's tile in the power diagram.
- **Targets:** a corner whose wall is nearer than its rest place goes to the wall (contact presses the side flat); a
  wall a little further (up to `snap` = 1.5 × the rest place) still draws the corner out to it, less the further it is,
  so touching cells close the gap and share the wall, as cells in a tissue do; beyond that the corner is free. The free
  corners scale together (down to 0.75, up to `bulge` = 1.5) until the area is the rest area again.
- **Elastic:** each corner is an **underdamped spring** toward its target, 1.6 Hz at stiffness 1, damping ratio 0.35
  (a push swings back about once and has settled after about 0.8 s); a wall stops a corner at once (it can only move back
  in). **Jelly:** the corners lag the centre's change of velocity (drag and forces, not the heat kicks; `jelly` 0.3), so
  a cell that is shoved squashes and wobbles.
- **Sliding corners:** with the corners fixed at 60 degrees apart, a cell with 5 or 7 neighbours can only touch its walls
  at points, and the first version looked like separate hexagon tiles with gaps between them. So each corner slides round
  (at most 24 degrees) toward the corner of its tile: up the slope of the wall's distance along its direction (the walls
  weighted by (distance / r)^-12, a soft minimum, so a corner settles at a tile corner instead of chattering), back toward
  its regular place when no wall is near, and neighbouring corners keep an even spacing, so two corners do not crowd into
  one tile corner (a five-sided tile reads as a pentagon, not a triangle). The mean slide goes into theta.
- **Turning:** the hexagon turns so a side faces each touching neighbour (a pull of sin 6 delta per neighbour, delta its
  angle from the nearest side's middle; `turn` 40, damped by `turnDamp` 8).
- The corners are kept convex and within 0.3 to 2.2 r.

**What the shape changes in the rest of the simulation.**
- **Sensing** follows the real outline: the field integral on the 6 sides, the quadrupole (the field's pull on the
  outline, which drives the active stretch), the eat pass's smell and its charge-field gradient at the corners. The
  field force is scaled by the rest area (2.6 r² / pi r²), so a lone cell feels the same push as the ellipse cell did.
- **The stretch** e1, e2 is worked out from the outline: its second moment of area about the centre, normalised to
  determinant 1, is exp(2 e). So the strained lattice (k = F^-1 k0), the field the cell emits, the leak of step 6 and
  the census's stretch histogram all follow the real shape. A cell in the middle of a honeycomb is nearly unstretched
  (the old passive squeeze along each contact is replaced by the flat walls); a rim cell is stretched along its free side.
- **Not the motion:** the shape is **kinematic**. It never pushes a cell: the contact push keeps the centres apart as
  before (unchanged; a tissue's centres still sit at about 0.91 of the sum of the radii), and the walls only decide
  where each outline ends, so outlines never overlap although the cells' circles do. Nothing in the shape takes energy
  from or gives energy to the motion, so it is outside the energy books, which balance as before.

**The switches and knobs.** Rules panel, group "Cell shape (step C6c)": **honeycomb shapes** (on; off = the stretched
ellipse cells of steps 4 to C6b, for comparison; switching back on rebuilds every outline from its ellipse) and
**stiffness** (- / +, × 1.4 a step; the wobble's frequency goes with its square root). View panel, look: **corner
rounding** (0.3 of the radius; 0 = sharp hexagons, 0.6 nearly round; the walls stay straight). There are no keys left, so
these are panel only; `?honeycomb=0` starts with the ellipse cells. Console: `moire.cells.shape` (on, stiffness,
wobbleHz, zeta, size, bulge, snap, turn, turnDamp, jelly), `moire.cells.look.corner` and `.wallGap` (each tube 0.45 px
inside its wall, at most 0.08 r); the sliding's rates are constants in `cell_step.wgsl` (HEX_SLIDE_RATE 8, HEX_SLIDE_BACK
1.5, HEX_SPACE 3; HEX_SLIDE, 24 degrees, in `cell_common.wgsl`). `moire.cells.shapeStats()` measures the shapes (below).

**How it is drawn** (`cell_draw.wgsl`). A honeycomb cell is drawn on a square around its farthest corner. The vertex
shader works out the 6 sides as lines (outward normal, distance from the centre) and hands them on; the fragment shader
measures how far inside each line a pixel is and takes, over the corners, the "round intersection" of the corner's two
sides (straight where the sides are, rounded within rc of both). That never folds over on itself, however short a side,
and keeps shared walls straight. The tube, the inner glow, the tint and the anti-aliasing use that distance; the inside
(battery core, engine lamps, lattice dots, marks) is drawn in the cell's stretched frame as before (interpolated from the
vertices). A first try that shrank the hexagon by rc and measured the distance to it folded over on short sides (cells
drawn with a second ring inside).

**Per-side state** (for the membrane chemistry and step C6d). Side k = the side from corner k to corner k + 1 = the
membrane's segment k (`membrane(c).mid[k]`, `.edge[k]`, its outward normal (edge.y, -edge.x)). The Cell record
(`cell_common.wgsl`, `CELL_FLOATS` in `src/cells.js` and `heat.wgsl`) grew from 104 to 240 bytes; the new words:
26-31 `rad[6]`, 32-37 `radV[6]` (the corners' speeds), 38 `theta`, 39 `spin`, 40-41 `ea`, 42-47 `alpha[6]`, and
**48-53 `integ[6]`** (each side's integrity, since the membrane chemistry below) and **54-59 `sideQ[6]`** (each side's
charge, since step C6d: see "Step C6d: charge per side"); step C7 added 60-62 `nbr` (the touching neighbour across each side,
16 bits each) and 63 `volt` (the membrane voltage): 256 bytes. The
step pass reads each cell whole from its own slot and writes it back whole, so whatever another pass writes there (as the
eat pass writes `smell` and `efield`) survives; a newborn starts with zeros (the membrane chemistry gives it a share of its parent's sides),
and with the honeycomb off the sides are the ellipse's 6 segments. The step's neighbours come from the grid's sorted
copy, now a lean `CellCore` (the first 104 bytes, `cell_core()`), so the neighbour loop reads no more memory than before;
a rule that needs a NEIGHBOUR's per-side state (dipoles, C6d) has to add it to CellCore or read `cells` by index (step C6d
added the dipole, 2 floats: 112 bytes).

**Numbers** (headless Chrome on this machine, 2000 cells, seed 3, default scene, MAX, at 30 s; `shapeStats()` over pairs
of cells whose power-diagram tiles share a wall, the gap between their outlines along the line between the centres, in
units of R):
- honeycomb: gap 0.025 / 0.083 / 0.23 R (10th / 50th / 90th percentile), outlines meeting within 0.05 R 27 %,
  overlapping by more than 0.05 R 0.1 %; corners at 0.92 / 1.06 / 1.26 r. With the cells held still (no crawling,
  drift, kicks or field forces, 20 s): gap 0.003 / 0.054 / 0.23 R, 47 % meeting, so the gaps left in a live culture are
  mostly the corners following moving walls;
- ellipse cells: gap -0.55 / -0.21 / +0.23 R: 69 % of neighbouring pairs overlap visibly;
- a stirred cell (121 px/s): its corners went to 0.63 to 0.8 r on the side it was pushed, back at 0.45 s, 5 to 10 %
  over, then settled into the tissue's breathing (about ± 0.1 r) within about 0.6 s;
- the loop alone (`?bio=0`, 60 s): a packed drop in both shapes (spread 30.2 R honeycomb, 29.4 R ellipses), the
  honeycomb showing grain lines like a polycrystal; step 8's curling culture at 10 000 cells (60 s): local swirl
  2.3 deg/s (ellipses 2.6), 194 of 1000 bins turning faster than 3 deg/s (227), and a more fingered rim.

**Cost.** Same session, alternating: 2000 cells MAX ×12.0 to ×12.4 (the commit before C6c: ×12.9 to ×13.0), the
physics probe about 0.5 ms per tick in both; 10 000 cells ×2.75 to ×3.14 against ×2.33 to ×3.43 with the ellipse
cells (the speed reached varies by about 20 % between runs here), drawing 1.33 against 0.95 ms per frame (the squares
are larger and each pixel measures six lines). Firefox (headed, 1600 x 1000, 2000 cells): ×7.2 against ×7.7, physics
1.13 against 0.80 ms per tick. Two lessons: the bigger Cell made the neighbour loop about a third slower until the sorted
copy went back to 104 bytes (CellCore); and Firefox's compiler was slow with the corners' arrays indexed inside the
neighbour loop (1.59 ms) until the six corners were worked on at once in vectors.

**Checked.** A 320 s run at MAX: energy rounding +0.026 in 4.45 M in, atoms and charge rounding exactly 0. Switching the
honeycomb off and on at runtime (every outline rebuilt, overlaps 66 % with the ellipses, 0.1 % again with the
honeycomb), the stiffness knob, no WebGPU errors in Chrome (headless, also at phone size 390 x 844) and Firefox
(headed). Not bit-repeatable (the GPU's neighbour order varies), so the comparisons above are statistics of one run each.

## Step C6c: membrane chemistry

The user, 2026-11-15: "Are they able to excrete? Can that be harmful to some? Maybe we need their membrane reacting with
chemicals, not only through heat. Also the level of elasticity could be genetic." This is the second half of C6c: the
membrane becomes a **material** that the chemistry can attack, and its stiffness becomes a gene. No rule names a toxin:
what harms a membrane follows from the periodic table (rows, groups, sparks).

**What it looks like** (clean view, default scene). The tubes now show the membranes' state. A cell that has woven a
full membrane has the bright tube of before; a side with little or no material is dimmer and a quarter thinner, so the
starving cells in the dark part of the culture, which never get linkers, have fainter, thinner outlines (they were
already dimmed for their empty batteries; the culture as a whole looks much as before). Where a membrane that had been
whole is being eaten, that side's tube **breaks into short dashes**, the gaps growing as it empties, and flickers
gently: in the default scene this shows on a few dozen to a hundred cells at a time, at the culture's rim by the springs
and in the spot, where the free light atoms are. A cell with a **heavy** membrane (mostly L) has a second, fainter tube
just inside the first (a double wall); a thick membrane's tube is a little wider. A cell that **bursts** flashes white
for a fifth of a second with its tube broken all round and its battery core gone; a small puff of dust (its fuel and
atoms) marks the place, and a neighbour's daughter appears in its slot. Soft cells (light, thin membranes, or damaged
sides) wobble slower and squash further when stirred; stiff ones (heavy, thick) hardly do.

**The material.** Each side of a cell's membrane (the six sides of the honeycomb outline) holds light linkers **l** and
heavy linkers **L**, woven from the cell's own stock. Two genes say what the cell wants (`Bio.memb`):
- **MIX**: the heavy linkers' share of the weave (0 = all light, 1 = all heavy);
- **THICKNESS**: linker per R of membrane (atom-units). A side wants thickness × its rest length (1.1 r, the side of
  the hexagon of area pi r²) of linker, in the mix.

A side's **integrity** is what it holds over what it wants (0 to 1). The weave holds its linkers at the free linkers'
energy (0 on the energy table), so weaving and biting change no stored energy; only the sparks move energy (below).
Linkers, until now mostly waste and crust, are a real need: the cells take l and L in through the membrane like any
atom and weave them in.

**Bites** (the derived rule). A free **reactive** atom (a giver or a taker) just outside a side bites the chains of **its
own row**: g and t bite the l part of the weave, G and T the L part. Per s, in linker units: kBite × (its concentration
in the pixel just outside the side's middle, per R²) × the side's length (R) × that row's share of the side's weave (the
other row's chains shield it) × exp(−the chain's spark / (theta × the temperature)). The sparks are the table's: the
light chain's 0.25, the heavy chain's 0.5, so a heavy weave is much harder to bite (exp(−8/T) against exp(−16/T): at a
temperature of 8 per R², 0.37 against 0.14), and everything bites faster where it is hot. **The biting atom stays
free**: it only breaks the weave (a catalyst of the membrane's breakdown), and the bitten linkers go free into the dish
under the cell (where the cell can take them back in). Chosen because it conserves cleanly: the table has no
giver-linker or taker-linker substance to bind into, and an atom held by the membrane would make it charged (that is
step C6d). Bites are counted per side, rounded at random, never more than the side holds.

**Repair.** Every tick each side short of what it wants weaves linkers in from the stock, `repK` (1.5) of its shortfall
per s, in the genes' mix, as far as the stock holds l and L; each linker woven pays **its chain's spark** from the
battery (0.25 energy per unit of l, 0.5 per unit of L), which becomes heat at the cell. A cell with an empty battery
cannot repair. A side holding more than `shedAt` (1.25) × what it wants (the genes changed, or a newborn got a large
share) lets the extra back into the stock. Repair runs right after the membrane's exchange, before the engines and the
reactions inside, so the cell's own sediment making does not take the linkers first.

**Consequences.**
- **Leaky:** the membrane's exchange runs × (1 + leakK × (1 − mean integrity)), leakK 2 (each side's share of the
  perimeter at its own leakiness: the mean), at most × 4.
- **Holds less:** a stock needs a closed membrane to hold it: the stock's capacity × (hold + (1 − hold) × mean
  integrity), hold 0.3. (Added after the first runs: without it an unbuilt membrane only leaked, and leaking also
  feeds a cell faster, so never building a membrane was the cheapest strategy.)
- **Softer:** each honeycomb corner's spring × (soft + (1 − soft) × the mean integrity of its two sides), soft 0.35.
- **Bursting:** a membrane that has been **whole** (mean integrity 0.5 or more since the cell was born, or its parent's
  had been) and is bitten while its mean integrity is below `burstAt` (0.15) **bursts**: in that tick the cell spills its
  whole stock (into the dish under it, as at a death), its membrane (as free linkers) and its battery (as heat), and
  becomes an empty **husk** for BURST_TICKS (12 ticks, 0.2 s: the flash); then a touching neighbour divides into its slot
  as at any death. Bursting needs turnover (T), as heat damage does; with turnover off a husk is an ordinary empty cell
  again. A membrane that was never built cannot burst (there is nothing to burst): it leaks and holds little instead.
  The "whole" mark is inherited because a daughter gets real sides from its parent; without that, every daughter of a
  damaged parent was safe until it had rebuilt.
- **Birth:** a newborn takes a share r / (r + r_parent) of each side of its parent's membrane (0.375 at its starting
  size, 0.6 of the parent's radius), so both have about the parent's integrity afterwards; deaths and a new culture (N,
  G) hand the membranes back to the dish as free linkers.

**Genetic elasticity.** The honeycomb's stiffness (the corner springs of the first half) is each cell's own:
(0.7 + mix) / 0.8 × sqrt(thickness / 0.012) × the **stiffness gene**, between 0.25 and 4 (1 for the founders' usual
light thin membrane). The corners' omega² is multiplied by it and their damping by its square root, so every cell keeps
the damping ratio and a soft cell wobbles slower and further. With the rule off every cell has the shape panel's
stiffness (damaged sides are still softer while the membrane chemistry is on).

**Ion selectivity** (Claude's addition, so that charge separation can emerge for C6b and C6d). A gene s, −1 to 1:
givers (+) pass the membrane × (1 + s), takers (−) × (1 − s) (the passive exchange only; the reactions are unchanged).
A cell with s > 0 trades its givers faster than its takers, so where they arrive or leave unevenly its stock's net
charge shifts.

**Founders and mutation.** Founders (`MEMB_THIN` = 0.012 in `src/genome.js`): mostly light and thin (mix 0 to 0.15,
thickness 0.7 to 1.4 × 0.012); three of the default twelve (founders 3, 7, 11: one pigment-heavy, one burner, one
"other") heavy and thicker (mix 0.55 to 0.9, thickness 1.5 to 3 × 0.012); the stiffness gene 0.8 to 1.25; the
selectivity −0.08 to 0.08. The membrane genes come from their own random stream, so a seed's founders keep all their
other genes. At each birth: mix + 0.03 g, thickness × e^(0.08 g), stiffness × e^(0.05 g), selectivity + 0.03 g (g a
standard normal draw; kept within 0..1, 0.002..0.2, 0.3..3, −1..1).

**What happened in the default scene** (2000 cells, MAX, Chrome headless on this machine, seeds 3 and 7, 20 minutes
each; seed 7 also with `?membrane=0` as a control; `moire.membrane.stats()` sampled every minute; "fed" = battery at
least 0.3). Plainly:
- **Linkers are scarce, and the heavy ones are locked in crusts.** The springs drip l and L at 2 per s each for 240 s;
  by 4 minutes about 430 units of each lie in sediment (ll 210, LL 225) and only 25 to 40 units of free l and 6 to 10
  of free L are left. The founders' thin membrane wants about 0.1 units per cell, 200 for the culture, so most cells
  (the starving ones in the dark) never build one: the mean integrity over all cells is 0.04 at 1 minute and 0.16 to
  0.20 at 20 minutes. The fed cells do: their mean integrity is 0.6 (seed 3) and 0.5 (seed 7), 60 to 75 % of them have
  had a whole membrane. Heavy membranes almost never fill: there was never more than 6.5 units of L in all membranes
  together (against 22 to 55 of l), because free L chains into crust as fast as it comes (it spreads slowly, so it sits
  dense around its spring and forms LL there). The cells' demand barely touches the crusts: at 20 minutes ll 184 to
  198 with membranes, 213 in the control at 12.5 minutes (the membranes hold 20 to 55 units of l).
- **Bites happen where the free light atoms are**: at the rim by the springs and in the spot. 0.2 to 3 units of l
  bitten out per s (the membranes hold 15 to 55), repaired about as fast; the sparks cost the batteries 0.3 to 1 energy
  per s in all (the burners put 20 to 30 per s into them). Damaged membranes (whole once, below half now): 60 to 120
  cells at a time. **Bursts**: 1474 (seed 3) and 1758 (seed 7) in 20 minutes, 0 to 5 per s, about 1.2 to 1.5 per s on
  average, against about 50 deaths per s from turnover: a few % of the deaths (only a membrane that has been whole can burst, and those are mostly the fed cells', on the
  springs' side; the screenshot of a burst caught one there).
- **Do heavy-membrane lineages rise near the vandals? Not that the numbers show.** The heavy share drifts with the
  lineages it rides on: seed 3 heavy 26 % → 34 % (5 min) → 28 % (20 min), among the fed cells 12 % → 7 %; seed 7 heavy
  25 % → 61 %, among the fed 21 % → 58 %; and the seed 7 control without any membrane chemistry went the same way
  (heavy 25 % → 54 %, fed 43 % at 12.5 minutes, against 51 % and 52 % with it). The founders' heavy membranes ride on
  their other genes (founders 3, 7 and 11), and since heavy membranes cannot be filled, a heavy gene mostly means an
  unbuilt membrane. Thickness drifted a little up (0.016 → 0.023 seed 3; 0.014 → 0.017 seed 7), selectivity spreads by
  mutation (mean |s| 0.03 → 0.12 to 0.13, about what drift alone gives over 15 generations).
- **Ion selectivity does show in the charges, mildly.** Among the cells with |s| above 0.2 that are charged (|q| above
  0.1), 65 to 68 % carry the sign their membrane favours at 20 minutes (seed 3: 107 of 158; seed 7: 100 of 155; the
  control without selectivity: 23 of 66, i.e. chance); the mean |q| of all cells was 0.13 to 0.18 with the membrane
  chemistry against 0.09 to 0.11 in the control, and 300 to 340 cells of each sign were charged (the control: 216 to
  265). No pattern of charged cells the eye picks out yet; that is for C6d.
- **Strategies** were as in step C6 (harvest + burn takes the light: seed 3 64 %, seed 7 80 % of all cells at 20
  minutes).
- **Linkers as a need, crusts and crackers**: no lineage took up the crack engines (ll → l + l) to free linkers in these
  runs; that would be the obvious answer to the scarcity and is left to watch for in longer runs.

**Checked** (the books): a 660 s run at MAX (seed 5) through N (120 s), a wash (Shift+C, 220 s), a window resize (300 s),
G (400 s), a resize back (480 s) and two new springs (520 s): atoms and charge rounding exactly 0 throughout, energy
rounding between −0.031 and +0.137 while in grew to 9.1 M (657 bursts in the run); the two 20-minute runs: atoms and
charge exactly 0, energy +0.20 at most (in 15 to 18 M; the control +0.06 to −0.09 in 11.5 M, the same size as in steps
C6 and C6b). Switching the master, bites, elasticity, selectivity and turnover off and on at runtime: the integrity reads
1 while the chemistry is off and rebuilds after, no bites with bites off, no bursts without turnover, books exact. No
WebGPU errors in Chrome (headless, also at phone size 390 × 844, where the panel shows the short line) and Firefox
(headed, 1600 × 1000). Not bit-repeatable, so every comparison above is one run each.

**Switches** (rules panel, group "Membrane chemistry (step C6c)"; panel only, as no keys are left): **membrane
chemistry** (the master: material, integrity, repair, leak, hold, softness; off: the membranes stay as they are and
every side is drawn and treated as whole) · **bites** · **bursting** (needs turnover) · **gene: elasticity** · **gene:
ion selectivity**. URL: `?membrane=0`, `?bites=0`, `?burst=0`, `?elastic=0`, `?selectivity=0`.

**Knobs** (live in `moire.membrane.params`): `kBite` (0.05), `repK` (1.5 per s), `sideLen` (1.1), `leakK` (2),
`leakMax` (4), `hold` (0.3), `burstAt` (0.15), `wholeAt` (0.5), `shedAt` (1.25), `shedK` (1 per s), `tRef` (0.012: the
thickness of stiffness 1), `soft` (0.35); the look in `moire.cells.look`: `membLook`, `membDim` (0.35), `membBreak`
(0.5: below this a damaged side breaks into dashes), `membFlicker` (0.3), `membInner` (0.45: the heavy membrane's inner
tube), `membWide` (0.3), `membFlash` (1.5); `BURST_TICKS` (12) in `cell_common.wgsl`. `await moire.membrane.stats()`
compares the fed cells (battery at least 0.3) with the rest and lists how the charge goes with the selectivity.

**The census.** A MEMBRANE line in the entropy panel:

    MEMBRANE  mix 0.34 (heavy 28%) · thickness 0.023 · integrity 0.19 (whole 26%, damaged 121) · bursts 0.50/s · in membranes l 51.6 L 5.04 · bitten l 0.15 L 0.01/s · |selectivity| 0.12

(mean mix and the share of heavy membranes, mean thickness, mean integrity, cells whose membrane has been whole and how
many of those are below half now, bursts per s, linkers in membranes, linkers bitten out per s, mean |selectivity|; on a
phone `MEMBRANE mix 0.34 · intact 0.19 · bursts 0.50/s · |sel| 0.12`). The F overlay adds the switches and knobs, the
heavy and light membranes' mean integrity, the material stiffness, the linkers woven and shed per s and the sparks paid,
the cells with a clear selectivity and how many of them are charged, and the census every 10 s. It is counted on the GPU
in the ledger pass (a snapshot) and the eat pass (counters), 32 numbers × 16 slots behind the charge's part of the ledger
(LEDGER_WORDS grew to 20 224).

**The books.** The membranes' linkers count with the cells' l and L in the atoms' ledger ("in cells"), so the atoms stay
exact: bites move linkers from a membrane into the dish, repair from the stock into a membrane, bursts and deaths from
membranes into the dish (or "gone", as a dead cell's stock, if their channel is not moving that frame), all in whole
counts. Charge: linkers carry none. Energy: the weave is at the free linkers' energy (0), the repair sparks go from the
batteries to heat, a burst's battery becomes heat as at a death.

**How it is computed.** All in the eat pass (`cell_eat.wgsl`), which owns the stock (the cell step is at the
storage-buffer limit): the stock grew from 16 to 32 words per cell (16..21 the l per side, 22..27 the L per side).
*plan* (plain reads) works out each side's integrity, the leak, the hold and the selectivity for the exchange, and the
bites (it reads the dish just outside each side and writes the bitten counts into the membrane's words and into flux
words 13 and 14); *eat* puts the bitten linkers into the dish, repairs, writes `Cell.integ`, the WHOLE mark (Cell.flags
bit 18) and bursts (flags bits 4..7 count the husk's ticks); *split* gives the newborn its share; *dump* and *reset* hand
membranes back; *ledger* counts them. The step (`cell_step.wgsl`) reads the stiffness gene and `integ` for the corners,
counts a husk's ticks and gives its slot away. The drawing reads `integ`, the flags and the genes (`memb_side` finds the
side a pixel's tube belongs to: the nearest side's line, or the side's 60 degrees on an ellipse cell). Struct Fields
grew to 288 bytes (`memb`), the eat uniform to 1376 (`mb0`..`mb4`), the draw uniform to 480, the genome to 44 floats.

**Cost** (Chrome headless, 2000 cells, seed 3, MAX, alternating runs in one session, mean speed reached from 40 to
150 s): the commit before (c8e8a95) ×11.97 and ×11.96, now ×11.33 and ×11.52 (about 4 % slower), now with
`?membrane=0` ×11.56 and ×11.62 (the larger stock and the side loops cost about 3 % even when off). Firefox (headed,
1600 × 1000): ×7.6 (the honeycomb's first half: ×7.2).

## Step C6d: charge per side (dipoles)

The idea (CLAUDE.md, C6d): each of the six sides of a cell holds its own charge, so a cell that takes charged atoms in
through one side gets charged there; an outside field pulls the + end and the - end opposite ways, so cells turn, line
up and stretch along the field, which strains their lattice and changes their field again (a form ↔ field loop, like
step 8's curls). Expected: chains, head-to-tail threads, alternating stripes.

**What it looks like.** In the clean view (default) a polarised cell's tube is tinted toward rose on its + side and
toward ice blue on its - side (the colours of the charge contours), its white-hot centre line unchanged; at a zoom a
thread reads as tubes going rose, blue, rose, blue along it. It is subtle on purpose and shows only where cells are
polarised (below). **Colour by charge** (V, the fourth view; `?view=charge`) makes it plain: a polarised cell is drawn
in two halves split across its dipole, rose toward its + end and blue toward its - end, with a crisp edge, so the
polarised part of the culture becomes a mosaic of rose-and-blue cells whose halves meet head to tail along short
curving lines; unpolarised cells stay grey. With **the machinery** (Shift+4) each polarised cell carries a small arrow
from its - end to its + end (the shaft blue to rose, its length with the dipole's strength). Honestly, to the eye: the
arrows form short runs of 3 to 6 cells head to tail, curved rather than straight, and the runs next to each other often
point the other way (rose beside blue), which is what dipoles do when they cannot all point one way in a packed tissue.
It reads as a fine, mixed mosaic of short strokes, not as long threads. With the interactions off, cells in one gradient
all point the same way (in the spot: every cell rose on one side, blue on the other), which looks MORE ordered to the eye
but is not head to tail; the numbers below tell the two apart.

In the default scene the polarised cells are where the free charged atoms are: at first the spot and the springs' side
of the culture (about a fifth of the cells at 2 minutes), then, as atoms pile up in the dish, more and more of it (three
quarters at 10 minutes). The starving cells in the dark hold almost no charged atoms and stay unpolarised: a side cannot
hold charge the cell does not have. Around an ion test spring (light givers + heavy takers, the C6b test) nearly every
cell nearby is polarised; there the culture loosens into a lace with dark gaps (the side-by-side push), and in the
charge view the rose-and-blue cells swirl round the spring.

**Where the side charges come from** (`cell_eat.wgsl`, plan and eat). `Cell.sideQ[k]` is side k's share of the cell's net
charge (atom-units; the Cell's reserved words 54..59). Its sum is the stock's net charge, always: every tick the eat pass
puts the six shares back on the new net charge, keeping each side's difference from the even share (qNet / 6). So the side
charges are a distribution of charge the stock already holds, never new charge, and a neutral cell can be polarised (+ on
one side, - on the other).
- **Through-flow:** for each charged atom (g, G +1; t, T -1) the plan works out the exchange as if each side traded with
  the dish just outside it (the concentration there, bilinear, against the cell's), less the cell's mean exchange. That
  part only says WHERE the charge came in or went out; z × it goes onto each side. The cell's real exchange (what moves
  between the dish and the stock) is unchanged, so the books are untouched. A side facing more givers than the cell's
  other sides takes + in there; the side facing fewer lets + out. So a cell sitting in a gradient of free charged atoms
  is polarised along it, as far as its + and - flows do not cancel: they cancel exactly in a neutral cloud of atoms that
  pass the membrane alike, and do not where the ion selectivity gene (step C6c) favours one sign, or where a light atom
  (fast through the membrane) meets a heavy one of the other sign (slow), as at the ion test spring.
- **Evening out:** the differences relax toward an even spread at `relax` (0.2 per s: a dipole lasts about 5 s);
- **Cap:** a side's difference from the even share stays within `cap` (3) × the cell's mobile charge (its free givers
  and takers) / 6.

**The dipole.** p = Σ sideQ[k] × (side k's middle − centre) / r (atom-units; per radius, so size does not matter),
saturating: d = p / |p| × tanh(|p| / pHalf), length 0 to 1 (pHalf 0.002). The grid's lean neighbour copy (`CellCore`)
carries d (2 floats, 104 → 112 bytes), worked out once per tick when the grid is built; the six side charges stay in the
cell's own record.

**The field on a dipole** (`cell_step.wgsl`). Two sources: the **neighbours' dipoles**, each adding w (3 (d_j · n) n −
d_j) (n from the neighbour to the cell, w = (contact distance / distance)³, tapered to 0 at `range`, 1.4 × the contact
distance), and the **substrate's charge field** (step C6b), −grad phi across the membrane (the eat pass's six corners),
saturating at `phiHalf` (0.02 phi per R), weight `phiW` (1). In the default scene phi is weak (rms about 0.001), so the
neighbours' dipoles do almost all of it; at the ion test spring phi has a real gradient. What the field does:
- **Turn:** the torque d × E (E saturated, length at most 1) turns the honeycomb (its sides carry the charges; `turn`
  60 rad/s² at full dipole and field, against the contacts' own turning, 40) and turns the charges **within** the cell
  (`inner`, 6 rad/s: the dipole pattern of the side charges rotates; in a packed tissue the hexagon is held by its
  neighbours, so this is how a packed cell lines up). The lattice angle (the cell's key, its identity) is never turned.
- **Polarise:** the field pulls the cell's mobile charge apart along it (a dipole of `polar` × pHalf in a full field
  against the evening out, polar 0.2), so a polarised cell polarises the cells ahead of it and behind it a little.
  Bounded by the cap: it only moves charge the cell holds, so it does nothing in empty cells.
- **Push:** two dipoles attract head to tail and repel side by side (the force between two point dipoles, with the same
  short-range kernel / distance; `push` 0.6 R/s per unit, saturating at `pushSat` 1 R/s). A force like the others: its
  work is booked with theirs.
- **Stretch (the loop):** the stretch target gets `stretch` (0.3) × the traceless part of E ⊗ d: a dipole along the field
  pulls the cell out along it, one across it shears it. The stretched cell's lattice is strained (k = F⁻¹ k0), which
  changes the moiré fields it emits and feels (field A, field B, the leak of step 6): form → field → form.
- **Into phi at the sides:** with the charge field on, a cell puts its charge into rho at its six sides' middles (the
  last side taking the remainder, so exactly its net charge) instead of at its centre, so a polarised cell's dipole is
  in the substrate's field too (`deposit`).

**Numbers.** Measured with `moire.dipole.stats()` (the cells read back): pairs of touching cells both polarised (|d|
above 0.2); **aligned** = the mean cos of the angle between their dipoles; **head-to-tail index** = the mean of (d̂_i ·
n)(d̂_j · n) − ½ d̂_i · d̂_j, which is 0 for random dipoles and also for any uniform alignment (all pointing one way), and
positive when partners sit along their dipoles' axis (head to tail) or side by side pointing opposite ways; a **bond** =
(d̂_i · n)(d̂_j · n) and d̂_i · d̂_j both above 0.5, **threads** = connected runs of 3 or more bonded cells. The control
("chance") is the same cells with the polarised cells' dipoles shuffled among them. Default scene, 2000 cells, MAX,
headless Chrome; "off" = dipole-dipole and the field's turning off (`?dd=0&dfield=0`: the dipoles still form from the
through-flow, but nothing acts on them):

| 10 minutes | polarised (2 / 5 / 10 min) | aligned | head-to-tail index | threads (chance) | cells in threads (chance) | longest (chance) |
|---|---|---|---|---|---|---|
| seed 3, on | 22 % / 45 % / 75 % | −0.03 to 0.00 | **+0.22 to +0.23** | 168 (128) | 1053 (555) | 41 (15) |
| seed 3, off | 21 % / 45 % / 72 % | +0.16 to +0.26 | −0.01 to +0.01 | 144 (131) | 868 (563) | 31 (11) |
| seed 7, on | 22 % / 43 % / 72 % | −0.03 to +0.03 | **+0.21 to +0.23** | 153 (130) | 995 (605) | 36 (21) |
| seed 7, off | 23 % / 46 % / 73 % | +0.24 to +0.27 | +0.01 to +0.02 | 103 (119) | 878 (548) | 72 (20) |

(Ranges over 2, 5, 7.5 and 10 minutes; threads etc. at 10 minutes.) So: without the interactions, neighbours' dipoles
point roughly the same way (they sit in the same gradient: aligned +0.2) and the head-to-tail index is zero; with them
the index is +0.22 all along, the plain alignment goes to zero (the alternating, side-by-side-opposite arrangement), and
there are about twice as many cells in threads as by chance, the longest about 40 cells (off, the cells in threads come
from the plain alignment along a gradient: more than chance too, but the bonds run along the gradient, not head to tail
by choice). Shorter tests (2 minutes, seed
3, the knobs before tuning): field's turning off with the push on, index +0.03; dipole-dipole off, +0.03 to +0.05.
Ion test spring (`?springs=0&chem=0&light=off`, a g + T spring at the culture's middle, 2 minutes): polarised 38 to 40 %;
dipole-dipole off: aligned +0.45 (all pointing out from the spring), index −0.01; on: aligned +0.21 to +0.28, index
+0.17 to +0.19. The loop alone (`?bio=0`, 4 minutes): polarised 39 %; index +0.23 to +0.25 (off: +0.01 to +0.02), threads
90 (47 by chance; off 64, chance 79), cells in threads 471 (198).

Tuning: the default scene's charges were not too weak where there are atoms (most fed cells are polarised), but the
dark half of the culture never polarises, whatever the knobs. Knobs tried at 2 minutes (index): pHalf 0.004 → 0.002
(+0.12 → +0.14; a few more polarised), relax 0.5 → 0.2 (+0.17), inner 2 → 6 with turn 30 → 60 (+0.19), all three
(+0.23), plus push × 3 and stretch 0.45 (+0.21: no gain, and a looser culture), polar 0 to 0.4 (no measurable change:
the cells that could be polarised by their neighbours are mostly polarised already by the flow). The defaults are the
three together with polar 0.2: visible in the charge view and the machinery, subtle in the clean view.

**Switches** (rules panel, group "Charge per side (step C6d)"; panel only, as no keys are left): **dipoles** (the
master: off = every cell's charge spread evenly round it, as before) · **dipole-dipole** · **substrate field on the
sides** · **field turns and stretches cells** (the turning, the polarising and the stretch). Knobs with - and +:
**evening out** (relax), **dipole scale** (pHalf), **turning**, **dipole push**, **dipole range**, **stretch along the
field**. URL: `?dipoles=0`, `?dd=0`, `?dphi=0`, `?dfield=0`. (Off by default since step C12g: `?dipoles=1`.) Console: `moire.dipole.params` (also flow, cap, inner,
polar, pushSat, phiHalf, phiW, deposit), `moire.cells.look.dipTint` (0.6), `.dipArrow` (0.9), `.dipTwoTone` (0.85),
`await moire.dipole.stats()`.

**The census.** A DIPOLES line in the entropy panel:

    DIPOLES  |d| 0.18 · polarised 445 (22%) · neighbours aligned 0.04 · head-to-tail +0.20 · in threads 186 (ends 180) · along the field 0.90

(mean |d|; cells with |d| above 0.2; touching polarised pairs' alignment and head-to-tail index; cells with two or more
head-to-tail bonds, and with one; the mean cos between a polarised cell's dipole and the field it feels). On a phone
the short form. The F overlay adds the switches and knobs, the fields' mean sizes and the stretch, and the numbers every
10 s. It is counted on the GPU by the step on the frame's last tick (Stats.dip, 16 words; the pairs are also counted
while dipole-dipole is off, for comparison).

**The books.** The side charges are a distribution of the stock's net charge, so the atoms' and the charge's books are
unchanged. Checked in a 660 s run at MAX (seed 5) through N (120 s), a wash (Shift+C, 220 s), a resize to 1000 × 700
(300 s), G (400 s), a resize back (480 s) and two new springs (520 s): atoms and charge rounding exactly 0 throughout,
energy rounding between −0.031 and +0.075 while in grew to 8.7 M (as before). The push is a force like contact or field B: its work goes into the energy ledger with the other forces'.

**Decisions.** The torque turns the honeycomb's orientation (theta) and the charges within the cell, never the lattice
angle (the cell's key). With the honeycomb off (ellipse cells) the body cannot turn, only the charges within. The field on
the side charges is the neighbours' dipoles plus phi; field B and the partner A' (moiré fields) do not act on them (they
already move the cells, and through the stretch the dipoles change what B and A' see). Births: a newborn starts with an
even spread (no dipole); a burst cell's side charges go with its stock.

**How it is computed.** Plan (`cell_eat.wgsl`): per charged channel, the concentration just outside each side's middle
(bilinear, 4 reads × 6 sides) and the through-flow; the evening out, the cap. Eat: the sides back on the new net charge;
the deposit into rho at the sides. Grid scatter (`cell_grid.wgsl`): d into the lean copy. Step (`cell_step.wgsl`): own d
from its sides, the neighbours' field and push in the neighbour loop (with the census), torque, polarisation, stretch.
Draw (`cell_draw.wgsl`): d per cell in the vertex shader; the side's tint from `sideQ`. Fields grew to 320 bytes (dip0
.. dip2), Draw to 512 (dip, dip2), Stats to 8576 bytes (dip), CellCore to 112.

**Cost** (headless Chrome, 2000 cells, seed 3, MAX, mean speed from 40 to 150 s, alternating runs): the commit before
(98d3955) ×11.94 and ×11.92, now ×11.70 and ×11.64 (about 2 % slower), now with `?dipoles=0` ×11.97. Firefox (headed,
1600 × 1000): ×7.1 (step C6c: ×7.6).

**Checked.** No WebGPU errors in Chrome (headless, also at phone size 390 × 844, where the panel shows the short line)
and Firefox (headed, 1600 × 1000). The census counts with dipole-dipole off too (for the comparisons). Not bit-repeatable,
so every comparison above is one run each.

## Step C7: pumps and membrane voltage

The user (CLAUDE.md, C7): "active chemical excretion without forcing the behaviour". Every genome now carries two **pump
slots**. A pump slot is three genes: a **substance** (any that spreads: the six atoms, the four fuels, trace; never
sediment), a **direction** (IN or OUT) and a **rate**. Pumping a substance down its gradient is free (it only adds to the
membrane's passive leak); pumping it up its gradient costs the battery, more the steeper the gradient. No rule says what
to pump, which way, or why: "exporter", "thief", "sharer", "poisoner" are only words for watching what selection makes of
the pumps. Charged atoms (givers +1, takers -1) pumped across the membrane build a **membrane voltage**, which makes
pumping more of the same sign the same way dearer, and pays part of its energy back into the battery as it leaks: a
second battery.

**What it looks like.** In the clean view a cell with a pump carries small **notches** on its membrane, like the engines'
parts but on the tube: at the middle of every other side (slot 1 on three alternate sides of the outline, slot 2 on the three
between) a tiny triangle just inside the tube, in the substance's ink (the reactive free atoms' red, the fuels' green, the
linkers' grey-blue, trace silver; the heavier row deeper), pointing IN toward the centre or OUT with its tip on the tube,
its size with the rate; the tube's short segment there takes the same ink. At 2000 cells on a computer screen they read as
small coloured ticks round the rim of a cell; zoom in to see which way they point. Most cells have none (pumps have to earn
their place). A lineage that carries a pump shows as a patch of cells with the same ticks. With **the machinery** (Shift+4)
a cell with a membrane voltage also gets a faint rim just inside its tube, rose for + (it pumped givers in or takers out)
and blue for -, full at a voltage of 0.5.

**What happened** (the default scene, 2000 cells, MAX, Chrome headless on this machine; seeds 3 and 7, 20-minute runs with
the pumps on and with `?pumps=0`, 10-minute runs with other settings; `moire.pumps.stats()` sampled along the way; not
bit-repeatable, so every comparison is one run each, and repeats went different ways). Plainly:
- **Pumps neither die out nor take over.** At the start 17 to 34 % of the cells carry a pump (the founders' lineages that
  got one). Over 20 minutes the share rose to 32 to 36 % (seed 3) and 44 to 58 % (seed 7). Much of what the census lists is
  carried along by lineages that win for other reasons (their engines): with the pumps switched off the genes still drift
  and spread, and the controls show the same kind of list (seed 3 with the pumps off, 10 minutes: "OUT l" in 172 cells with
  batteries of 0.55, though nothing was pumped). So a gene only means something where it differs between on and off.
- **Exporters of light givers in the spot (seed 7).** The clearest case. A founder lineage carries "OUT g" (pumping out the
  light giver g). With the pumps on, in two of three seed-7 runs (one of them with the capacitance at 0.3), its carriers rose
  from about 190 to 270 to 340 cells, two thirds of them in the light, harvest + burn cells, with batteries of 0.33 to 0.49
  against 0.06 to 0.10 for the cells without a pump; in the third run they stayed at about 130 (battery 0.16). With the pumps
  off the same lineage stayed at 120 to 180 cells with batteries of 0.02 to 0.2, and with the pumps on but **not across
  contact** it shrank to 85 cells with empty batteries. So its advantage came through the contact sides: these cells push
  their light givers into their neighbours (everything pushed into neighbours: 2.9 to 4.6 units per s at 15 to 20 minutes,
  against 1.2 to 2.5 pulled), and keep less of the vandal g inside, which degrades rich fuel there. Nobody told them to; the
  neighbours get the g. It shows in the charges: at 20 minutes 534 cells were net negative and 377 net positive (the control:
  311 and 401), as exporting + leaves a cell -. In the clean view they are the cells in the spot with small red ticks round
  their rims (red: the reactive light atoms' ink), pointing out.
- **Fuel taken from neighbours.** Fuel pulled across contact into the pumping cell ran at 0.1 to 0.9 units per s at 10 to 20
  minutes in every run (fuel pushed out into neighbours: 0.02 to 0.3). The carriers of IN Gt and IN gT are mostly harvest +
  burn cells; their advantage is small and comes and goes (seed 7: IN Gt 77 to 206 carriers at batteries 0.12 to 0.30; the
  control 130 to 280 at 0.0 to 0.17).
- **Importers of the heavy taker (seed 7).** "IN T" (pulling in the heavy taker T) rose in two seed-7 runs with the pumps on
  (20 minutes: 88 carriers, battery 0.39 against 0.14 without a pump; 10 minutes without contact: 169 carriers, battery 0.63,
  three quarters in the light) and in no control. T is the scarce half of the heavier fuels (gT, GT); in the C6 runs the visible
  2 pigment died out for lack of it. Whether these cells make gT with it was not measured. In seed 3 IN T carriers were
  common too but unfed (batteries 0.0 to 0.1): riding along.
- **The voltage builds where charge is pumped one way.** With the default capacitance most cells' voltage is near zero
  (mean |V| 0.001 to 0.03); the exporters and importers of charged atoms reach 0.05 to 0.25, and 100 to 160 cells are above
  0.1 when they are common (seed 7). The battery then pays more for the voltage than for the gradients (seed 7 at 20 minutes:
  1.76 energy per s against 1.25, and 0.8 per s came back into the batteries as the voltage leaked). With a capacitance three
  times smaller (0.03) the voltage became the main cost and the light-giver exporters of seed 7 did not rise (215 carriers,
  battery 0.10); with 0.3 it never mattered (|V| 0.001).
- **Small in the books.** All pumping together cost the batteries 0.4 to 3.9 energy per s, against 20 to 30 per s the burners
  put in. The dish's entropy and its rate were 2 to 8 % higher with the pumps on, and slightly fewer cells were above half a
  battery (table).
- **What did not show.** No lineage of "excreters" of light atoms into the dish near the springs (the free sides put 0.07 to
  1.8 units per s into the dish, much of it the seed-7 exporters at the culture's rim); no change in the free light atoms (g at
  20 minutes 69 to 80 with the pumps, 65 to 77 without), so no "great oxidation" from pumping either; no clear change in heavy
  membranes or bursts (heavy membranes, a lineage marker, went either way); the dipoles' head-to-tail order stayed the same
  (+0.20 to +0.21).

Numbers at 20 minutes (the second run with the pumps on in brackets; it had the capacitance at 0.1 too, but the code before the
last fix to contact, and its seed-3 run showed the atoms' rounding at -2 counts from 900 s, the bug since fixed):

| | seed 3 on (repeat) | seed 3 off | seed 7 on (repeat) | seed 7 off |
|---|---|---|---|---|
| cells with an active pump | 32 % (36 %) | (genes only) | 58 % (44 %) | (genes only) |
| top pump genes (share of all cells) | OUT l 7, OUT T 6, IN T 3 % | - | OUT g 13, IN Gt 10, OUT l 7 % (OUT g 7, IN gT 5, IN T 4 %) | - |
| mean battery: a rising gene's carriers / cells without a pump | OUT l 0.62 / 0.24 (OUT l 0.11 / 0.29) | OUT gT 0.54 / 0.30 | OUT g 0.38 / 0.10 (IN T 0.39 / 0.14) | OUT g 0.02 / 0.28 |
| battery paid for pumping (energy / s) | 0.56 (0.39) | 0 | 3.85 (1.05) | 0 |
| moved into the dish / from the dish / across contact (units / s) | 0.22 / 0.16 / 1.43 | 0 | 1.77 / 0.70 / 7.14 | 0 |
| mean \|voltage\|, cells above 0.1 | 0.001, 5 | 0 | 0.025, 154 (0.003, 13) | 0 |
| cells above half a battery | 509 (454) | 537 | 323 (369) | 433 |
| free light atoms g / t | 69 / 71 (73 / 77) | 65 / 66 | 79 / 73 (80 / 81) | 77 / 75 |
| net + / net - cells | 355 / 411 (345 / 507) | 371 / 370 | 377 / 534 (386 / 425) | 401 / 311 |
| entropy (heat out), its rate | 16.0 M, +17.1 k/s (16.2 M, +17.9 k/s) | 15.6 M, +16.5 k/s | 19.2 M, +21.8 k/s (18.9 M, +21.0 k/s) | 18.6 M, +20.3 k/s |
| atoms and charge rounding | 0 | 0 | 0 | 0 |

"OUT l" and "OUT gT" in seed 3 are hitchhikers (they rode on winning lineages in pumps-off runs too). Words for what emerged,
for watching: **exporters** (OUT g in the spot, into their neighbours), **takers of neighbours' fuel** (IN fuel across
contact), **importers of the scarce heavy taker** (IN T).

**Tuning and the defaults.** Costs: base 0.1 and 0.1 per e-fold keep pumping cheap next to the engines (a pump moving 0.3 units
per s up one or two e-folds costs 0.06 to 0.1 per s; the upkeep of a rate-1 slot 0.003 per s), so a weak pump is nearly
neutral and selection acts on what it does more than on its price (other costs were not tried). Capacitance: 0.3, 0.1 and 0.03
per R tried (above); 0.1 chosen, where the voltage matters for the cells that pump one sign hard and not for the rest. The
voltage's leak 0.5 per s, back to the battery 0.5. Founders: a third with one weak pump; mutation as below.

**Where a pump works.** On all six sides of the cell, a sixth of its rate each:
- a side touching a neighbour that touches it back (each cell records the touching neighbour across each of its sides,
  `Cell.nbr`, found by the step from its neighbour loop: the nearest touching cell whose direction is closest to the side's
  middle; two cells that list each other are in **contact**) trades with that neighbour's **stock** (rule "pumps across
  contact"): an IN pump pulls from it, an OUT pump pushes into it;
- a free side trades with the **dish** just outside it (the pixel beyond the side's middle): OUT puts the substance there,
  IN takes it from there.

**How much.** Per s a slot moves rate x the source's amount per cell volume: IN from a free side, the concentration in that
pixel x the cell's area; IN from a neighbour, or OUT, the stock that gives. An inflow is scaled by the room left in the
cell (as the passive exchange), a push into a neighbour by the room left in it. The rate is the gene's, at most `maxRate`
(4 per s; the gene may drift to 6).

**What it costs** (per unit moved, energy units; all of it heat at the cell): with x = ln((c_to + eps) / (c_from + eps)),
the e-folds up the gradient (concentrations in units per R^2, eps 0.01): nothing if x <= 0 (down the gradient); else
`base` (0.1) x min(x / `ramp`, 1) (ramp 0.5: the base cost grows smoothly from equal concentrations) + `grad` (0.1) x
min(x, `lnMax`) (lnMax 5). Plus **upkeep**, `upkeep` (0.003 energy per s) x the slot's rate, as for the engines. For
comparison: burning a unit of the light fuel gt gives 1.5 (1.125 after the burner's heat share), the heavy fuel GT 3.

**The battery decides.** The plan works out what the cell's pumps want this tick and what that costs (the gradients and the
voltage's work, below); if the battery (after this tick's crawl) cannot pay it all, every pump is scaled down to what it
can. A pump the battery cannot pay does not run.

**Membrane voltage** (rule "membrane voltage"). Each cell keeps the charge its own pumps moved across its membrane (+ in;
stock word 14) and the energy stored in it (word 15). The voltage V = that charge / the capacitance (`vCap` 0.1 atom-units
per unit of voltage, x r / R), the energy q^2 / 2C. Moving charge with a pump does work against the voltage: the battery
pays the energy the move adds (so pumping a sign the same way again costs V per unit, growing as V grows; pumping the other
sign, or the other way, lowers the voltage and costs nothing for it). The voltage **leaks back** through the membrane at
`vLeak` (0.5 per s) x the permeability gene / 3 x the damaged membrane's leak (step C6c), so a leaky or bitten membrane cannot
hold a voltage. Whatever the stored energy holds above q^2 / 2C after the leak is freed: as heat, or with the rule **voltage
pays the battery** a share `v2bEff` (0.5) back into the battery (as far as it has room). A cell that pumped charge up a
voltage gets half of the voltage's energy back as it relaxes: a second, leaky battery. Stealing charged atoms from a
neighbour builds a voltage like any other pumping, so it fights itself.
The voltage feeds the charge picture where it is natural: the charge a pump moves enters (or leaves) through the side it
passes, so it goes into that side's charge (step C6d's dipoles), and the atoms it moves into or out of the dish are the
substrate field's charge (step C6b) as always. The voltage is not added to the cell's charge q (that stays its stock's net
charge).

**Switches** (rules panel, group "Pumps (step C7)"; panel only, as no keys are left): **pumps** (the master) · **pumps across
contact** · **membrane voltage** · **voltage pays the battery**. Knobs with - and +: **base cost**, **gradient cost**, **max
rate**, **voltage leak**, **voltage to battery**. URL: `?pumps=0`, `?pumpcontact=0`, `?voltage=0`, `?v2b=0`. Console:
`moire.pumps.params` (also `ramp`, `lnMax`, `eps`, `upkeep`, `vCap`, `contactCap`), `moire.genome.params.pumpJump` (0.04),
the look in `moire.cells.look` (`pumpParts`, `pumpSize` 0.2 of r, `pumpRate` 1.5, `pumpTint` 0.7, `voltRim` 0.7, `voltFull`
0.5), `await moire.pumps.stats()` (per pump gene: carriers, their mean battery, |voltage|, how many in the light, fuel and
free light atoms inside).

**Genes, founders and mutation.** `Bio.pump` (the genome grew from 44 to 48 floats): two codes (channel + 16 x direction)
and two rates. About a third of the founders get one weak pump (rate 0.1 to 0.5) of a random substance and direction, the
rest none; they come from their own random stream (`?seed=` keeps every other gene as it was). At each birth: rates x
e^(0.1 g) (an empty slot stays empty), and with chance `pumpJump` (0.04 per birth) one slot jumps: to another substance (40 %;
an empty slot starts up at 0.1 to 0.5), to the other direction (30 %), or it empties (30 %).

**The census.** A PUMPS line in the entropy panel:

    PUMPS  active 30% (top OUT T 9%, IN L 3%, IN T 3%) · |voltage| 0.00 (4 cells > 0.1) · paid 0.45/s · moved to dish 0.11/s, from dish 0.32/s, across contact 1.36/s

(cells with a slot at rate 0.05 or more; the three commonest pump genes and their share of the cells; mean |voltage| and
the cells above 0.1; battery energy paid for pumping per s (gradients, voltage, upkeep); substance units moved per s into
and out of the dish and across contact). On a phone `PUMPS 30% · OUT T 9% IN L 3% · |V| 0.00 · paid 0.45/s`. The F overlay
adds the switches and knobs, the carriers' mean battery against the others', the fed cells (battery at least 0.3) with a
pump, every gene with its carriers (and how many of them are fed), the flows per s by class (light atoms, heavy atoms,
linkers, fuel, trace) into the dish, out of it, pulled from neighbours and pushed into them, the energy paid and freed, and
the numbers every 10 s.

**The books.** Matter is only moved, in whole counts. Race-free and exact across contact: only the pumping cell's plan writes
its requests (flux words 16..29: per side two signed 16-bit counts, one per slot); its eat applies them to its own stock,
and the neighbour's eat reads the same words and applies the reverse to its own. A request may take at most 1/24 of the
source stock (whole counts) per side, slot and tick, so 6 sides x 2 slots x (pulled + pushed) can never take a stock below
zero; the requests and the cap are worked out from the stocks as they are when the plan runs, and both cells apply them
before anything else changes the stocks. (The first version rounded each request at random before capping it, and a stock
of a few counts could go one count below zero: the atoms' rounding showed -1 count, the charge's +1, in a 10-minute run.)
Energy: battery -> heat (gradients, upkeep), battery -> the voltage's store -> heat or battery; the voltage's store counts
with the batteries in "stored". Checked: a 660 s run at MAX (seed 5) through N (120 s), a wash (Shift+C, 220 s), a resize
(300 s), G (400 s), a resize back (480 s) and a new spring (520 s): atoms and charge rounding exactly 0 throughout, energy
rounding between -0.062 and +0.007 while in grew to 9.6 M; the final 20-minute runs of seeds 3 and 7: atoms and charge 0,
energy -0.005 to +0.082 (in 16 to 19 M).

**How it is computed.** Plan (`cell_eat.wgsl`, plain reads): per slot and side, the source and destination amounts and
concentrations (the neighbour's stock and radius, or the pixel outside the side), the wanted counts and their cost, the
voltage's work, the battery's scaling, the rounding; the charge into the side's through-flow (C6d); the requests into flux.
Eat: right after the crawl, the own requests, the neighbours' requests on this cell (reversed), the takes and adds at the
free sides, the payment, the voltage (work, leak, release); deaths, bursts and new cultures hand the voltage's energy back as
heat with the battery, a birth splits it. Step (`cell_step.wgsl`): the touching neighbour across each side, in vectors in the
neighbour loop (only while pumping across contact is on; the Cell record grew from 240 to 256 bytes: `nbr`, 16 bits per side,
and `volt`). Ledger: the census (64 numbers) and 32 counters (`LG_PU`; LEDGER_WORDS 21 760). Draw: the notches from the
genome, each side's middle from the vertex shader.

**Cost** (headless Chrome, 2000 cells, seed 3, MAX, mean speed reached from 40 to 150 s, alternating runs in one session): the
commit before (1555e51) ×11.81 and ×11.72, now ×11.20 and ×11.19 (about 5 % slower), now with `?pumps=0` ×11.43 and ×11.42.
A lesson: the first version picked a pump slot in the mutation by a number (`b.pump[k]`) and a substance from a constant
array, and the whole step ran a quarter slower on Direct3D (×9.1), even with the pumps off; written with whole vectors and
selects it costs nothing measurable. Firefox (headed, 1600 × 1000) and Chrome at phone size (390 × 844: the short PUMPS line
fits, the rules panel shows the new group with its touch buttons) ran without errors.

## Step C7b: catalysts

The cells' engines are already their catalysts (enzymes); out in the dish only trace lowered the sparks (step C4). Two
more rules, both **derived** (nothing is set per substance), each its own switch:
- **Crystal seeding**: sediment lowers the spark of its **own** formation. Light linker chains (ll) make l + l → ll start
  more easily where ll already lies, heavy chains (LL) do the same for L + L → LL: crust grows on crust.
- **Trace as cofactor**: an engine runs faster the more trace the cell holds, down to a floor without any. Trace was meant
  to become a scarce vitamin.

**Crystal seeding, how it works.** The spark of a chain's formation x max(`floor`, 1 / (1 + s / `s0`)), where s is the
sediment of that same kind already there: the pixel's own, or the mean of its 4 neighbours' if that is more (so a crust
also grows at its edge, into the next pixel). The neighbours are read from the copy the tick's spreading started from
(last tick's sediment), so no pixel reads what another one is writing. **In the open only**: inside a cell there is never
any sediment to seed on (what forms there is expelled at once, step C5), so the same rule would do nothing there. Defaults:
`s0` 0.05 per R² (a thin crust already halves the spark), `floor` 0.1.

**What it looks like, honestly.** Crusts did **not** become travelling fronts or spots. What seeding does:
- **Crusts start where they never would have.** In cool light unseeded chains hardly ever form (the spark's factor is
  e^-6 or less), so the linkers a spring drips just spread out as a faint free haze. With seeding, the first few chains at
  the spring's centre lower the spark for the next ones and a crust takes off there. The clearest case: the substrate alone
  in a dim full field (light power 10 instead of 33, no day cycle, the temperature 1.3 to 1.7 per R², the cells not
  eating), a light and a heavy spring dropped side by side. After 300 s, seeded: a flat warm-grey disc of crust with a
  lighter core at the light spring (ll 38 units, 133 crust pixels), most free linkers used up (29 left); unseeded: no crust
  at the light spring at all, only the haze (ll 6.7, 31 crust pixels, all of them at the heavy spring; 63 free linkers).
  The heavy spring has its crust either way (its trace lowers the spark already). Pictures: `shots/c7b/dimcrust_cr1_t300.png`
  and `shots/c7b/dimcrust_cr0_t300.png` (not in the repository).
- **In the warm spot it changes little.** There the spark is small anyway (seeding takes its factor from 0.17 to at most
  0.64), and chains form at the springs' centres, where the linkers are dense, with or without it.
- **Crusts get a little more compact.** Seeded crust pulls the linkers onto itself, so less crust forms elsewhere: in the
  default scene at 20 minutes 576 and 621 crust pixels in 2 to 3 patches (seeds 3 and 7) against 649 and 708 in 3 to 5
  patches without, about the same amount of sediment (ll 202 to 209 against 192 to 202), fewer free linkers (29 to 32
  against 38 to 41).
- **In the cold dark dish nothing happens either way**: outside the light the dish is at about 0.1 per R², and even the
  seeded spark (a tenth of itself) leaves a factor of e^-8.
- **No balance of growth and cracking** showed: hard light cracks crust in the spot, and seeding makes the freed linkers
  chain again on the same crust, so the crust stays where it is.

Why no fronts: forming a chain needs **two** free linkers to meet, so its rate goes with the linkers' concentration
squared. Seeding takes away the spark's brake, never that one. Away from the springs the free linkers are thin (0.02 to
0.05 per R²), so a crust's edge eats them at about one count a second and creeps forward by roughly a pixel in five
minutes. Stronger seeding did not change it: substrate alone in the warm spot, s0 0.2 / floor 0.25, s0 0.05 / 0.1 and s0
0.01 / 0.02 gave 166, 172 and 181 crust pixels at 220 to 320 s, against 148 without. Fronts would need linker-rich water
(many light springs, springs that never dry up) or a rule where a single linker joins an existing chain (first order in
the linker), which is a different rule than "sediment lowers its spark"; not built.

**Trace as cofactor, how it works.** Every engine slot's rate x (`f0` + (1 - `f0`) x tr / (tr + `tHalf`)), tr the cell's
trace per R² of its area (`cell_eat.wgsl`). For a harvester the pigment still catches the same photons (its amount is the
gene); the engine can use only that share of them, the rest become heat, like photons with nothing to work on. Storers,
burners, swaps and sediment engines simply run at the scaled rate. Upkeep is still paid on the gene's rate. The C5 burner
("everyone burns") is not an engine of the genome and is not scaled. Defaults: `f0` 0.35, `tHalf` 0.002 per R² (a cell of
3 R² holding 0.006 units of trace, 25 counts, runs half way between). Measured: trace hardly passes a membrane (its
permeability is a twenty-fifth of the light atoms'), all the dish's trace comes from the heavy spring (4 % of its drip), and
over 20 minutes the cells together hold about 19 units of it, spread over 290 to 360 of the 2000 cells.

**What happened** (the default scene, 2000 cells, MAX, seeds 3 and 7, 20 minutes with both rules on and with
`?crystal=0&cofactor=0`; not bit-repeatable, one run each):
- **The engines ran at 37 to 46 % of full speed on average** (rising slowly as trace spreads into the cells), the cells
  with a battery of 0.3 or more at 41 to 73 %: the fed cells are the trace holders, so trace matters where it can.
- **It cost the culture energy in seed 3, little in seed 7**: mean battery 0.17 against 0.24 (seed 3) and 0.17 against
  0.17 (seed 7); cells above half a battery 317 against 503, and 319 against 334. The strategies hardly moved (harvest +
  burn 66 to 67 % either way); in seed 7 fewer "other" cells (5 against 10 %). Tuning: with f0 0.5 the engines ran at 51 to
  55 % and the culture stayed nearer the control; with f0 0.25 at 28 to 32 %, and the cells above half a battery fell to 66
  to 155 (of 2000) at 400 to 550 s: too hard.
- **Trace did not become a hoarded vitamin.** The trace inside the cells was the same with and without the rule (19.1 and
  18.9 units against 18.8 and 21.6 at 20 minutes); cells carrying an active "IN trace" pump numbered 11 to 33 with the rule
  against 7 to 34 without, came and went in both, and their batteries were empty (0.00 to 0.08). Pumping trace in is
  pumping up a steep gradient from water that holds very little of it near most cells, so the price is high and the gain
  small. Nothing rose.

| at about 20 minutes | seed 3 on | seed 3 off | seed 7 on | seed 7 off |
|---|---|---|---|---|
| crust pixels (patches) | 576 (2) | 649 (5) | 621 (3) | 708 (3) |
| sediment ll / LL in the dish | 202 / 224 | 192 / 215 | 209 / 222 | 202 / 215 |
| free light linkers l | 32 | 41 | 29 | 38 |
| engines' speed: all / fed cells | 46 % / 73 % | (100 %) | 46 % / 67 % | (100 %) |
| trace in cells / in the dish | 19.1 / 38.4 | 18.8 / 38.7 | 18.9 / 38.7 | 21.6 / 35.9 |
| cells holding ≥ tHalf of trace | 355 | 361 | 325 | 285 |
| IN-trace pump carriers (battery) | 24 (0.08) | 11 (0.10) | 26 (0.00) | 15 (0.06) |
| mean battery, cells above half | 0.17, 317 | 0.24, 503 | 0.17, 319 | 0.17, 334 |
| strategies h / b / h+b / o (%) | 7 / 23 / 67 / 3 | 11 / 19 / 69 / 1 | 9 / 20 / 66 / 5 | 8 / 16 / 66 / 10 |
| entropy (heat out) | 15.0 M | 16.3 M | 18.1 M | 18.7 M |

**The look.** Nothing new is drawn: crusts are drawn as before (flat warm-grey patches with a lighter core and hard edges,
the clean view's solid crusts). Under the culture they are hidden by the cells, as before; a seeded crust in the open looks
like the spring crusts of C4, a disc at the spring.

**Switches** (rules panel, group "Catalysts (step C7b)"; panel only, no keys are left): **crystal seeding** · **trace as
cofactor**. Knobs with - and +: **seeding scale** (`s0`), **spark floor** (`floor`), **speed without trace** (`f0`),
**trace half** (`tHalf`). URL: `?crystal=0`, `?cofactor=0`. Console: `moire.catalysts.params`, `await
moire.catalysts.stats()` (the crusts as patches, from the grid: crust pixels at the drawing's sedStep, patches, the largest,
edge pixels, the ll and LL in crust).

**The census.** A CATALYSTS line in the entropy panel:

    CATALYSTS  crust ll 56.8 LL 62.5 · engines at 36% (in the light 37%, fed cells 35%) · trace in cells 0.30, in the dish 15.9 · cells with trace ≥ half 16 · IN-trace pumps 6 (battery 0.00 vs 0.02)

(seed 3, early in a run: crust in the dish, the engines' mean speed, the trace inside and outside the cells, the cells
holding at least tHalf, the IN-trace pump carriers and their battery against all cells'; on a phone
`CATALYSTS ll 40.0 LL 46.2 · engines 36% · trace 0.33`). The F overlay adds the knobs, the trace inside per
cell, the carriers' trace, the last crust stats and the numbers every 10 s. Counted on the GPU in the eat pass's ledger
dispatch (LG_CAT, 16 numbers x 16 slots; LEDGER_WORDS 22 016), read back with the energy ledger.

**The books.** Nothing new moves: a spark is a rate, and the cofactor only changes how many events run, so the atoms, the
charge and the energy stay exact as before. Checked: 660 s at MAX (seed 5) through N (120 s), a wash (220 s), a resize
(300 s), G (400 s), a resize back (480 s) and new springs (520 s): atoms and charge rounding exactly 0, energy rounding
between -0.033 and +0.069 while in grew to 8.7 M.

**How it is computed.** Seeding: `react` in `matter.wgsl`, for the "form" reactions only (and only where the pixel holds
linkers); the numbers travel in struct ChemP's new `cry` (its reactions now start at byte 112). Cofactor: the engine loop
in `cell_eat.wgsl` (`cofactor()`), the numbers in struct EatP's new `cat` (1440 bytes). Census: the eat pass's ledger
dispatch.

**Cost** (headless Chrome, 2000 cells, seed 3, MAX, mean speed reached from 40 to 150 s, alternating runs): the commit
before (cf967bc) ×11.29 and ×11.33, with C7b ×11.07 and ×11.15 (about 1.5 % slower). Firefox (headed) and Chrome at phone
size (390 × 844) ran without errors; the phone's panel line fits, the rules panel shows the new group with its buttons.

## Step C8: hard light mutates

Where a cell's body catches **hard** light (the top band of the light, `src/light.js`), it keeps a **dose**: the hard
light energy it caught, fading as the cell repairs it. When the cell divides into a freed slot (turnover), its daughter's
genome is copied with more mutation, in proportion to the parent's dose. Nothing says "mutate in the spot": the rate
follows the hard light absorbed, so it is high under the spotlight at noon, low at night, and nothing in the dark.

**What it looks like** (colour by lineage, key V, `?view=1`; the default scene, 2000 cells, MAX). With colour by
lineage, a cell's hue is its key angle, which drifts a little at every copy, so a lineage is a patch of one hue.
- **Mutation on (the default) and hard light mutating**: outside the spot the culture is a quilt of flat patches of one
  colour each, as before; inside the spot the patches break up into **confetti**: neighbouring cells in all hues, pink
  next to green next to sky blue, a fine mosaic with no patch more than a few cells across. Without the rule
  (`?hardmut=0`) the spot is held by a few large patches (in seed 3 a broad green and a pink one) like the rest of the
  culture. Pictures: `shots/c8/s3_hardmut_on_t1200.png` and `shots/c8/s3_hardmut_off_t1200.png` (not in the repository).
- **Mutation itself off (key M) and hard light mutating**: then only the hard light mutates, and the difference is stark.
  After 15 minutes the dark part of the culture has coarsened into a few large flat patches (mostly one deep rose, with
  smaller teal, blue and green ones: lineages stay pure and the winners spread), while the spot is a bright confetti of
  every hue. With mutation off and the rule off too, the spot is taken by **one** cyan clone, a single flat patch.
  Pictures: `shots/c8/m0_on_t900.png` and `shots/c8/m0_off_t900.png`.

**How much** (the census line, below): in the spot at noon a cell's dose is 45 to 60 energy units, so its daughters
mutate 3 to 4.7 times as much (gain 0.05: x (1 + 0.05 x dose)); at night 12 to 15 (x 1.6 to 1.8); in the dark 0.1 to 1.7.
About 29 to 44 % of all births come from "lit" parents (a dose of at least 1). Engine and pump slot jumps per birth:
0.08 (night) to 0.30 (noon) from lit parents against 0.04 to 0.09 from the others.

**Diversity, measured** (`moire.hardlight.stats()`: for every pair of touching cells, both in the light or both in the
dark, the difference of their key angles in degrees, on the key's 60-degree circle, and how often their engine sets
differ; seeds 3 and 7, 20 minutes, sampled every 60 s; the numbers at about 1140 s and, in brackets, their range from
120 s on):

| | seed 3 on | seed 3 off | seed 7 on | seed 7 off |
|---|---|---|---|---|
| neighbours' key difference, light / dark | 10.8° / 6.1° (9.0 to 12.0 / 5.9 to 7.4) | 6.3° / 5.5° (5.7 to 7.2 / 5.5 to 7.1) | 10.4° / 6.4° (9.3 to 12.0 / 6.4 to 8.2) | 5.6° / 7.0° (5.6 to 8.4 / 6.2 to 7.7) |
| neighbours with different engine sets, light / dark | 61 % / 53 % (58 to 72 / 44 to 53) | 27 % / 46 % (27 to 45 / 39 to 47) | 68 % / 55 % (61 to 74 / 47 to 57) | 32 % / 55 % (27 to 46 / 45 to 55) |
| dose, light / dark (energy units; day and night) | 12 to 69 / 0.1 to 1.7 | - | 13 to 68 / 0.2 to 1.6 | - |
| slot jumps per birth, lit parents / others | 0.08 to 0.30 / 0.04 to 0.08 | - / 0.04 to 0.08 | 0.08 to 0.30 / 0.05 to 0.09 | - / 0.05 to 0.09 |
| cells above half a battery | 298 | 366 | 248 | 310 |
| strategies h / b / h+b / o (%) | 5 / 29 / 63 / 4 | 6 / 22 / 71 / 2 | 6 / 22 / 69 / 3 | 12 / 12 / 73 / 3 |
| entropy (heat out) | 16.3 M | 14.9 M | 17.0 M | 17.5 M |

And with mutation (key M) off, seed 3, 15 minutes: key difference light / dark 9.5° / 2.8° with the rule against 2.7° / 2.0°
without; engine sets differ 53 % / 21 % against 17 % / 11 %; the dark's key difference fell steadily from 6.9° to 2.8° (the
lineages purifying) while the spot's stayed at 7.5 to 9.5°.

So: the rule does what it should, plainly. It also has a price: the extra mutation keeps breaking the best engine sets in
the light (harvest + burn 63 to 69 % of the cells against 71 to 73 % without, fewer cells above half a battery: 298 and
248 against 366 and 310). No lineage evolved a shield: hard pigments, which would shade the body (below), did not rise.

**How it works.**
- **The dose** lives in Cell.flags (bits 19..31, 16 counts per energy unit, at most 512 units). Every tick the eat pass
  (`cell_eat.wgsl`) works out the hard light falling on the cell (the band's power x `light_factor` at its centre x its
  area), shares it by optical depth between the medium, the cell's body and any hard-band pigment the cell carries (as the
  pigments share their catch), and adds the **body's** share; then a share 1 - e^(-dt / `repair`) of the dose is repaired.
  A hard pigment takes its share first, so it would shade the body a little: a sunscreen, if one evolves (no rule asks
  for it). The dose is only a record: the light was already caught and became heat (C2), the books do not change.
- **At a birth** the step (`cell_step.wgsl`) reads the parent's dose from the neighbour grid's copy of its flags and
  mutates the copy with every mutation size and chance (the small steps, the gene jumps, the engine and pump slot jumps)
  x (1 + `gain` x dose), at most x `maxFactor`. With mutation off (key M) only the extra part (`gain` x dose) mutates, so
  in the dark a lineage then stays exactly pure. A newborn starts with no dose.
- Defaults: `gain` 0.05 per energy unit, `maxFactor` 10, `repair` 20 s (a cell lives about 40 s between turnovers).

**Switch and knobs** (rules panel, group "Hard light (step C8)"; panel only): **hard light mutates**; knobs with - and +:
**mutation per dose** (`gain`), **largest factor** (`maxFactor`), **repair time** (`repair`). URL: `?hardmut=0`. Console:
`moire.hardlight.params`, `await moire.hardlight.stats()` (touching neighbours' key difference and engine sets, light and
dark, and the mean dose).

**The census.** A HARD LIGHT line in the entropy panel:

    HARD LIGHT  dose in the light 54.9, in the dark 0.74 · births from lit parents 33% mutating ×3.8 (all ×1.93) · slot jumps per birth: lit 0.186, others 0.059 (5.64/s)

(the cells' mean dose in the light and in the dark; the share of births from parents with a dose of 1 or more and their
mutation factor, and all births'; engine and pump slot jumps per birth and per s; after a `stats()` also the neighbours'
key difference; on a phone `HARD LIGHT dose 37 / 1.3 · lit births ×2.7 · jumps 1.99/s`). With mutation off the factor
shown is only the extra part (so it can be below 1 at night). The F overlay adds the knobs, the cells whose daughters would
mutate at least 1.5 times as much, the births per s, the last `stats()` and the numbers every 10 s. Counted on the GPU: the
dose snapshot in the eat pass's ledger dispatch, the births in the step (LG_HL, 16 numbers x 16 slots; LEDGER_WORDS
22 272), read back with the energy ledger.

**Checked.** 660 s at MAX (seed 5) through N (120 s), a wash (220 s), a resize (300 s), G (400 s), a resize back (480 s)
and new springs (520 s): atoms and charge rounding exactly 0, energy rounding between -0.006 and +0.10 while in grew to
8.7 M; the four 20-minute runs: atoms and charge 0, energy -0.056 to +0.103. **Cost** (headless Chrome, 2000 cells, seed 3,
MAX, from 40 to 150 s, alternating): before (C7b) ×11.01 and ×11.04, with C8 ×11.19 and ×11.24 (no cost beyond the noise).
Firefox (headed) and Chrome at phone size (390 × 844) ran without errors; the phone's line fits, the rules panel shows the
new group with its buttons. Nothing new is drawn.

## Step C9: division and death with a changing count

Until now the number of cells never changed: when a cell died, a touching neighbour divided into its place at once
(turnover). Now cells **divide** when their battery can pay for a daughter and **die for good** when they starve, overheat
or burst, so the number of cells rises and falls with the energy the dish catches. The old turnover stays as a switch.

**What it looks like** (the default scene, 2000 cells, MAX, seeds 3 and 7).
- **The dark clears out.** In the first minute nothing seems to change, except that the cells far from the spot dim and then
  slowly fade out (a starving cell's tube fades as its starvation time runs down). Between about 80 and 120 s they die in a
  wave from the far side: whole tracts of the old blob go dark, a few small islands of fading cells last a little longer, and
  dust (the dead cells' atoms) is left where they were. By the first night (150 s) only a colony **in the spotlight** is
  left, 400 to 520 cells, most of them (86 % in seed 3) in the light. Pictures: `shots/c9/s3_div_t60.png`, `shots/c9/s3_dark_t120.png`
  (the fading, in darkness) (screenshots are not in the repository).
- **The colony grows outward from the light.** With the morning it fills up: cells divide at its edge (a dividing pair
  flashes white-hot for half a second, then two small cells grow back to full size, side by side), it spreads past the rim
  of the spot into the dark on the side of the old culture, and by 5 to 10 minutes it holds 1000 to 1300 cells, about two
  thirds of them in the light. It stays one patch (1 to 5 patches of 3 or more cells, the largest holding 97 % of them).
  Inside it the tissue is packed and nobody divides ("crowded"); births happen along the edge and in the holes deaths leave.
  Pictures: `shots/c9/s3_div_t600.png`, `shots/c9/zoom_flash_t270.png` (a close look: honeycomb tissue, white pairs that
  have just divided).
- **The count breathes with the day** and then slowly settles. Births run at 15 to 30 per s around noon and 5 to 10 at
  night; the count rises by day and stalls or falls at night (the COUNT sparkline in the panel shows the waves), peaks at
  1240 to 1310 at about 10 minutes, and then falls slowly to 650 to 750 at 20 minutes: the springs dried up after
  4 minutes, and the colony shrinks toward what the spot can feed (in turnover the same dish holds about 300 to 400 cells
  above half a battery). It never died out in the default scene.
- **Full field** (`?light=full`): the whole culture is lit, so after the same first collapse (to 435 to 510 at the first
  night: the far cells had no fuel yet) it grows outward in every direction, a ragged round colony that by 20 minutes covers
  most of the dish's height, 3700 to 3800 cells. With `?cap=2000` it fills its capacity at about 9 minutes and stays at
  exactly 2000: births equal deaths (8 per s), about 1200 cells are ready to divide and find no free slot (170 tries per s):
  turnover again, but chosen by the energy. Pictures: `shots/c9/s3_full_t1200.png`.
- **Darkness** (`?light=off`): no light, no fuel made, so the culture dies out: down to 380 cells in 41 small patches at
  2 minutes, all gone by 4 minutes. The springs only drip atoms, which nobody can eat without light. (A valid outcome: a
  dish without an energy source cannot keep cells.)
- **800 cells** (bigger cells, R from the starting number): the same story at a smaller scale, peaking at 750 at 6 minutes;
  here bursts dominate the deaths (8 to 13 per s: the free light atoms the burners release bite the light membranes) and
  the colony shrinks to about 225 by 20 minutes. Picture: `shots/c9/s3_800_t600.png`.

**Numbers** (the panel's DIVISION and ENTROPY numbers; cells alive at a time; entropy = heat out, M = millions; one run
each, not bit-repeatable; the capacity is 6000 unless noted):

| run | 2 min | 2.5 min (night) | 5 min | 10 min | 15 min | 20 min | entropy at 20 min | entropy rate at 20 min (/s) |
|---|---|---|---|---|---|---|---|---|
| seed 3, division (default) | 805 | 490 | 1122 | 1298 | 955 | 677 | 15.4 M | 13.5 k |
| seed 7, division | 619 | 403 | 888 | 1242 | 974 | 749 | 15.4 M | 14.1 k |
| seed 3, turnover (`?divide=0`) | 2000 | 2000 | 2000 | 2000 | 2000 | 2000 | 17.1 M | 18.7 k |
| seed 7, turnover | 2000 | 2000 | 2000 | 2000 | 2000 | 2000 | 18.8 M | 22.0 k |
| seed 3, full field | 774 | 435 | 1319 | 2539 | 3276 | 3683 | 56.0 M | 61.6 k |
| seed 3, full field, `?cap=2000` | 838 | 510 | 1267 | 2000 | 2000 | 2000 | 49.3 M | 47.9 k |
| seed 3, darkness | 382 | 44 | 0 (from 4 min) | 0 | 0 | 0 | 1.77 M | 1.2 k (warmth only) |
| seed 3, 800 cells (capacity 2400) | 434 | 484 | 641 | 484 | 278 | 224 | 17.4 M | 12.7 k |
| seed 3, `?cap=2000` | 805 | 517 | 995 | 1501 | 862 | 496 | 16.5 M | 12.8 k |
| seed 3, `?cap=10000` | 729 | 501 | 1271 | 1470 | 998 | 772 | 15.7 M | 14.7 k |

Deaths by cause, seed 3 division, per s (around noon / at night): starved 1 to 5 / 3 to 5, heat 0 to 3.4 (only around
noon) / 0, burst 3 to 9 / 0.3 to 1, age 3 to 6. In the spot scene the capacity never mattered (the count stays far below it:
`?cap=2000` and `?cap=10000` differ from the default only by the runs' noise). The **entropy** is a little lower with
division (15.4 M against 17.1 and 18.8 M with turnover, 20 minutes): fewer cells crawl, and the cells that are left are the
fed ones (22 to 25 % of them above half a battery at 20 minutes against 16 % in turnover). With the whole dish lit the
entropy is three to four times as high: the cells catch more light and burn more fuel; the culture's size follows. Atoms
and charge rounding stayed exactly 0 in every run, the energy rounding between −0.07 and +0.21 (in up to 56 M).

**How it works.**
- **Capacity and free slots.** The cells' buffers have a fixed number of slots: `?cap=N`, by default 3 times the starting
  number (6000 for 2000 cells; with `?divide=0` the starting number itself, as a fixed count needs no room). A slot is a
  cell while its flags have ALIVE. Each tick the neighbour grid's counting sort puts every dead slot into one more bucket
  after the last grid cell (`cell_grid.wgsl`), so the sorted list holds the live cells first (`starts[gw gh]` of them) and
  then the **free slots**. A dividing cell takes the next free slot with an atomic counter (`Stats.claim`, cleared before
  each tick); when none is left, it waits. No read-back and no stall: everything stays on the GPU. Every pass skips the
  free slots: the step runs over the live part of the sorted list only, the eat, census, ledger and heat passes check
  ALIVE, the drawing emits nothing for them, and the field draws nothing (their beat has no strength).
- **Division** (in the step, `cell_step.wgsl`): a cell may divide when its battery holds at least `divAt` (0.6) of its
  capacity, it has grown back to `minSize` (0.9) of its full size, and it is not **crowded**: the sum of its overlaps with
  its neighbours (each as a share of the contact distance) is at most `crowd` (0.6). Packed tissue has no room, so only
  the edge and the holes divide. A cell that may divides at a chance of `rate` (0.5) per s. Its daughter goes into the free
  slot, the two side by side along the mother's long axis (her stretch's direction, either end; at random when she is
  round), each `apart` (0.4) of her radius from where she was, both at `split` (0.71: about half her area each) of her
  radius, growing back to full size. The daughter's genome is a copy with mutation (`daughter_genome`, shared with the
  turnover, including step C8's hard light dose), her membrane and battery come from the split below, and she starts at
  rest (no motion energy is made).
- **The cost and the split** (in the eat pass, `cell_eat.wgsl` split): the division's **cost**, `cost` (0.4 energy units,
  a tenth of a full battery), leaves the mother's battery as heat where she is; then her stock, battery, membrane voltage and
  membrane linkers are **split** in half between the two, in whole counts (matter exact, energy exact to the count).
- **Death** (in the step): a cell dies for good when it **starved** (its battery below `starveAt`, 3 %, for `starveTime`,
  30 s; it fades out meanwhile), of **heat** damage (step C5's rule), when it **burst** (step C6c, after its flash), or by
  a small background **age** rate (`age`, 0.002 per s, times the turnover's "unhappy" factor for a cell that recognises
  none of its neighbours: so a cell lives a few minutes at most even when fed, and the colony keeps changing). The eat pass
  hands its stock and membrane back to the dish where it died and its battery (and voltage's energy) as heat, as at any
  death; its motion becomes heat too; its slot is free from the next tick.
- **Turnover** (`?divide=0`, or the switch): exactly as before, a fixed count. Both modes run only while the life cycle
  (key T, until now "turnover") is on. Switching at runtime is safe: from division to turnover the count stays where it is
  (free slots stay free), and back.
- **The look:** both cells of a division flash: their tubes go white-hot and brighter for `look.flashTime` (0.5 s), fading
  fast (`moire.division.look.flash`, 1.2); a starving cell fades out as its starvation time runs down (to 15 % at the end,
  `look.fade` 0.85) and then is gone; a birth drops a small bump into the ripples, a death a dip (as the old reference did).
  Kept subtle: at most a few dozen flashes per s, each half a second, over a colony of a thousand.

**Defaults and why.** Division is the default: it looks right (the culture finds its light and grows from it, the dark
clears out) and it stayed alive for 20 minutes in every lit run. The first versions of the numbers were the ones tested;
nothing needed a hand rule to keep the count up. The collapse in the first two minutes is real: the starting blob of 2000
holds far more cells than the spot can feed (in turnover 93 % of them had an empty battery at 2 minutes).

**Switch and knobs** (rules panel, group "Division (step C9)"; panel only, no keys are free): **division (changing count)**
(off: the old turnover); knobs with - and +: **division threshold** (`divAt`), **division cost** (`cost`), **starvation
time** (`starveTime`), **crowding limit** (`crowd`), **background deaths** (`age`). Key **T** is now "life cycle" (births
and deaths at all, in either mode). URL: `?divide=0`, `?cap=N`, `?divat=`, `?divcost=`, `?starve=` (the starvation time),
`?crowd=`, `?age=`. Console: `moire.division.params` (also `rate`, `minSize`, `split`, `apart`, `starveAt`),
`moire.division.look`, `await moire.division.stats()` (the live cells: how many, the share in the light, mean battery,
the culture's centre and spread, and its patches of touching cells: how many, the largest, the share in patches of 20 or
more).

**The census.** A DIVISION line and a COUNT line in the entropy panel:

    DIVISION  cells 1298 of 6000 · births 12.8/s · deaths 13.1/s: starved 4.8, heat 0.0, burst 3.4, age 4.9 · ready 428 (crowded 406) · starving 144
    COUNT  ▅▅▅▆▆▆▇▇▇▇▇█████▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇  last 2.9 min, 1239 to 1310

(cells alive and the capacity; births and deaths per s over the last 10 s, the deaths by cause; the cells ready to divide
now, and of them those too crowded; the cells starving; "no free slot" when the capacity is full. COUNT: the number alive
every 5 s, the last 3 minutes, as block characters scaled from 0 to the largest; on a phone the line is
`DIVISION 716/2400 · +0.7 −2.3/s ▅▆▆▇…` with 16 samples). With turnover it says `DIVISION off: turnover keeps the count at
2000 cells (births = deaths 44.0/s)`. The F overlay adds the knobs, the totals per cause, the energy the divisions' cost
turned into heat, the last `stats()` and the count every minute. The cells' line in the overlay now reads "cells 1298 alive
of 6000 slots (started with 2000)". Counted on the GPU: the counters in `Stats.div` (the step), read back with the census
every 4 frames (the live count is the census's sum of the fates; of the jobs since step F0); the divisions' cost in the heat's ledger (`LG_DIV`;
`LEDGER_WORDS` 22 528).

**A fix on the way.** A cell that died could leave a stale pump request behind (step C7's pumps across contact): its plan
no longer ran, but a touching neighbour's eat still applied the reverse of its last request, which made or lost a little
matter (the atoms' rounding drifted to 0.02). The plan of a free slot now clears its requests, and a neighbour skips a dead
cell.

**Checked.** 660 s at MAX (seed 5) through N (120 s), a wash (220 s), a resize (300 s), G (400 s), a resize back (480 s),
new springs (520 s), switching to turnover (580 s) and back (620 s), and T off and on (640, 650 s): atoms and charge
rounding exactly 0, energy rounding between −0.004 and +0.038 (in 6 M); N and G bring the count back to 2000. The ten
20-minute runs above: atoms and charge 0. **Cost** (headless Chrome, 2000 cells, seed 3, MAX, from 40 to 150 s): before
(C8) ×11.17 and ×11.30; division (the default, capacity 6000) ×11.07 and ×11.13; turnover with a capacity of 6000 ×9.92
and ×10.06, with the capacity at the starting number ×10.91 and ×10.96 (hence `?divide=0` now defaults to that capacity).
So the 4000 free slots cost about 9 % while the count is still high (every per-slot pass runs over the whole capacity),
and division itself costs nothing more. With the whole dish lit and 3700 cells the speed falls to ×6. Firefox (headed)
ran without errors and draws the COUNT line; Chrome at phone size (390 × 844): the compact line fits, the rules panel
shows the new group with its buttons, console clean.

## Step C10: patterned walls

The user (CLAUDE.md, C10): "evolve walls with different adhesion levels on different parts of it", and, on Claude's proposal,
"I want those effects to combine". Each of the six sides of a cell now has its own stickiness, set by a few genes round the wall;
the pattern hangs on the cell's FRONT, which a daughter inherits and the charge dipole can turn; a contact holds only as well as
the LESS sticky of the two touching sides; glue costs linkers in the membrane and battery upkeep; and a contact that lasts
matures and grows stickier. All of it is on by default, each part with its own switch.

**What it looks like.** In the clean view (default) the change is in the tubes: a sticky side's tube is a little brighter, a
side with no glue a little dimmer (±25 %, so a wall of middling stickiness looks as before), and a junction that has matured
(two sides that have held each other for some seconds) goes whiter and a touch brighter on both cells, so a matured contact
reads as a bright shared wall. In a held tissue the shared walls inside are all whitish and the free rim stays the cells' own
colour (picture: `shots/c10/zoom/c10-uni-lb-100-al_clean.png`, not in the repository; the stored configuration
`experiments/tissue/configs/c10-uni-lb-100-al/clean.jpg`). With **the machinery** (Shift+4) every cell also carries a short tick
from its centre toward its front. **Colour by wall pattern** (V, the fifth view; `?view=walls`) fills each body in its pattern's
ink, grey uniform, coral polar (front sticky, back not, or the other way), mint two-ended (both ends sticky), magenta sticky
sides, and shades the tubes strongly by each side's glue, so a two-ended cell shows two bright ends and dark flanks, and a chain
of them reads as bright bars between the cells.

In the default scene the colony in the light is **looser** than before: with the cost on, a cell holds glue only where its
membrane has the linkers for it and its battery pays the upkeep, and most cells lack the linkers for most of the run (the mean glue
held is 0.02 to 0.28 of the 0.5 to 0.7 the genes ask for), so neighbours that hold no glue push off a little (the adhesion's
`adhBase`, as unlike neighbours always did) and the colony becomes a foam of cells with dark gaps between them, with whitish
matured patches where linkers are plenty (near the springs). With `?wallcost=0` it packs as before. (Since step C11 the first 0.5 of every side's glue is free, so the colony packs again: "Step C11: glue turns cells".)

**The pattern.** Three smooth genes in the cell's own frame set each side's adhesion:

    P(psi) = clamp(a0 + s (a1 cos psi + a2 cos 2 psi), 0, 1)

psi the direction of the side's middle measured from the cell's front, s the pattern strength (knob, 1). **a0** is the overall
stickiness: it is the adhesion gene itself (Bio.body.x), so a uniform wall is exactly the old adhesion gene. **a1** is the
polar part (+: the front sticky and the back not; −: the other way). **a2** is the two-fold part (+: both ends sticky and the
flanks not; −: the flanks sticky and the ends not). Mutation drifts a1, a2 and w (below) by 0.04 a birth (a normal step, kept
within −1..1 and 0..1; times the step C8 hard light factor, like every gene); the founders' walls are near-uniform (|a1|, |a2| up
to 0.08), so a pattern has to evolve. New genes in Bio.wall (the genome grew from 48 to 52 floats), from their own random
stream (`?seed=` keeps every other gene).

**The front.** Cell.front (radians) is a direction fixed in the cell's body: it turns as the honeycomb hexagon turns (the contacts'
turning, step C6c), and a daughter **inherits** it: at a division (step C9) she gets her mother's front and her mother's hexagon
(orientation, outline and corner slides: before C10 her hexagon started turned at random); at a turnover birth the parent's front
and orientation from the lean copy. The gene **w** (0..1) lets the charge dipole (step C6d) pull the front round: toward the
dipole's + end at `frontRate` (0.5 rad/s) × w × |d| × the sine of the angle between them. With w = 0 the front is the inherited
orientation alone; with w = 1 and a strong dipole it follows the dipole within a few seconds; a weak or passing dipole barely
moves it, so the front stays a property of the cell. The founders' w is 0 to 0.5. A culture's founders get their fronts from
their seeds (all directions).

**The contact.** A contact holds by the SMALLER of the two touching sides' effective adhesion (both must be sticky), times what
the adhesion already had for matching (the keys' likeness, the J of the reference, and the same-fate glue):

    pull = (min(A_i, A_j) x (likeness + same-fate glue) - adhBase) x strength x R x contact stiffness

where it was (sqrt(a0_i a0_j) x likeness + same-fate glue − adhBase) × the same. So a pair of uniform cells with the same a0 holds
as before (a0 × likeness), the same-fate glue now needs glue molecules too, and a pair whose touching sides hold nothing pushes
off a little (− adhBase), as unlike neighbours always did. Which side faces the neighbour: by the direction to it against each
hexagon's orientation (side k spans theta + k × 60 .. (k + 1) × 60 degrees; `wall_side` in `cell_common.wgsl`), at the 8 bits of
theta the neighbours see, so both cells of a contact pick the same pair of sides and the forces stay equal and opposite.

**Cost.** Adhesion molecules are made of **linkers** in the membrane. A side wants, on top of its membrane (step C6c),
`linkPer` (0.012 atom-units per R of side, as much again as the founders' thin membrane) × its adhesion × its rest length, in the
membrane's own mix of l and L, woven by the membrane's repair (paying the same sparks from the battery). The membrane itself fills
first: a side holds glue only as far as it holds linkers beyond its membrane's want. And the battery pays an **upkeep** for the
glue held, `upkeep` (0.001 energy per s per R of side at adhesion 1; a fully sticky cell has about 6.6 R of wall: 0.0066 per s,
about two engine rate-units' upkeep) × adhesion × the side's length, as heat; what it cannot pay it cannot hold (every side × the
share paid). So stickiness is paid for where it is used, in matter and in energy. Without the membrane chemistry there is no
material to count (only the upkeep). Derived only: no cost depends on the pattern itself.

**Maturation.** A side that keeps touching a sticky neighbour matures: its maturity rises at `matureRate` (0.2 per s, by how fully
it touches) toward 1 and fades at `matureFade` (0.5 per s) once the contact is lost; a junction holds × (1 + (`matureCap` − 1) ×
maturity), up to × 2 (and wants that much more linker and upkeep).

**Switches** (rules panel, group "Patterned walls (step C10)"; panel only, no keys are free): **patterned walls** (the master;
off: the adhesion of steps 3b to C9, exactly: the old formula, no linker want, no upkeep, a daughter's hexagon turned at random) ·
**front follows the dipole** · **adhesion costs** · **junctions mature**. Knobs with − and +: **pattern strength**, **front
turning**, **maturation rate**, **maturity cap**, **cost per adhesion** (the upkeep). URL: `?walls=0`, `?wallfront=0`,
`?wallcost=0`, `?mature=0`, `?view=walls`. Console: `moire.walls.params` (also `matureFade`, `linkPer`, `patternMin`),
`moire.walls.look` (`sticky` 0.25, `junction` 0.3, `junctionGlow` 0.12, `frontTick` 0.8, `viewTube` 0.7, `viewFill` 0.3),
`await moire.walls.stats()` (where on the walls the contacts sit: front, flank, back; the glue; the matured share), and the genes
by name for the tissue lab: `moire.genome.setAll({ a0: 0.5, a1: 0, a2: 0.5, w: 0 })` (`a0` is `adhesion`).

**The census.** A WALLS line in the entropy panel:

    WALLS  a0 0.60 · |a1| 0.45 · |a2| 0.37 · uniform 4%, polar 56%, two-ended 20%, sides 19% · mature 0.07 (contacts 6%) · glue 0.15 of 0.64 asked · in adhesion: linkers 21.1, upkeep 1.50/s

(the mean genes; the pattern classes: uniform when |a1| and |a2| are both below 0.15, else polar when |a1| is the larger, else
two-ended or sticky sides by the sign of a2; the sides' mean maturity and the share of contacts whose side has matured above half;
the mean glue held against the mean asked for; the linkers held for adhesion and the upkeep paid per s). On a phone
`WALLS uni 4% pol 56% end 20% sid 19% · mature 0.07 · 1.50/s`. The F overlay adds the switches and knobs, the signed means of a1
and a2, w, the contacts and their glue, the share meeting with the front, how well the front follows the dipole (the mean cos over
the polarised cells) and the classes every 30 s. Counted on the GPU by the step on the frame's last tick (Stats.wall, 24 words;
the genes also while the walls are off, for the controls), read back with the cells' census; in `moire.sample()` as `walls.*`
(and the last `stats()` as `wallstats.*`).

**How it is computed.** The eat pass (`cell_eat.wgsl`, right in the membrane's repair) works out each side's pattern (from the
genes, the front and the side's real middle), its maturity factor, the extra linker it wants (the repair weaves it), what it
holds, the upkeep and the share paid, and writes each side's effective adhesion (Cell.wadh, 8 bits a side, 0..3), the linkers
held for adhesion and the upkeep paid (Cell.wlink, wpay). The grid's scatter copies it into the lean neighbour copy with the
hexagon's orientation and the front (8 bits each: CellCore grew from 112 to 120 bytes). The step (`cell_step.wgsl`) takes the
smaller side of each contact in the neighbour loop, matures the junctions (Cell.mature, 16 bits a side), turns the front, makes the
inheritance and counts the census. The Cell record grew from 256 to 288 bytes (words 64..71: front, mature[3], wadh[2], wlink,
wpay), Fields to 416, EatP to 1504, Draw to 864, Stats to 8736 bytes. Snapshots: the walls' state is in the Cell and Bio records
and `walls.params`; a snapshot saved before C10 (cells of 64 words, genomes of 48) loads with the new words empty and the walls
**off**, so it runs on as it was saved (the stored tissue configurations load and run as before: checked below).

**The books.** The adhesion's linkers sit in the membrane's words, so they count with the cells' l and L (the atoms' books, exact);
weaving them pays the membrane's sparks; the upkeep goes from the batteries to heat. Nothing else moves matter or energy.

**In the tissue lab** (hand-set patterns, no evolution; the whole series in TISSUE.md, "C10: patterned walls in the tissue lab").
With the front fixed in each cell and nothing that turns a cell's sticky side toward its neighbours, a patterned wall cuts a
sheet into small units of a shape the pattern sets, and the contacts sit exactly where the pattern says: **polar** cells make
front-to-front pairs and little rosettes of 3 to 5 with their sticky fronts in the middle (contacts at the front 56 to 70 %);
**two-ended** cells make dumbbells and short chains, 2 to 4 cells end to end (contacts at the flanks 2 to 9 %), the joints bright
bars in the walls view; **sticky sides** make side-by-side pairs and small rafts (contacts at the flanks 44 to 71 %). None makes a
tissue by itself (scores 0.06 to 0.15 with field A off, against 1.0 for a uniform wall); the long beat (lever 0.2) glues them back
into loose nets and islands (0.16 to 0.55, islands up to 0.85). A uniform wall makes the honeycomb sheet as before, its inner
junctions all matured (bright shared walls). No cyst with a lumen, bilayer, long chain or palisade in 120 s. With the cost on (a
linker spring under the cells, dark dish) the tissue holds while the batteries last and lets go when they are empty (about 90 s).
The front follows the dipole when w = 1 (mean cos between front and dipole 0.49 to 0.65, against −0.08 to 0.12 with w = 0).
Pictures (not in the repository): `shots/c10/zoom/c10-pol-off-m0-al_walls.png` (rosettes), `shots/c10/zoom/c10-end-off-m1-al_walls.png`
(dumbbells and chains), `shots/c10/zoom/c10-end-off-m1-al_machinery.png` (the front ticks); stored: `experiments/tissue/configs/c10-*/clean.jpg`.

**Evolution** (the default scene, 2000 cells, division, MAX, headless Chrome; seeds 3 and 7, 20 minutes, walls on (the defaults)
against `?walls=0`; and seed 3 with the long beat, `lever 0.2`, both ways; one run each, not bit-repeatable; the walls' genes are
counted in the controls too, where they drift without acting):

| run | cells 2 / 5 / 10 / 15 / 20 min | entropy at 20 min (rate) | uniform / polar / two-ended / sides at 20 min | mean a1, a2 (|a1|, |a2|) at 20 min | glue held / asked | linkers in adhesion, upkeep |
|---|---|---|---|---|---|---|
| seed 3, walls on | 908 / 1368 / 1406 / 986 / 633 | 18.0 M (14.5 k/s) | 2 / 49 / 46 / 3 % | −0.08, +0.44 (0.53, 0.53) | 0.26 / 0.53 | 16.9, 1.24 /s |
| seed 3, walls off | 807 / 1107 / 1489 / 1154 / 730 | 16.3 M (14.3 k/s) | 3 / 61 / 17 / 18 % | −0.32, +0.02 (0.52, 0.38) | - | - |
| seed 7, walls on | 647 / 1410 / 1642 / 869 / 621 | 19.4 M (15.6 k/s) | 2 / 33 / 2 / 63 % | −0.17, −0.57 (0.45, 0.61) | 0.02 / 0.54 | 1.8, 0.11 /s |
| seed 7, walls off | 642 / 1180 / 1705 / 1186 / 858 | 17.9 M (16.6 k/s) | 4 / 46 / 42 / 8 % | −0.22, +0.36 (0.49, 0.50) | - | - |
| seed 3, long beat, walls on | 797 / 1104 / 1772 / 848 / 587 | 16.4 M (12.9 k/s) | 6 / 32 / 51 / 11 % | −0.07, +0.37 (0.42, 0.54) | 0.28 / 0.69 | 16.8, 1.25 /s |
| seed 3, long beat, walls off | 824 / 1520 / 1790 / 791 / 509 | 15.8 M (12.2 k/s) | 3 / 61 / 18 / 18 % | +0.58, −0.03 (0.61, 0.44) | - | - |

Plainly:
- **Patterns appear fast, but by drift, not (visibly) by selection.** Within 5 minutes fewer than a sixth of the cells have a
  uniform wall, by 20 minutes 2 to 6 %, in the controls exactly as with the walls on. The genes move 0.04 a birth, and in the
  spotlight the hard light (step C8) multiplies every mutation by 3 to 10, so a lineage's a1 and a2 wander across their whole range
  in some tens of generations. Which pattern ends up common follows the winning lineages (seed 7 with the walls on: sticky sides
  63 %; without: two-ended 42 %), and the signs differ between seeds and between on and off. The one hint of something more: the
  three runs with the walls on ended with larger |a2| (0.53 to 0.61) than their controls (0.38 to 0.50), and seed 3 went two-ended
  both times (46 % and 51 %, a2 +0.44 and +0.37) where its controls stayed polar. One run each: a hint only.
- **The tissue does not look patterned.** Where the contacts sit on the walls is random (front / flank / back a third each, in
  every run), because the fronts are not tied to anything the neighbours do: a colony's cells point every way. What does show is
  the cost: most cells hold little glue (the glue held 0.26 of the 0.53 to 0.69 asked in seed 3; almost none in seed 7, whose
  colony built few membranes: mean integrity 0.28), so the colony is a looser foam with dark gaps between the cells, with whitish
  matured walls in patches where linkers are plenty (near the springs and in the old culture's middle). Pictures:
  `shots/c10/zoom/evo-on_s7_clean.png`, `..._walls.png` (not in the repository; runs `experiments/runs/c10/c10-evo-*`).
- **Count and entropy.** The counts follow step C9's course (the dark clears in two minutes, the colony grows from the light,
  peaks at 10 minutes, shrinks as the springs dry up); at 20 minutes 633 and 621 cells with the walls on against 730 and 858 off,
  but 587 against 509 with the long beat: no clear difference. The entropy (heat out) at 20 minutes was a little higher with the
  walls on in all three pairs (+4 to +10 %; the upkeep itself is only about 1.2 energy per s of the 13 to 17 thousand per s that
  leave as heat); ORDER the same (0.21 to 0.22).
- **The long beat** (the tissue series' glue) made no visible tissue in the default scene either: the colony's cells are fed,
  divide and move, and the field holds them only loosely.

**Checked.** The books: a 700 s run at MAX (seed 5) through N (120 s), a wash (220 s), a resize to 1000 × 700 (300 s), G (400 s), a
resize back (480 s), two new springs (520 s), switching the walls off and on, the cost, the maturation, the front and the honeycomb
at runtime (560 to 610 s) and a snapshot saved and loaded at once (640 s: exact): atoms and charge rounding exactly 0 and the
energy's between −0.097 and −0.003 (in 7.5 M), except in the one sample taken in the same paused instant as each resize (the old
grid not yet drained into the new one: atoms 927 and 405, energy 42 k and 22 k; 10 s later 0 again). The same run with `?walls=0`
shows the same two samples (880 and 376 atoms), so that is the experiment tool sampling mid-resize, not the walls (the run's
count also falls the same way after G in both: 32 and 48 cells at 590 s). The six 20-minute runs and the 56 tissue runs: atoms
and charge 0 in every sample, energy between −0.13 and +0.12. The tissue series' stored configurations (saved before C10) reload
with the walls off and keep their form (TISSUE.md). No WebGPU errors in Chrome (headless; also at phone size 390 × 844: the short
WALLS line fits, the rules panel shows the group with its switches and knobs) or Firefox (headed, 1600 × 1000, the walls view).
**Cost (speed).** Measured as the earlier steps were (headless Chrome, 2000 cells, seed 3, MAX, the mean speed reached from 40 to
150 s), but the GPU was shared the whole time with another worker's experiment runs (two to three pages at once), so the numbers
say little: alternating runs gave the commit before C10 ×9.3 and ×1.54, C10 ×1.59 and ×1.42, C10 with `?walls=0` ×1.53 and
×9.19 (the two ×9 runs fell into a quiet moment); the three run side by side at once (sharing the GPU equally) gave ×0.66
(before), ×0.71 (C10) and ×0.68 (`?walls=0`). So no cost shows above the noise; what it costs in principle: the lean neighbour
copy grew from 112 to 120 bytes (read for every neighbour of every cell each tick), the Cell from 256 to 288 bytes, and the eat
pass works out six cosines per cell. Worth measuring again on a quiet GPU. Firefox (headed, 1600 × 1000) ran at ×2.2 at 8× on the
shared GPU (not comparable either).

## Step C11: glue turns cells

The user (CLAUDE.md, C11): "yes absolutely" to the idea that a sticky side pulling on a neighbour pulls off-centre, so the same
pull also turns the cell until its sticky sides face its neighbours; and division along (or across) the front, so daughters land
where the pattern says. Plus the walls' cost retuned ("your call"), so the default colony packs as a honeycomb again.

**What it looks like.** Nothing new is drawn: the change is in how cells sit. In the **tissue lab** (few cells, one hand-set wall
pattern, no evolution) the cells now swing their sticky parts toward each other within a second or two of meeting and then sit
still, so each pattern shows as a shape: **polar** cells (front sticky) close into trefoil **rosettes**, three cells with their
sticky fronts in the middle like a pinwheel; **two-ended** cells join end to end into a **net of short chains** (bright bars at the
joints in the walls view); cells with **sticky sides** lie flank to flank in **palisade rows** inside one sheet; an **epithelial**
pattern (flanks sticky, apex not) makes small **cords and trefoils with the apices outside**. A founder cell that divides by its
front grows its lineage's direction into the tissue: a plain founder dividing across its front grows an **elongated sheet**.
No hollow ring or cyst formed (TISSUE.md, "C11: glue turns cells"). In the **default scene** the colony packs as a honeycomb again
(the wall-cost retune, below): at 5 minutes the walls are whiter (more matured junctions) and the dark gaps between the cells of
C10's foam are mostly gone, except at the starving rim. With **the machinery** (Shift+4) the front ticks show the cells' fronts
turning; the WALLS line shows the turning rate and where the contacts sit.

**How the turning works** (`cell_step.wgsl`, in the neighbour loop, "step C11"). The adhesion of a contact acts along the whole
shared wall, through bonds anchored in both membranes. The wall's two ends sit 30 degrees either side of the line between the two
centres (one side of a hexagon) and its middle on that line; the glue at each of the three points is the smaller of the two cells'
adhesion there (each cell's adhesion round its wall: `wall_at`, linear between its six sides' middles, from the effective per-side
adhesion of step C10, so maturity and cost count). Where the wall is stickier the bonds pull harder, so the pull's point of action
lies off the centre line and the pull turns the cell: torque = r x F summed along the wall. It is worked out as the pull's virtual
work: the change of the wall's mean glue as THIS cell turns a little (± 0.1 rad), times K h beta / 3 (K the pull per unit of glue,
from the same factors as the adhesion force: likeness, fate glue, adhesion, R, contact stiffness, touch; h the wall's half-length, a
hexagon's side at the contact's distance; beta 30 degrees), which is r x F for a glue that changes evenly along the wall. Where the
neighbour's glue is the smaller, a turn of this cell changes nothing there and gives no torque from there. Each cell works out its
own torque from the same wall the same way, so there is no race; nothing says "face your neighbour".

A first version took r x F with the glue as it stands at the wall, not anchored to the cell that turns: where the neighbour's
pattern limited the glue, the torque never went away and cells kept spinning (in the lab: turning 1 rad/s at turning strength 20,
contact persistence down from 0.87 to 0.60). The virtual-work form stops a cell once its own sticky part faces the contact.

**The body turns** overdamped: rate = turning strength / rotational drag x torque / (r² / 2) rad/s (a disc dragged over its
substrate has a rotational drag of r² / 2 against the motion's drag of 1: in this simulation velocity = force), at most 3 rad/s.
Defaults: turning strength 1 (the torque as derived), rotational drag **0.2**: a cell turns its body five times as easily as a disc
dragged over its whole footprint. At 1 the turning (about 6 degrees per s) already helped, but slowly against crawling (0.6 R/s),
which breaks contacts (lab, 40 cells, field A off, contacts per cell: polar 1.4 → 2.1, two-ended 1.3 → 2.0, sticky sides 1.3 → 2.0);
at 0.2 more (two-ended 3.1, its score 0.29 → 0.61); a strength of 20 gave no more (polar 2.4, sticky sides lost persistence). The **front** (C10) and the honeycomb's **orientation** turn together with the body, and the dipole field's torque (C6d)
turns the body at the rate it reached before. The hexagon's own pull toward its neighbours (step C6c: a side faces each neighbour)
and its corners' slides now only fit the OUTLINE to its tile: they no longer turn the front. (Before C11 the front was carried by
every turn of the outline, which locks it every 60 degrees: a cell could never have turned its sticky side round in a tissue.)
With the turning off (`?turn=0`) everything is exactly as in step C10. Ellipse cells (honeycomb off) turn only their front.

**Division by the front** (`cell_step.wgsl`, division). The daughter is put along the mother's front (gene **divAxis** 0), across it
(1) or at that share of a right angle between, either end at random; daughters inherit the front (as since C10). divAxis is
Bio.wall.w (until now spare), drifts by 0.04 a birth like a1 and a2 (within 0..1, times the hard light's factor), and the founders'
is anywhere from 0 to 1 (its own random stream: `?seed=` keeps every other gene). Off (`?divfront=0`), or with the walls off: the
long axis, as in step C9. So a polar cell dividing along its front puts its daughter ahead of it, back to front; across, side by
side with both fronts the same way; a two-ended cell along its front, end to end (sticky to sticky); a cell with sticky flanks
across its front, flank to flank.

**The walls' cost, retuned: a free base glue** (`cell_eat.wgsl`). Step C10's cost made the default colony a loose foam: a side held
glue only from linkers beyond its membrane's own want, and in the default scene the membranes themselves are far from full for
minutes (mean integrity 0.03 at 30 s, 0.6 at 5 min), so most sides held none (glue at the contacts 0.04 at 5 min, seed 3) and
touching cells pushed each other off (the loss every pair pays, adhBase 0.25). Now each side holds up to **freeGlue** (0.5) of
adhesion at no cost, as every side did before C10 (the old adhesion gene was free; the founders' a0 is 0 to 1, mean 0.5); only what a
side asks ABOVE it (a sticky side's extra, a matured junction's extra) is built from linkers and pays upkeep, exactly as in C10. So a
plain wall packs, and a patterned one still pays for its sticky parts. Why this and not the other options: a lower linker price per
glue does not help (a side whose membrane is not yet full holds no extra linker at all, whatever the price); letting the glue take
linkers before the membrane would empty the membranes (and burst cells) in a colony that has too few linkers anyway. Knob **free
base glue** (Patterned walls group), `?freeglue=x` (0: every bit of glue costs, as in C10).

Default scene, seed 3, 300 s (`experiments/keep/c11/cost-before-c10_t300.jpg` against `cost-after-c11_t300.jpg`, a crop of the
colony's middle; runs in the scratchpad, numbers from the panel and `walls.stats()`):

| at 300 s | C10 as merged | C10 with `?wallcost=0` | C11 (default) | C11 with `?turn=0&divfront=0` |
|---|---|---|---|---|
| cells | 1241 | 1352 | 1255 | 1248 |
| glue held at the contacts (the smaller side) | 0.04 | 0.76 | 0.33 | 0.36 |
| glue held per side / asked | 0.10 / 0.59 | 0.97 / 0.97 | 0.44 / 0.78 | 0.45 / 0.88 |
| touching pairs per cell | 2.53 | 2.70 | 2.67 | 2.59 |
| matured contacts | 2 % | 54 % | 27 % | 39 % |
| linkers in adhesion, upkeep | 11.6, 0.90/s | 0, 0 | 6.5, 0.48/s | 6.8, 0.50/s |

(At 60 s, while the membranes are still empty: glue at contacts 0.035 in C10, 0.44 now.) So the colony holds about as many
contacts as with no cost at all, while the sticky extras (a matured junction asks up to twice its pattern) still cost linkers and
upkeep.

**Switches and knobs.** Rules panel, group **Glue turns cells (step C11)**: **glue turns cells** (`?turn=0`), **division by the
front** (`?divfront=0`), knobs with − and +: **turning strength** (`turnGain`, 1) and **rotational drag** (`rotDrag`, 0.2). Group
Patterned walls: **free base glue** (`freeGlue`, 0.5, `?freeglue=`). Console: `moire.walls.params` (turn, divFront, turnGain,
rotDrag, freeGlue); the gene by name for the lab: `moire.genome.setAll({ divAxis: 1 })`. Constants in `cell_step.wgsl`: the rate's
cap TURN_MAX (3 rad/s), the small turn the glue's change is measured over TURN_DA (0.1 rad). No keys (none are free): panel only.

**The census.** The WALLS line now starts with

    WALLS  contacts on sticky sides 93% (chance 47%) · turning 6.1°/s · a0 ...

(the contacts that sit on a STICKY side of a patterned cell, one whose pattern from the genes, without the maturity, is in the
upper half of the cell's own range, against the share of such sides; uniform cells are not counted; and the mean turning rate the
glue gives the cells that touch another). On a phone `· sticky 93/47% · 6.1°/s`. Counted on the GPU on the frame's last tick
(Stats.wall, now 32 words: Stats 8768 bytes), in `moire.sample()` as `walls.onSticky`, `walls.stickyChance`, `walls.turnRate`
(rad/s). The F overlay adds a line with the switches, the knobs and the numbers. `await moire.walls.stats()` adds `onSticky` and
`stickyChance` (the same, from the cells read back), `bondsPerCell` (touching pairs holding at least 0.2 glue, per cell), `chains`
(groups of 3 or more glued cells, each with at most two bonds and no loop), `inChains`, `longestChain`, `rings` (groups of 5 or more,
each with exactly two bonds: a closed loop of single cells round a hole), `inRings`.

**In the tissue lab** (TISSUE.md, "C11: glue turns cells": 50 runs, 40 and 100 cells, five hand-set patterns, field A off and the
long beat, turning on against off, and growth from one founder; walls' cost off as in C10). Turning raised the contacts per cell
of every patterned wall by a third to double (field A off: polar 1.6 → 2.3, two-ended 1.3 → 2.7, sticky sides 1.3 → 2.9, epithelial
1.8 → 3.0), the glued bonds by about half and the contacts' persistence (0.74 to 0.85 → 0.82 to 0.96); with the long beat two-ended and
sticky-sided cells now hold as one tissue (score 0.35 → 0.87 and 0.49 → 0.77 at 40 cells, 0.63 → 0.88 and 0.61 → 0.86 at 100).
Polar cells put 82 % of their contacts on the front (64 % without turning, 33 % by chance) and make rosettes of three. The mean
turning rate over the touching cells was 10 to 30 degrees per s. Growth: a uniform founder dividing across its front grew an
elongated sheet (elongation 2.6 against 1.3 without the turning, which also decouples the front from the outline's 60-degree lock,
so the lineage keeps its axis); two-ended founders a net of chains, polar founders a field of rosettes, epithelial founders short
cords with the apices out; no hollow ring or cyst (nothing in the toy empties a lumen). Nine configurations are stored in
`experiments/tissue/configs/c11-*`; pictures in `experiments/keep/c11/`.

**Evolution** (the default scene, 2000 cells, division, MAX, headless Chrome; seeds 3 and 7, 20 minutes, C11 on (the defaults)
against `?turn=0&divfront=0` (the free base glue in both); runs `experiments/runs/c11/c11-evo-*`; one run each, not
bit-repeatable; the GPU was shared with other workers' runs, about ×0.4 to ×0.5):

| run | cells 2 / 5 / 10 / 15 / 20 min | entropy at 20 min (rate) | uniform / polar / two-ended / sides at 20 min (%) | mean a1, a2 at 20 min | contacts on sticky sides at 10 min (chance) | turning at 10 min (deg/s) | glue at contacts | glued bonds per cell | contacts at front / flank / back | ORDER |
|---|---|---|---|---|---|---|---|---|---|---|
| seed 3, C11 on | 822 / 1249 / 1177 / 920 / 550 | 17.0 M (13.4 k/s) | 3 / 48 / 48 / 2 | +0.23, +0.41 | 0.51 (0.52) | 7.1 | 0.31 | 2.39 | 0.35 / 0.32 / 0.33 | 0.22 |
| seed 3, off | 829 / 1169 / 1391 / 1174 / 654 | 17.4 M (13.7 k/s) | 1 / 64 / 3 / 32 | +0.30, −0.32 | 0.51 (0.51) | 0 | 0.21 | 1.79 | 0.34 / 0.33 / 0.33 | 0.22 |
| seed 7, C11 on | 766 / 1094 / 1426 / 1057 / 631 | 17.5 M (13.7 k/s) | 3 / 55 / 29 / 13 | +0.08, +0.17 | 0.50 (0.50) | 10.2 | 0.26 | 2.19 | 0.34 / 0.33 / 0.33 | 0.22 |
| seed 7, off | 720 / 1168 / 1367 / 1110 / 571 | 18.6 M (14.8 k/s) | 1 / 37 / 52 / 11 | +0.38, +0.47 | 0.50 (0.49) | 0 | 0.27 | 1.93 | 0.34 / 0.32 / 0.34 | 0.22 |

Plainly: **no visible selection of wall patterns, and no patterned tissue in the default scene.** The patterns drift as in C10
(uniform walls fall from 60 to 75 % at 2 minutes to 1 to 3 % by 20 minutes, with the turning and without), and which pattern ends
up common follows the winning lineages (seed 3 with C11: two-ended 48 %; its control: sticky sides 32 %; seed 7 the other way
round), as in C10's runs. In the colony the contacts sit on sticky sides only as often as chance (0.50 against 0.50) and at the
front, flank and back a third each: the cells do turn (7 to 10 degrees per s on average), but in a packed, crowded colony every
side touches someone, the sticky ones and the others alike, so turning cannot choose; the fed cells also crawl, divide and die
every few minutes. What the turning does show: more glued bonds per cell (2.2 to 2.4 against 1.8 to 1.9) and fewer loose chains of
glued cells (4 to 6 against 12 to 24 at 20 minutes). Count, entropy (17.0 to 18.6 M; the turning's runs 2 to 6 % lower, within the
runs' spread) and ORDER (0.22) are the same. Atoms and charge rounding exactly 0 in every sample of the four runs; the energy's
between −0.035 and +0.12.

**Checked.** The books: a 700 s run at MAX (seed 5; `experiments/runs/c11/c11-check`) through N (120 s), a wash (220 s), a resize
to 1000 × 700 (300 s), G (400 s), a resize back (480 s), two new springs (520 s), every walls switch at runtime (560 to 610 s), the
turning and division by the front off and on again, turning strength 5 with no free base glue, the defaults back (620 to 632 s), and
a snapshot saved and loaded at once (640 s: exact): atoms and charge rounding exactly 0 and the energy's between +0.004 and +0.095
(in 6.6 M), except in the two samples taken in the paused instant of each resize (atoms 881 and 363: the old grid not yet drained,
the same artefact as in step C10's check; 10 s later 0 again). The four 20-minute evolution runs and the 50 lab runs: atoms and
charge 0 in every sample. Snapshots from before C11 (C10's stored configurations) load with the turning, division by the front and
the free base glue off (the note says so) and run on as saved; older ones as before (walls off). No WebGPU errors in Chrome
(headless; also at phone size 390 × 844: the short WALLS line, two lines there, the rules panel shows the new group with its two
switches and two knobs) or Firefox (headed, 1600 × 1000, the walls view and `?turn=0`); only Chrome's usual powerPreference warning.
Not bit-repeatable: every comparison above is one run each.

**Cost (speed).** Measured as before (headless Chrome, 2000 cells, seed 3, MAX, the mean speed reached from 40 to 150 s), alternating
C10 (8e51206), C11 and C11 with `?turn=0&divfront=0`, but the GPU was saturated the whole time by other workers' runs (six other
pages), so every run reached only about real time: C10 ×1.04 and ×0.80, C11 ×0.83 and ×0.80, C11 off ×0.82 and ×0.80. No cost shows
above that noise. What it costs in principle: per touching pair with the turning on, nine lookups of the glue round the wall (one
angle each, `wall_at_a`) and three atan2 in the neighbour loop; per cell a few extra words in the census on the frame's last tick.
The Cell, CellCore and Bio records are unchanged (the gene took Bio.wall.w, spare until now); Stats grew by 32 bytes. Worth measuring
again on a quiet GPU.

## Step C12: oils and water

The user (CLAUDE.md, C12): "try to build molecules that are polar and apolar; we can simplify their charges combining
without actual physics". Molecules now have a POLARITY worked out from their atoms' charges and where those sit; water-shy
matter (oil) gathers with its own kind into droplets, water-loving matter is pushed out of them, and molecules with a
charged head on an oily tail (amphiphiles: soap) gather on the rims. All of it in the open dish; the cells meet oil
through their membranes.

**What it looks like.** Oil shows as **dark glossy droplets**: a disc a shade darker than the dish (the ripples under it
go quiet), a soft sheen just inside the rim on the side facing the light (up and left), and the **rim as one thin bright
line whose colour drifts slowly along it and in time**, as an oil slick's. Oil still dissolved (too thin to separate) is
only a faint haze. **Soap** (the amphiphiles) shows as **thin pearly lines**: around a coated droplet a second, white
line just outside its rainbow rim (an emulsion droplet looks like a ring in a ring); soap dissolved deep inside oil is not
drawn. Nothing else changes in the clean view. With **the machinery** (Shift+4), or the view panel's **polarity wash**,
water-loving matter is washed warm (orange) and water-shy matter cool (blue), flat and faint.
Pictures (kept in `experiments/keep/c12/`): `oil-droplets.png` (sixteen dark droplets with rainbow rims),
`emulsion-coated-droplets.png` (the same with soap: each rim inside a pearly ring), `soap-rings.png` (soap alone, zoomed:
every blob a hollow ring with a rainbow rim outside and inside and a pearly halo, like vesicles), `soap-foam-600s.png` (the
same later: the rings filled in, their halos joined into a net), `cells-with-oil-droplet.png` (a coated droplet at the
colony's edge, cells sitting over it), `diamonds-before-the-fix.png` (what the first scheme did: see below).

**The polarity rule** (written once, `polarity()` in `src/matter.js`; every substance's numbers come from it). A charged
atom (a giver +1, a taker −1) is water-loving; a linker that sits in a chain (bonded to another linker) is water-shy. Read
along the molecule:

    head = charged atoms / atoms        tail = chained linkers / atoms

- **amphiphile**: all the charged atoms at ONE end, a chain behind them (a charged head on an oily tail: soap, lipid);
- **polar**: charged atoms anywhere else (a lone ion; both ends charged; the fuels: a neutral molecule of a + and a − part
  still counts, because polarity is where the charge sits, not its sum);
- **apolar**: a chain and no charged atom (oil; the crusts too, but they do not move);
- neutral: neither (a lone linker, trace): no part in it.

Two numbers then say how it moves: the **bulk pull** chi = tail − head (oil +1: gathers into oil; ions and fuels −1: pushed
out; an amphiphile's head and tail cancel: 0) and the **boundary pull** beta = 2 × min(tail, head) for an amphiphile (2/3 for
glL and tlL; 0 for the rest), toward the oil-water boundary.

| substance | atoms | class | head | tail | chi | beta | charge | energy | spreads (R²/s) |
|---|---|---|---|---|---|---|---|---|---|
| g t G T | 1 | polar | 1 | 0 | −1 | 0 | ±1 | 0 | 1.2 / 0.14 |
| l L, trace | 1 | neutral | 0 | 0 | 0 | 0 | 0 | 0 | 1.2 / 0.14 / 0.017 |
| gt gT Gt GT (fuels) | 2 | polar | 1 | 0 | −1 | 0 | 0 | 1.5 to 3 | 0.84 / 0.10 |
| ll LL (crust) | 2 | apolar | 0 | 1 | +1 | 0 | 0 | −0.5 / −1 | 0 |
| **lL (oil)** | 2 | apolar | 0 | 1 | +1 | 0 | 0 | −0.75 | 0.10 |
| **glL, tlL (amphiphiles)** | 3 | amphiphile | 1/3 | 2/3 | 0 | 2/3 | +1 / −1 | −0.25 | 0.071 |

**The new molecules** are the smallest that fit the bond rules (linkers want two partners and chain; givers and takers want
one). The table had no mobile oil (ll and LL pile up as crust) and no amphiphile. Now:
- **oil lL**: a light and a heavy linker chained. Derived rule for the kind: a chain of ONE row is regular and packs into a
  solid crust (the old sediment); a chain of MIXED rows cannot pack into a crystal, so it stays liquid: it moves (at the
  speed of its heavier atom, × 0.7 for its bond, as a fuel) and is water-shy. Until now l + L did not chain at all.
- **amphiphiles glL (+1) and tlL (−1)**: a light giver or taker as a HEAD on the light end of an oil chain (the end where
  its bond is cheaper: rows 1 + 1). Three atoms, so slower (× 0.7 per bond).

**Energies, derived.** Every bond's energy now comes from its two atoms' groups and rows: each group brings a tendency (a
charged atom half the fuel's factor, +0.375; a linker half the chain's, −0.125), and bond(a, b) = (tendency a + tendency b)
× (row a + row b). That gives the old numbers for every fuel (giver-taker: 0.75 per row) and crust (linker-linker: −0.25 per
row), and for the new charged-linker bond (the head) 0.25 per row, uphill. A molecule's energy is the sum of its bonds'
(oil −0.75, an amphiphile −0.75 + 0.5 = −0.25); a bond's spark is 0.125 × its rows, as before.

**The reactions** (in the same table, both ways, atoms and charge conserved; open dish only):

| family | reaction | by | heat per event | spark |
|---|---|---|---|---|
| oil | l + L → lL | heat (k 2 R²/s, as the crust) | 0.75 | 0.375 |
| oilcrack | lL → l + L | hard light (photon 5) | 4.25 | 0.375 |
| head | g + lL → glL, t + lL → tlL | visible 1 (photon 2; the head bond is 0.5 uphill, + its spark 0.25) | 1.5 | 0.25 |
| unhead | glL → g + lL, tlL → t + lL | heat (k 0.5 /s, as fuel burning) | 0.5 | 0.25 |

The warm band is heat only, so the lowest band that makes bonds is visible 1 (the table's `bondBand`; the fuels' bands are
unchanged). Inside the cells these do not run: the cells' stock has the 13 old channels only (`NCH_CELL`), so the oil and the
amphiphiles are the open dish's (a reaction with `open` is skipped by the cells' reaction loop). The cells meet oil through
their membranes (below).

**Phase separation** (`matter.wgsl`: `oil_rho`, `oil_blur`, `oil_blur_y` once per tick before the spreading, then the
spreading's `oil_edge`). Per pixel:
- **rho**, the oil's share: the water-shy mobile matter there (the oil's chained atoms, and the amphiphiles' tails at
  `tailVol`) over `full` (1.5 atoms per R² fill a pixel);
- **obar**, rho smoothed by a Gaussian of `blur` (2) pixels, at most 1: what a molecule "sees" of the oil around it;
- **film**, the amphiphiles' share: their atoms over `filmFull` (0.6 per R²).

Every substance with a polarity is drawn up the pull **u = gain × (chi × obar + beta × 4 obar (1 − obar))** (gain 9, in
units of the thermal energy): oil climbs toward oil, ions and fuels slide out of it, soap climbs to where obar is a half,
the rim. Across each edge between two pixels the spreading and the pull (and the charge's drift of step C6b, for the
charged ones) make one **Scharfetter-Gummel flux**, `k (B(−D) m_s room_f − B(D) m_f room_s)` with B(x) = x / (eˣ − 1) and D
the drive across the edge: no drive, plain spreading; at rest the amounts follow e^u exactly, whichever way round the grid
they went. The **room** is 1 − rho for oil and 1 − film for soap (at least 0.05): a droplet fills up and then grows in area,
a film stays thin. **Skin**: oil crossing an edge where there is soap is slowed to k / (1 + skin × the film there), skin 4: a
coated droplet holds its oil. Whole counts, every edge worked out from the same numbers by both its pixels, so the atoms
and the charge stay exact. Oil separates where rho (1 − rho) × gain is above 1; below that it stays dissolved; around a
droplet about e^(−gain/2) of a full pixel stays dissolved.

Two things that did not work, kept for the record: the plain upwind drift of step C6b with a 3 × 3 or 5 × 5 smoothing made
every droplet a **diamond** (its rim was a pixel wide and the grid's axes showed); a wider Gaussian alone made them softer
diamonds; the Scharfetter-Gummel flux made them round. And a pixel's room may not reach 0: with room 0 a droplet's inside
froze, and a spring dripping into it packed it three times fuller than full.

**Membranes: fusion** (`cell_eat.wgsl`, the eat pass, just before the membrane's repair; ChemP `fuse`). The membrane is woven
from linker chains (step C6c), so it is oily. A cell whose membrane is short of linkers takes in the oil under it (its 3 × 3
pixels): each unit opens into one l and one L in its stock, and the repair weaves them in as usual. Up to `fuseK` (1) × the
shortfall per s (the larger of the l and the L its sides still want, less what the stock already holds), as far as the
battery can pay: the chain's energy (0.75 per unit: the weave holds its linkers at the free linkers' energy, step C6c) and
its spark (0.375, as heat). So fusing oil is dearer than weaving free linkers, and a cell does it only where free linkers
are short and oil is there. The other way needs no rule: a burst or a death spills the membrane as free l and L, which chain
into oil again where l meets L. Amphiphiles are not a membrane material (the cells' stock has no channel for them): the
simplest choice, left open.

**Springs.** The **oil tool** (the drop in the toolbar; no key is free) drops a spring of **oil** (lL), **oil + soap** (by
atoms 90 % oil, 5 % glL, 5 % tlL: the default) or **soap** (glL and tlL half and half: neutral overall), as the rules panel's
"oil tool drops" says (`?oilspring=`). A spring of molecules brings their chemical energy with it (oil −0.75 per unit), so
the energy ledger counts the springs' chemical energy as energy in (`chem.added`; 0 for the atom springs, as before).

**What the substrate did alone** (headless Chrome, one cell (so the cells' radius is 9 px and the grid 4.5 px a pixel),
no default springs, the light off unless said; the GPU shared all the while with up to eight other workers' runs, so the
runs reached only ×0.6 to ×10; numbers from `moire.sample()` and `moire.oil.stats()`; one run each, not bit-repeatable):
- **One oil spring** (150 s; run with the first scheme, see above, so its droplet was a diamond): the oil gathers into
  **one droplet** around the spring at once; it stays one droplet and creeps outward slowly as the last oil comes in; 77 to
  95 % of the oil inside it, the rest dissolved around it. Sixteen springs 70 px apart (also the first scheme) **merged**
  while they were dripping into one quilted puddle with water holes, the holes closing within a few minutes into one big
  drop.
- **Sixteen small oil springs 120 px apart** (20 s each): sixteen round droplets of 26 R², growing to 42 R² in 5 minutes
  (filling up to `full` from their overpacked start) and **not merging or ripening** in that time (the oil between them is
  scarce at gain 9): no coarsening to see within 5 to 20 minutes unless droplets touch. ORDER falls from 0.42 to 0.27 as
  they swell (it measures how concentrated each substance is, and a droplet that fills out spreads its oil).
- **The same with oil + soap**: sixteen **coated droplets** (a white soap line just outside each rainbow rim), 70 % of the
  soap on the rims, 5 % inside the oil, 24 % dissolved in the water; stable for 10 minutes, no merging.
- **Soap alone**: each blob of soap first gathers, then **hollows into a ring** (by 3 to 5 minutes all sixteen were rings:
  `stats()` 16 droplets, 16 rings): the soap's tails make it oily, its heads pull it to the oil-water boundary, and a blob's
  middle is no boundary, so the soap leaves it. Vesicle-like compartments, the hoped-for look. Later (10 minutes) the rings
  had **filled in again** (16 discs, 91 % of the soap on rims) and their dilute halos joined into a net with diamond-shaped
  holes, like a foam: the rings are a stage, not an end.
- **Oil from the chemistry** (a light and a heavy spring 120 px apart, the whole dish lit, 20 minutes): l + L chain into oil
  slowly (0.02 to 0.09 units per s), because the same linkers chain into crust faster (ll and LL, with crystal seeding:
  about 550 units each by 10 minutes against 16 of oil). One **small coated droplet** appears at the heavy spring at about 4
  minutes (where the slow L is dense and the fast l arrives) and grows to 35 R² (39 units of oil) by 20 minutes. Soap is made
  by the light wherever g or t meet oil (up to 2 heads per s) and taken off by heat about as fast: 6 to 13 units stay, most
  of it dissolved, 7 to 23 % on the rim.

**With cells** (the default scene, seed 3, 10 minutes instead of 20 because the GPU ran at ×0.4; an oil + soap spring
dripping for 240 s at the colony's upper edge in both runs; with oil on and with `?oil=0`, where the spring's oil and soap
only spread):
- The oil becomes **one coated droplet** at the colony's edge (90 R², 648 units of oil, all of it in the droplet by 10
  minutes); the cells crawl over it (the drawing puts the cells on top). With `?oil=0` the same oil spreads out invisibly.
- **Fusion is a trickle**: 8 units of oil taken into membranes in 10 minutes (up to 0.03 per s), because a cell fuses only
  where its membrane is short and its battery pays 1.1 per unit; free linkers from the springs and from bursts serve the
  membranes first. Membranes the same either way (mean integrity 0.67 against 0.70; l in membranes 42 against 49, L 10
  against 7).
- **ORDER is higher with the oil gathered**: 0.39 against 0.24 at 10 minutes (0.49 against 0.38 at 2 minutes): the separated
  oil is concentrated where the control's is smeared. The entropy (heat out) is the same within noise (9.63 M against 9.47 M),
  the count too (1459 against 1388 cells: one run each, and the count swings by more than that).
- In the default scene without an oil spring, the springs' l and L make almost no oil (0.04 units by 3 minutes: the
  linkers go into crusts and membranes first).

**Switches** (rules panel, group "Oils and water (step C12)"; panel only): **oils and water** (the master: the oil's and
soap's reactions, the separation, fusion, the look) · **phase separation** (off: everything only spreads) ·
**amphiphiles** (off: no heads put on or taken off, no rim pull, no skin) · **membrane fusion** · **oil tool drops**
(oil, oil + soap, soap). View panel (look): **oil films drawn**, **polarity wash** (also part of the machinery, Shift+4).
URL: `?oil=0`, `?phase=0`, `?amphi=0`, `?fusion=0`, `?oilspring=oil|emulsion|soap`, `?polarity=1`.

**Knobs** (`moire.oil.params`; four in the panel): `gain` (9: the pull; below about 4 nothing separates), `full` (1.5 atoms
per R²), `blur` (2 pixels: the smoothing, the rims' roundness), `tailVol` (1: soap's tails count as oil), `filmFull` (0.6),
`skin` (4), `kOil` (2 R²/s), `kCrack` (0.01), `kHead` (1), `kUnhead` (0.5 /s), `fuseK` (1 /s); the look: `filmAlpha`
(0.55), `lineW` (1.1), `irid` (0.7: how much the rim's colour drifts), `gloss` (0.7), `amphLine` (1), `polAlpha` (0.45).
`await moire.oil.stats()` reads the grid back and finds the droplets (8-connected pixels with rho at least a half), the
rings among them (a droplet around a patch of water that does not reach the dish's edge: vesicle-like) and where the soap
sits (on rims, inside oil, in water).

**The census.** An OIL line in the entropy panel:

    OIL  oil 863 · soap 64.1 · droplets ~16 (49.5 R²) · oil in droplets 95% · soap on boundaries 70%

(oil and soap in the dish, in units; droplets from the Euler number of the oily pixels, counted on the GPU from 2 × 2 quads,
so a ring counts 0, and their mean area; the oil's share inside droplets; the soap's share on rims, where rho is between
0.15 and 0.85; with fusion acting also `fused …/s`). On a phone `OIL 863 · soap 64.1 · drops 16 (49.5 R²)`. The F overlay
adds the switches and knobs, every substance's polarity, and the census in full. `moire.sample()` includes `oil.*` and the
last `stats()` as `oilstats.*`.

**How it is computed.** The grid holds 16 channels (13 before): `heat_common.wgsl`'s `NGRID`; the cells' stock keeps 13
(`NCH`, `NCH_CELL` in `src/matter.js`), so the cells' code is unchanged but for skipping the open dish's reactions and the
fusion block. The oil's 4 blocks (rho, film, obar, the smoothing's half way) sit behind the two copies of the substances
(the heat buffer grew by 10 blocks of the grid: 6 for the new channels' two copies, 4 for the oil). The matter ledger of the
new channels and the oil's counters live at `LG_OIL` (words 23040 on; `LEDGER_WORDS` grew to 25 600, words 22528 to 23039
left free); `lg_mc` maps a channel's ledger word. The reaction table holds up to 32 (30 now). Struct MatterP grew to 688
bytes, ChemP by `fuse` (its reactions from byte 128), the springs' uniform to 28 floats a spring, the draw uniform to 336
bytes; the paint pass writes a third texture. Old snapshots (13 substances) load: the grid's blocks are matched by name and
the new channels start empty.

**Checked** (the books): a 360 s run at MAX (seed 5, `experiments/conditions/c12/check.json`) through oil, oil + soap and soap
springs, N (60 s), a wash (100 s), a resize to 1000 × 700 (150 s), G (200 s), a resize back (220 s), new springs of every kind
(240 s), switching phase separation, amphiphiles, fusion and the master off and on and the polarity view (260 to 310 s), and a
snapshot saved and loaded at once (330 s: exact): atoms and charge rounding exactly 0 and the energy's between −0.014 and +0.056
(in 4.4 M), except in the one sample taken in the same paused instant as each resize (the old grid not yet drained: atoms 1277
and 1575; 10 s later 0 again; the same as in step C10). The first try of this check stopped at the resize with a GPU error from
the drawing's timing probe (`src/neon.js`: it recorded its commands, waited for the queue, and submitted them after a resize
had replaced a buffer they used; on a busy GPU the wait is long): the probe now records right before it submits, and the
check passed. Every other run above: atoms and charge 0 in every sample, energy within ±0.09. A snapshot saved before step C12
(`experiments/tissue/configs/c10-end-lb-100-al/snapshot.json`, 13 substances) loads with `?snap=` and runs 60 s with atoms and
charge 0. No WebGPU errors in Chrome (headless), at phone size (390 × 844, touch: the toolbar wraps into two rows with the
drop, a tap on it and two taps on the dish drop two oil springs, the panel shows the short OIL line) or Firefox (headed,
1600 × 1000, oil + soap and soap springs in the default scene).

**Cost (speed).** Measured as the earlier steps were (headless Chrome, 2000 cells, seed 3, MAX, the mean speed reached from 40
to 150 s, `experiments/conditions/c12/speed.json`), alternating, but with the GPU shared by up to eight other workers' runs the
whole time, so the numbers say little: the commit before C12 ×0.49 and ×0.60, C12 ×0.47, C12 with `?oil=0` ×0.68. No cost
shows above that noise. What it costs in principle: in the default scene (almost no oil) only the three more channels in the
loops (empty ones are skipped) and 10 more grid blocks of memory (about 4 MB: a grid of 396 × 247 at 1280 × 800); while oil or soap is in the
dish, three more dispatches per tick (the oil's share and the smoothing, 2 × 11 reads a pixel) and every polar channel's
spreading through the Scharfetter-Gummel path (two exponentials an edge). Worth measuring again on a quiet GPU.

## Step C12b: lipid membranes

The user, 2026-11-15: "Lipids should be connected with elasticity. In the membrane." Then, unsure: "I just know that bacteria
have a lipid membrane." So, closer to real cells: the membrane of step C6c (a weave of linkers) becomes a LIPID layer. SOAP (the
amphiphiles of step C12: a charged head on an oily tail) is the bilayer itself; OIL slips in between the soap's tails and
stiffens it (as cholesterol and hopanoids do); CRUST builds a rigid, brittle WALL outside it (as a bacterium's cell wall). How
stiff each side is follows from what it is made of, by the polarity numbers of step C12, never by a number set per molecule.

**What it looks like.** In the clean view the membranes now say what they are made of, inside the existing neon tubes. A **soap** membrane is a
thin **pearly** tube whose colour drifts softly along it and in time (pinks, greens, blues over the cell's own colour, like the
soap films of step C12). An **oily** membrane (soap with oil between its tails) is a **deeper, glossier** tube: a little wider,
more saturated in the cell's colour, with a sharper white-hot core. A **walled** cell has a flat, crisp **amber rim of crust**
outside its tube, laid as small bricks (a light ll crust amber, a heavy LL one deeper brown; a partial or cracked wall shows as
scattered bricks), and its tube sits a little further in, so walled cells in a tissue are separated by their crust like plant
cells. In motion: soap cells wobble slower and further when shoved, oily ones less, walled ones hardly at all, and a shoved
walled cell loses bricks (its wall cracks). Pictures (`experiments/keep/c12b/`): `lab-soap-oily-walled.jpg` (the same 40
cloned cells with a soap, an oily and a walled membrane, side by side), `lab-stir-soap-oily-walled.jpg` (the same just after a
stir), `lab-warm-soap-oily.jpg` (soap and oily membranes in a warm dish: pearly against deep red-orange).

**The make-up.** Each of the six sides of a cell holds five kinds of molecule, in its own words of the stock (32..61): soap glL
(+1), soap tlL (−1), oil lL, light crust ll and heavy crust LL. What a side wants comes from four genes:
- **thickness** (C6c's gene, unchanged): bilayer molecules per R of membrane; a side wants thickness × its rest length (1.1 r);
- **oil share** (C6c's MIX gene, `memb.x`, now read as oil per soap, 0..1): of the bilayer, oil/(1 + oil) is oil and the rest
  soap; a soap molecule holds at most one oil between its tails (`oilCap`), so oil beyond the soap there is shed;
- **wall** (`lip.x`, new): the crust wanted, as a share of a full wall (a full wall holds as much crust as the bilayer holds
  lipid); **wall row** (`lip.z`): its heavy (LL) share;
- **head** (`lip.y`, −1..1): which head the soap the cell makes carries (+1 all glL, −1 all tlL).
The small **stiffness gene** stays. Founders: the oil share is the old mix gene's values (so most founders are nearly pure
soap and a quarter oily, 0.55 to 0.9); a quarter of the founders (1, 5, 9 of 12) build walls (0.4 to 0.9 of a full wall), the
rest at most a trace; heads anywhere from mostly − to mostly +. Mutation: small additive steps (0.03 to 0.04 a birth). The genome
grew from 52 to 56 floats (`Bio.lip`).

The **integrity** of a side (step C6c's: leak, hold, softness, bursting) is now its bilayer's: soap plus the oil between its
tails, over what the thickness asks. The wall does not seal.

**Stiffness, derived.** From the polarity numbers (`polarity()` in `src/matter.js`; head = the charged atoms' share, tail =
the chained linkers' share; soap glL: 1 head atom, 2 tail atoms; oil lL: 0 and 2):

    packing   = (tail atoms / head atoms over the side's bilayer) / (pure soap's: 2 / 1)      1 for pure soap, 2 for one oil per soap
    heat      = 2 / (1 + T / Tref)                                                           2 cold, 1 at Tref (3), ~1/T hot
    bilayer k = packing × heat × (soft + (1 − soft) × integrity) × sqrt(thickness / tRef) × the stiffness gene
    side k    = bilayer k + wall cover × (4 − bilayer k)                                     a crust is a crystal: the stiffest (4)

(clamped to 0.25 .. 4; `soft` and `tRef` are C6c's knobs). Each honeycomb corner's spring (step C6c) takes the mean of its two
sides' k (omega² × k, the damping × sqrt k: every cell keeps its damping ratio, so a soft cell wobbles slower and further). In
the default scene the dark part of the dish is about 1 to 2 (heat per R²) and the spot 8 to 10: pure soap 1.2 to 1.5 in the dark
and about 0.5 in the spot; with one oil per soap twice that; a full wall 4. The same **fluidity**, 1 / (1 + bilayer k), also sets
how fast a side reseals (its bilayer rebuilds at repK × 2 / (1 + k)) and how exposed it is to bites (× 2 / (1 + k)): soap is
soft, wobbly, quick to heal and easy to bite.

**Supply.** In this order, every tick, in the eat pass:
- **fusion** (the C12 switch "membrane fusion", now for soap too): a side short of soap or oil takes it from the dish under the
  cell as it is, up to `fuseK` (1) of its shortfall per s; free (self-assembly: no bond changes); soap of the head the gene
  prefers first, then the other;
- the **builder**: what is still short is MADE from the stock's atoms: soap = a head (g or t by the head gene, the other if that
  one is short) + l + L, oil = l + L, crust = l + l or L + L, in that order (bilayer first). Each molecule pays its bonds' sparks
  from the battery (soap 0.625, oil 0.375, ll 0.25, LL 0.5) and releases its bonds' energy (soap 0.25, oil 0.75, ll 0.5, LL 1),
  both as heat at the cell (the reaction table's numbers: no new constants). A cell with an empty battery builds nothing;
- **shed**: a side holding more than shedAt (1.25) × what it wants lets the extra into the dish whole (where it gathers into soap
  films and oil droplets, or sits as crust).
Bursts and deaths spill the membrane's molecules into the dish as they are (matter exact). With the lipid membranes switched
off at runtime every lipid is shed (at shedK, 1 per s) and the C6c weave takes over; switched on, the old weave keeps only the
walls' glue (below) and sheds the rest into the stock.

**Bites, derived from the atoms** (C6c's rule, generalised): a free reactive atom outside a side bites the chains of its own
row, so each lipid by the linkers its chain holds: soap and oil (l + L) by both light and heavy atoms, a light crust (ll) only by
light atoms, a heavy crust (LL) only by heavy ones; at kBite × the atoms' concentration × the side's length × that kind's share
of the side's linkers × exp(−its chain's spark / (theta × T)) (chain sparks: ll 0.25, soap and oil 0.375, LL 0.5). The WALL is
outside: the bilayer is exposed only where no crust covers it (× (1 − cover)), and a fluid bilayer more than a packed one
(× 2 / (1 + k)). A bite pulls the molecule out whole into the dish. So a heavy (LL) wall shields a soap bilayer from the free
light atoms completely; a light (ll) wall is itself eaten by them.

**Brittle walls.** A wall CRACKS where its cell is jolted: when a corner's speed over its own wobble's angular frequency (the
swing it is in, as a share of r) exceeds `crackAt` (0.1), half the crust of its two sides breaks off per tick into the dish.
Slow packing does not crack a wall; a stir, a crowd pushing through, a division next door does.

**Charge.** The soap heads carry charge: a membrane's glL count +1 each, its tlL −1, in the cell's net charge (field B's q, the
substrate's field), and, with the dipoles on (step C6d), each side's heads stay on that side (the mobile charge moves round them).
The books count the membrane's molecules as their atoms (exact as before).

**The walls' glue (C10, C11).** Adhesion molecules are still built from linkers in the C6c weave's words: with the lipid
membranes on, those words hold ONLY the glue (no membrane of their own), woven in the wall's row (`lip.z`), with the same
sparks, upkeep and free base glue as in step C11. So glue and membrane are separate materials, both from the stock.

**The books.** Atoms and charge: the membranes' molecules count as their atoms in the cells' ledger (g, t, l, L), so every move
(fusion, building, bites, sheds, cracks, bursts) is exact to the count. Energy: the lipids' chemical energy (below the free
atoms': soap −0.25, oil −0.75, ll −0.5, LL −1 per unit) is summed on the GPU (LG_LIP_E, 64-bit) and counted as stored; the
builder's sparks and released energy go to heat; fusion, bites, sheds, cracks and spills move molecules with their energy.

**Switches** (rules panel, group "Lipid membranes (step C12b)"; panel only): **lipid membranes** (the master; off = the C6c
linker membrane exactly as before) · **heat fluidises** · **walls crack** · **soap heads charge**; knobs **soap stiff at**
(Tref), **wall cracks at**, **lipid fusion**. URL: `?lipids=0`, `?lipheat=0`, `?crack=0`, `?lipheads=0`. Old snapshots load
with the lipid membranes off and run as saved. Console: `moire.lipids.params` (on, heat, crack, heads, tRef 3, crackAt 0.1,
crackLoss 0.5, fuseK 1, oilCap 1, kMin 0.25), `moire.lipids.look` (pearl 0.55, gloss 0.5, rim 0.22, rimBright 0.8, brick
0.42), `await moire.lipids.stats()` (per founder lineage and lit/dark: genes, what the membranes hold, stiffness, cover, battery).

**The census.** A LIPIDS line in the entropy panel:

    LIPIDS  soap 20.4 (+11.2 −9.2) · oil 4.2 · wall 3.1 · genes: oil 0.21 wall 0.19 · walled 12% · stiffness 0.62 · per s: made 1.2 fused 0.1 bitten 0.3+0.1 cracked 0.05 · lit: oil … | dark: oil …

(the molecules in all membranes, units; the mean oil share and wall genes; cells whose wall covers at least half; the mean side
stiffness; per s: made from atoms, fused from the dish, bitten out of the bilayer + the wall, cracked off; in the light and in
the dark: the oil gene, stiffness and temperature). On a phone `LIPIDS soap 20.4 · oil 4.2 · wall 3.1 · stiff 0.62`.

**How it is computed.** `cell_eat.wgsl`: `plan` (the integrity, the bites, the heads on the side charges), `eat` (fusion, the
builder, cracks, sheds, the stiffness and the look into `Cell.lip`, the heads in the net charge), `give_back` and `split` (spills
and a newborn's share r / (r + r_parent) of each side), `ledger` (books and census). `cell_step.wgsl`: each corner's stiffness from
`Cell.lip` (Fields.memb bit MB_LIPID). The Cell record grew from 288 to 312 bytes (`lip[6]`: per side 8 bits each of stiffness / 4,
the wall's heavy share, the bilayer's oil share, the wall's cover), the stock from 32 to 64 words, struct EatP by `lp[9]` (1648
bytes), the Draw uniform by `lip`, `lip2`, `lipInk[3]` (944 bytes); the ledger uses the words step C12 left free (22528..23039).

**Experiment 1: the tissue lab** (`experiments/tissue/c12b.py`, conditions `experiments/conditions/c12b/lab-*.json`; 40 cloned
cells, no mutation, no turnover, the C11 lab's uniform glue (adhesion 0.8, lever 0.2, turning on), soap, oil and linker springs at
the cluster for 30 s, a stir through it at 82 s; 640 × 400 CSS px at 3 device px; one run each). The same cells with three
membranes, and two of them in a warm dish (the whole dish lit, no day cycle):

| membrane | dish T | stiffness (80 s) | wall cover | corner speed at rest (R/s) | shape change (/s) | contacts per cell | during the stir: stiffness, corner speed | wall after the stir |
|---|---|---|---|---|---|---|---|---|
| soap | 0.4 | 1.19 | – | 0.18 | 0.021 | 6.4 | 0.31, 1.85 | – |
| soap + one oil per soap | 0.3 | 2.72 | – | 0.19 | 0.012 | 5.5 | 0.52, 1.42 | – |
| soap + a full wall | 0.4 | 3.49 | 0.77 | 0.22 | 0.012 | 7.0 | 1.68, 1.48 | 0.39 (0.53 at 120 s) |
| soap, warm | 6.6 | 0.62 | – | 0.30 | 0.020 | 6.5 | 0.29, 1.76 | – |
| soap + oil, warm | 6.4 | 1.27 | – | 0.25 | 0.017 | 7.2 | 0.46, 1.71 | – |

Plainly: the derivation does what it says (oil doubles the stiffness, heat halves it, a wall takes it near the top), and the
stirred cells' outlines change most where the membrane is soap (shape change 0.021 against 0.012 per s at rest). The stir itself
heats the dish for a moment, so every bilayer goes soft while it is stirred (stiffness 0.3 to 0.5); the wall holds better
(1.7), and half of it cracks off (cover 0.77 → 0.39), then grows back as far as the cell still holds linkers. The pictures show the
difference best as colour and line (pearly thin soap, deep glossy oil, amber brick walls); the wobble shows in motion (the run's
clip, `clips/`, not kept). All clusters held together (40 of 40, contact persistence 0.95 to 1); the membrane's make-up did not
change whether the tissue links, only how its cells move and look.

**Experiment 2: the default scene** (seeds 3 and 7, 20 min at MAX, lipid membranes on and `?lipids=0`; conditions
`default-on.json`, `default-off.json`):

| run | cells (5 / 10 / 20 min) | soap in all membranes (20 min) | mean integrity (20 min) | bursts/s (mean) | ENTROPY (20 min) | ORDER (20 min) |
|---|---|---|---|---|---|---|
| on, seed 3 | 1406 / 1712 / 579 | 0.52 | 0.03 | 0 | 18.5 M | 0.231 |
| on, seed 7 | 1132 / 1697 / 664 | 0.31 | 0.01 | 0 | 20.7 M | 0.238 |
| off, seed 3 | 1250 / 1511 / 746 | (C6c weave) | 0.84 | 3.7 | 17.6 M | 0.222 |
| off, seed 7 | 1554 / 1549 / 480 | (C6c weave) | 0.53 | 0.6 | 18.0 M | 0.217 |

**In the default scene the cells can hardly build lipid membranes.** Every soap and oil molecule needs a heavy linker L, and the
default springs' L is almost all locked in heavy crust (LL) within minutes (the C6c finding, now decisive): at 4 minutes all the
cells together held 0.28 units of L against about 100 units of soap a culture of a thousand would want. So the bilayers stay
nearly empty (integrity 0.00 to 0.03 against 0.5 to 0.8 for the C6c weave), the tubes are drawn thin and dim (unbuilt), no
membrane bursts (none is ever whole), and the walls that the walled founders build from light linkers (0.27 per s) crack off
in the jostling colony about as fast (0.2 per s). The culture's count, ENTROPY and ORDER are the same within the run-to-run swing
(the count crashes every night in both, the day cycle). The lineage genes drift the same way with and without lipids (the wall
gene rose from 0.19 to 0.44 to 0.51 with them and to 0.37 to 0.45 without, where it does nothing): hitch-hiking on the founders'
other genes, not selection. To see lipid membranes in the default scene, give it lipids: drop soap and oil with the oil tool next
to the colony (experiment 3), or a slow heavy spring (experiment 4).

**Experiment 3: heat** (seed 3, 20 min; the default scene plus a soap and an oil spring dripping 5 s of every 30 s in the hot spot
and the same at the colony's far, cool rim; `heat-on.json`, `heat-off.json`). With lipids to take up, the membranes fill: soap in
all membranes 15 units at 5 minutes, 24 at 20 (+12.5 −11.6: the heads balance), oil 7.8, mean integrity 0.11 → 0.43; fusion
brings 1.6 molecules per s, the builder only 0.04 (still no L in the cells), bites take 1.2 per s back out of the bilayers; bursts
1.1 per s against 3.6 per s with the C6c weave fed the same oil. Stiffness, in the light (the spot, temperature 7 to 14) and in the
dark (2 to 3):

| t | lit cells | lit T | lit oil gene | lit stiffness | dark cells | dark T | dark oil gene | dark stiffness |
|---|---|---|---|---|---|---|---|---|
| 5 min | 817 | 13.6 | 0.15 | 0.28 | 612 | 3.1 | 0.20 | 0.45 |
| 10 min | 861 | 7.0 | 0.30 | 0.36 | 687 | 2.5 | 0.24 | 0.53 |
| 15 min | 661 | 5.2 | 0.29 | 0.41 | 425 | 2.6 | 0.31 | 0.68 |
| 20 min | 568 | 11.0 | 0.34 | 0.39 | 307 | 3.3 | 0.38 | 0.61 |

**No homeoviscous adaptation showed.** The hot cells are softer (0.3 to 0.4 against 0.45 to 0.7) only because heat fluidises
their bilayers; the oil share gene is no higher in the spot (0.34 against 0.38 at 20 minutes), and by then one lineage (founder 9)
had taken the whole dish, so there were no separate hot and cool lineages to compare. (The cool supply at the far rim was mostly
left alone: the colony drifts into the spot.) With `?lipids=0` founder 1 took the dish instead: one run each, so nothing can be
read into it. Picture: `heat-on-600s-colony.jpg` (the fed colony at 10 minutes, at the screen's own scale: the tubes pearly and
iridescent where the soap is).

**Experiment 4: the oxygen hook.** (seed 3, 20 min; the oxygen retry's springs: a never-drying light spring and a heavy one dripping 2 s of every
20 s, spotlight; `oxygen-on.json`, `oxygen-off.json`). The free light atoms build up as in the oxygen runs (g and t about 140 each at
5 minutes, 480 at 10, 1070 at 20; the same with `?lipids=0`). But the slow heavy spring's L still goes to crust, so again the cells
build almost no bilayer (soap in all membranes 0.04 to 0.19 units, integrity 0.00): what soap they fuse is bitten straight back out
(fused 0.11 to 0.31 per s, bitten out of bilayers 0.11 to 0.31 per s, the same numbers), and the light crust walls are bitten too
(0.1 to 0.2 per s). So the hoped-for story (vandals eating soft soap membranes, wall-building or oily lineages rising) **did not
show**: there were no soap membranes to eat. The wall gene fell (0.39 at 10 min → 0.30 at 20) where it rose with the C6c weave
(0.41 → 0.75, where it does nothing), and one lineage (founder 1, mostly − heads) held the whole dish; one run each, so this is no
evidence of selection. With `?lipids=0` the C6c weaves were bitten through and burst often (15 to 37 per s), with lipids nothing
burst (no membrane was ever whole). The culture was larger with lipids at 20 minutes (2305 against 2008 cells): one run each.
The obvious next try is the same set-up with a soap spring next to the light spring.

**Checked** (the books; `experiments/conditions/c12b/check.json`, seed 5, 420 s at MAX): soap, oil, emulsion and linker springs,
a quarter of the cells given a wall and oil (30 s), N (60 s), a wash (100 s), a resize to 1000 × 700 (150 s), G (200 s), a resize
back (220 s), springs of every kind (240 s), every new switch off and on at runtime and the membrane chemistry, fusion, bites and
elasticity too (255 to 340 s), a snapshot saved and loaded at once (380 s: exact). Atoms and charge rounding exactly 0 in every
sample except the two taken in the same paused instant as each resize (the old grid not yet drained: atoms 2086 and 1997, as in
steps C10 and C12; 10 s later 0 again); energy rounding between −0.033 and +0.007 in 4.4 M. Every 20-minute run: atoms and charge
0 in every sample, energy within ±0.10 in 17 to 21 M. A snapshot saved before C12b (`experiments/tissue/configs/c11-end-lb-t1`:
cells of 72 words, genomes of 52, stocks of 32) loads with `?snap=`, the lipid membranes off ("saved before step C12b: lipid
membranes off (as it ran)"), and runs 60 s with atoms and charge 0. No WebGPU errors in Chrome (headless, every run above; at phone
size 390 × 844 with the rules panel open at the new group, the panel showing the short LIPIDS line) or in Firefox (headed, 1280 ×
800, the default scene and 40 cells given soap, oil and walls). Not bit-repeatable: every comparison above is one run each.

**Cost.** Not measured on a quiet GPU (the GPU was shared with a long oxygen run all the while; the runs reached ×2.5 to ×15). In
principle: the eat pass reads and writes 30 more words per cell and runs the bites, fusion, builder, cracks and sheds per side;
the stock doubled (64 words), the Cell grew by 24 bytes; the oil's grid passes now run whenever membranes hold lipids (their
channels stay active).

**Known issues and open questions.**
- The default scene's chemistry leaves no heavy linker for soap, so lipid membranes are rare there unless soap or oil is given.
  Options for the user to decide (none is a rule yet): drop a soap or emulsion spring in the default scene; let some free L escape
  the crust (weaker crystal seeding for LL); or let the builder make soap from what is common. Left as found.
- Walls in a dense, jostling colony crack about as fast as they are built; in a quiet tissue (the lab) they hold.
- The head gene drifts but nothing selects it yet (heads balance in the colony: +12.5 −11.6).

## C12b supply: cells graze crust

The problem C12b found: in the default scene the cells could not build lipid membranes. Every soap and oil molecule needs one
heavy linker L, and within minutes nearly all the L in the dish is locked in heavy crust (LL), so the bilayers stayed empty
(integrity 0.00 to 0.03). The fix (Claude's call, CLAUDE.md "SUPPLY FIX"): **cells graze the crust under them**. No new
chemistry and no new numbers per molecule: the crust is taken in as it is, and chains are cracked back into linkers by the
reaction table's own reverse reaction, paid as the symmetry rule of step C6 says.

**What it looks like.** Little, at the scale of the whole dish: the crusts under the colony thin out (the dish holds 120 to 140
units of light crust after 15 minutes instead of 235, and 190 to 205 of heavy crust instead of 230), and about one cell in ten
now has a whole membrane, drawn as the pearly soap tube of step C12b (glossier where it holds oil) instead of the thin dim tube
of an unbuilt membrane. A few cells carry amber crust walls again (wall in all membranes up to 16 units, against 0.2 to 0.5).
Pictures: `experiments/keep/c12c/graze-on-close.jpg` and `graze-off-close.jpg` (the colony over the springs at 10 minutes, seed 7,
3 device px per CSS px): with grazing many outlines are crisp bright tubes, some pearly, some with an amber crust rim; without, the
tubes are thin and dim (unbuilt) and the cells read as green cores in faint rings.

**The rule** (in the builder's block of the eat pass, `cell_eat.wgsl`, LPF_GRAZE; after fusion, before the builder):
- a cell's want: its wall's shortfall of light and of heavy crust (as the genes ask), and the linkers its bilayer lacks (each soap
  and oil molecule needs one l and one L; what the stock already holds counts);
- it takes up to `fuseK` (the lipid fusion knob, 1 per s) of that shortfall per s from the crust in its 3 x 3 pixels (a "take", as
  everything the cells draw from the dish);
- crust asked for the wall goes into the wall **whole** (the wall is crust: self-assembly, no bond changes, nothing paid);
- the rest is **cracked** into linkers in the stock: ll -> l + l, LL -> L + L, uphill, the battery paying the chain's bond energy
  (0.5 for ll, 1 for LL: it becomes the linkers' chemical energy) and its spark (0.25, 0.5: heat), exactly the table's numbers, the
  heavy chains first; grazed crust the battery cannot crack waits in the stock as crust and is expelled with the sediment that
  tick (a cell never keeps crust in its stock).
Switch: rules panel, Lipid membranes, **cells graze crust**; URL `?graze=0`. Old snapshots load with grazing off. The LIPIDS line
says `grazed …/s`; the F overlay and `moire.sample()` (`lipids.rate.grazeL`, `grazeH`, `grazeWall`, `crackL`, `crackH`,
`crackPaid`) the details.

**Experiment: the default scene, grazing on and off** (`experiments/conditions/c12b-graze/`, seeds 3 and 7, 15 minutes at MAX,
headless Chrome on the GTX 1650, one run each):

| run | cells 5 / 10 / 15 min | mean integrity 15 min | whole membranes | soap / oil / wall in membranes (units) | crust in dish ll / LL | ENTROPY 15 min | ORDER |
|---|---|---|---|---|---|---|---|
| grazing, seed 3 | 1411 / 1819 / 745 | 0.12 | 98 | 7.4 / 3.0 / 2.0 | 140 / 204 | 12.5 M | 0.227 |
| grazing, seed 7 | 1057 / 1453 / 994 | 0.08 | 98 | 16.9 / 5.5 / 8.8 | 124 / 187 | 12.5 M | 0.231 |
| no grazing, seed 3 | 1482 / 1550 / 906 | 0.007 | 0 | 0.1 / 0.1 / 0.3 | 237 / 229 | 14.5 M | 0.245 |
| no grazing, seed 7 | 1370 / 1644 / 1335 | 0.001 | 0 | 0.2 / 0.1 / 0.2 | 236 / 229 | 15.1 M | 0.256 |

Grazing takes 7 to 25 units of crust per s by 10 to 15 minutes and the batteries pay 2.5 to 5.7 energy units per s for cracking;
50 to 100 times more soap gets into membranes, and the first whole membranes of the default scene appear. ORDER is a little lower
(the crust patches, the most concentrated matter in the dish, are eaten); the entropy is lower too, but the count swings by more
between runs than the two differ, so nothing can be read into it. No membrane burst in either. The books: atoms and charge
rounding 0 in every sample, energy within −0.11 to +0.06.

**Why it is not enough: integrity stays near 0.1, far from the 0.3 hoped for.** Two reasons, measured:
1. **The two linkers never meet in one cell.** A soap molecule needs a head (g or t), one l and one L. In the default scene the light
   linkers chain into light crust at the light spring and the heavy ones into heavy crust at the heavy spring, 144 px (about 11
   cell diameters) apart. A diagnosis every 5 minutes read every cell's stock: with grazing, 145 to 373 cells hold heavy linkers
   and 530 to 1230 hold light ones, but only 1 to 26 hold both (and a head); the L-holders listed hold 15 to 700 counts of L and 0 to 9 of l.
   A cell on the heavy crust cracks LL and has L but no l; one on the light crust the other way round; and an unsealed membrane
   leaks what it took in before it could be carried far (step C6c's hold rule: no closed membrane, no full stock): the
   chicken-and-egg of building a membrane with a leaky one.
2. **Bites cap the bilayer even when supply is plenty.** The co-location test (`same-on`, `same-off`: both springs dropped at one
   place, 8 minutes): soap and oil now form in the open where l meets L, fusion brings 2 to 9 units of soap per s into the
   membranes, and integrity rises to 0.19 (0.13 without grazing) at 4 minutes, then settles at 0.12 to 0.13 as the colony grows:
   bites take out as much soap as fusion brings (the same numbers to within 10 %, 2 to 8 units per s). Soap is the fluid, exposed part
   of the bilayer (x 2 / (1 + k)), and the free light atoms around a busy colony bite it. (C12b's experiment 3, with soap and oil
   dripped in, reached 0.43; the bites were the limit there too.)

The smallest derived changes that would help, for the user to choose (none made): a mixed spring (light and heavy linkers from
one place: a scene change, not chemistry, and the test above shows it lifts integrity to only 0.12 to 0.19); cells carrying
crust in their wall and cracking their own wall when the bilayer is short (a store that does not leak; the same reaction, so
derived, but it trades the wall for the bilayer); or nothing: a thin membrane is what this dish can afford, and the oxygen
story (step C12c) may change the bites anyway.

## Step C12c: excited waste

The oxygen retry found why breathing never ran: the free light atoms the harvesters throw away carry no energy (they are the zero
of the table), so breathing a rich fuel with one (t + gT -> gt + T) releases only the step between two fuels (0.75), while burning
the same gT releases 2.25. Real oxygen holds part of the sunlight that made it, which is why breathing beats fermenting. The user
chose the "charged waste" fix: **a light atom freed by light leaves excited**, holding part of the photon.

**What it looks like.** Where light frees light atoms (around the light spring under the spot, wherever hard light breaks fuel,
inside harvesting cells), a faint glitter of tiny **hot red-orange sparks** appears over the dust: hotter and whiter than the dim
threat-red of the ordinary free atoms, each spark flickering on its own phase, thinning out and dimming as the haze fades back to
ground atoms. It is sparse by design (at most one spark per small grid square, fewer where there is less), and in the default and
oxygen scenes it is thin: a few sparks around the light spring and the spot's rim. With the haze forced thick (a lifetime of 600 s)
it becomes an orange dust cloud around the springs. Pictures (`experiments/keep/c12c/`): `haze-sparkle-on.jpg` and
`haze-sparkle-off.jpg` (a light and a heavy spring in an empty corner of the lit dish, close up, the sparkle drawn and not).

**The rule as built** (`src/excited.js`, `src/matter.js` EXCITED and the table, `matter.wgsl`, `cell_eat.wgsl`):
- **Which reactions excite.** Every light-driven reaction of the table that frees a light giver or taker: the four uphill swaps
  (gt + T -> gT + t*, gt + G -> Gt + g*, gT + G -> GT + g*, Gt + T -> GT + t*: in the open by the dish's light, and in cells by a
  pigment's photon, the harvesting swap engines) and hard light breaking a fuel (gt -> g* + t*, gT -> g* + T, Gt -> G + t*; GT frees
  only heavy atoms). Heavy atoms are never freed excited, so there are two new substances, **g\*** and **t\***. Making fuel by light
  and the soap heads frees nothing; cracking crust and oil by hard light frees linkers, which have no excited form. A storer (an
  uphill engine paid by the battery, no photon) frees a ground atom: no light, no excitation.
- **How much it keeps.** E* = share x the photon's SURPLUS, the part that was heat until now: the uphill swaps are all driven by
  visible 1 (photon 2) and step up by 0.75, so the surplus is 1.25 for each of them. share = 1/2 (URL `?exshare=`), so **E* = 0.625**
  (taken as the smallest surplus of the reactions that excite, so every one of them can pay it; hard light breaking a fuel has 5 +
  1.5 to spare; rounded down to 1/16, so one count of g* carries 10 whole heat counts and the books stay exact). The rest of the
  photon is heat, as before. The share is fixed for the page: the excited atoms already made hold that much.
- **Substances.** g* and t* are channels 16 and 17 on the grid and words 28, 29 of every cell's stock (with exchange words 40, 41).
  They are the same atoms as g and t in every other way: row, group, charge (+1, −1: the charge field and its drift treat them
  alike), speed (they spread and pass membranes at the light atoms' rate; every per-channel number the shaders read for them is
  their ground twin's). The ledger counts their energy (E* each) as stored chemical energy wherever they are.
- **Fading.** An excited atom fades back to its ground atom by itself, its E* as heat where it is, at 1 / `life` x (1 + T / `hot`)
  per s (T the temperature there): `life` 30 s in a cold dish, `hot` 4, so about 10 s in the lit spot. The haze is rich but
  temporary.
- **Reacting.** Every reaction takes a light giver or taker from the POOL of ground and excited ones (the excited ones in proportion,
  rounded at random), so they react as their ground atoms do, at the same rates. Whatever reaction takes an excited atom also
  releases its E*:
  - through a cell's **engine** (any genome engine that uses a light giver or taker: the breathing swaps t + gT -> gt + T,
    g + Gt -> gt + G, g + GT -> gT + G, t + GT -> Gt + T, and fuel making) into the **battery**, less the engines' `ineff` share
    (25 %) as heat, as far as the battery has room (the rest heat). So **breathing gT with t\* banks 0.75 + 0.625 = 1.375** before
    ineff, and the gt it leaves can still be burned for 1.5: 2.875 in all, against 2.25 for burning the gT outright;
  - in any **uncontrolled** reaction (in the open; loose inside a cell, the heat-driven reactions of step C5; biting a membrane) as
    **heat on the spot**: the excited haze heats what it touches, a worse poison than the ground haze. An excited atom that bites a
    membrane (steps C6c and C12b) spends its E* on it: it is put back as its ground atom and the heat goes to the cell.
  - the soap builder (step C12b) takes ground heads only, and **pumps do not move excited atoms** (a pump's slot names a ground
    substance; an excited atom passes the membrane only by permeability). Both are choices to keep the rule small.
- **Off** (`?excited=0` or the rules panel): light frees ground atoms as before; excited atoms already there keep fading. From the
  start, with it off, nothing is ever excited and the chemistry is exactly the previous one (the pool of a light atom and an empty
  twin is the light atom).

No rule names breathers, oxygen or poison.

**The panel.** An EXCITED line:

    EXCITED  haze g* 0.82 · t* 0.79 in the dish, 0.18 in cells · per s: made 1.76 (light 1.70, pigments 0.06) · faded 0.29 · eaten by engines 0.23 · breathing 0.007 swaps banks +0.005 (excitation +0.08) vs burning +187 · as heat: faded 0.18, loose 0.76

(units of substance, and energy units per s: "banks" is what the swap engines put into batteries, "excitation" what all engines
gained from excited atoms, "burning" what the burn engines put into batteries). On a phone `EXCITED g* … t* … · breathing +…/s vs
burning +…/s`. The F overlay has every counter. `moire.sample()` includes `excited.*` (`excited.inDish`, `excited.rate.eBreath`,
`excited.rate.eEngine`, ...) and, as before, `cells.rate2.eSwap` (breathing events per s) and `engines.*` (the strategies' census).

**Switches and knobs.** Rules panel, group "Excited waste (step C12c)": **excited waste**, **excited lifetime**, **fades twice as fast
at**, and the share (shown; set by URL). View panel: **excited haze drawn**. URL `?excited=0`, `?exshare=`, `?exlife=`, `?exhot=`,
`?exlook=0`. Console: `moire.excited.params` (on, life, hot), `.look` (on, density, flicker, bright, radius, ink), `.table` (share,
surplus, energy).

**How it is computed.** The grid holds 18 channels (`NGRID`); every per-channel uniform of the shaders still holds 16, and an excited
channel reads its ground twin's (`gc()` in `heat_common.wgsl`). The springs' uniform keeps its disc's pixel count in `amt[19]` (it was
`amt[16]`). The ledger grew by 2176 words (`LEDGER_WORDS` 27776): the matter ledger of channels 16 and 17 (`lg_mc`), the cells' g* and
t*, and the counters (8 counts and 6 energies). ChemP grew by `ex` (its reactions from byte 144). The drawing reads a fourth texture.
Old snapshots (16 substances) load with the excited waste off; their grid's blocks are matched by name.

**The oxygen conditions again** (EXPERIMENTS.md, "Oxygen with excited waste"; `experiments/conditions/c12c/`: the oxygen retry's
springs, spotlight seeds 3 and 7, spotlight with the uphill swaps x15, the whole dish seed 3; excited waste on and off; 40 minutes
at MAX; one run each). Plainly: **breathing still does not run, and breathers do not rise.** The excited haze is thin: 1.2 to 2
units in the dish under the spot against 1000 to 3400 units of ground free light atoms (0.07 %; up to 0.8 % under the whole dish).
The free light atoms the dish is full of are not the light's waste: they come from the light spring and from every burner's
exhaust, ground, hundreds per s, against 1 to 7 per s freed excited by light. So a breathing engine, which takes its light atoms from
the cell's pool, gets an excited one about once in a thousand events: per event breathing an excited atom now beats burning (2.875
against 2.25 per gT), on average it gains 0.0006. Breathing ran at 0.02 to 0.09 swaps per s with it on and 0.04 to 0.06 with it
off; the excitation all engines banked was 0.1 to 0.3 % of burning, mostly through the harvesters' own fuel-making engines. One
large difference, in one run: under the whole dish the cells carrying a light-driven uphill swap rose to 52 % of the colony with the
excited waste on, against 2.5 % with it off (their own fuel makers bank their excited waste: light reaches the battery in two steps);
it needs another seed before it means anything. Nothing burst (the C12b membranes are rarely whole), so the haze had nothing to
poison. Entropy, ORDER and the count were the same within the runs' swing. The books: atoms and charge 0 in every sample, energy within
-0.14 and +0.28 in 47 to 180 M.

**Checked.**
- The books (`experiments/conditions/c12c/check.json`, seed 5, the whole dish lit, the uphill swaps x15, 420 s at MAX): springs of
  every kind, a quarter of the cells walled and oily, N (60 s), a wash (100 s), a resize to 1000 x 700 (150 s), G (200 s), a resize
  back (220 s), new springs (240 s), the excited waste off and on, its look off and on, its lifetime at 3 s and 300 s, `hot` 0.5,
  grazing off and on, the lipid membranes, the membrane chemistry, the engines and the chemistry each off and on at runtime (255 to
  345 s), a snapshot saved and loaded at once (380 s: exact). Atoms and charge rounding exactly 0 in every sample except the two taken
  in the same paused instant as each resize (the old grid not yet drained, as in steps C10 to C12b; 10 s later 0 again); energy
  within -0.095 and +0.001 while 15 M came in. Up to 10 units of excited atoms in the dish and 2 in the cells during it.
- Old snapshots: one saved at commit 035d3e9 (C12b with grazing, 16 substances; `reload-old.json`) loads exactly, the excited waste
  off ("saved before step C12c: excited waste off (as it ran)"), and runs 60 s with atoms and charge 0; the C11 lab snapshot
  (`experiments/conditions/c12b/reload-old.json`) loads with the lipid membranes and the excited waste off.
- Consoles clean: headless Chrome (every run above), phone size (`tools/shot.py --mobile`, 390 x 844, the toolbar and the rules panel
  open, the panel showing the short EXCITED line), headed Firefox (1280 x 800, the whole dish lit, the EXCITED line, g* in the dish).
- Not bit-repeatable: every comparison is one run per seed.

**Known issues.**
- The share of the photon an excited atom keeps is fixed for the page (`?exshare=`): changing it with excited atoms in the dish would
  change the energy they hold. A snapshot saved with another share says so when it loads, and its energy books will not match.
- Pumps do not move excited atoms, and the soap builder takes ground heads only (choices to keep the rule small; README above).
- With the excited waste on, light can reach a battery in two steps (a harvester's own engine eats its excited waste). The user's rule
  "light never charges the battery" holds for the photon itself; this route goes through a substance and an engine, as the C12c spec
  asks, and is small (0.1 to 0.3 % of burning in these runs). Worth the user's judgment.
- The excited channels spread wherever light givers or takers are, even when they are empty (2 of 18 channels: a little speed).


## Step C13: fields as genes and guides

The user (CLAUDE.md, C13): "I envisioned the field just to guide the underlying interactions. Maybe we let them mutate their different
fields more." So every field number a cell uses is now its own gene and mutates, and what a cell feels of field A on each side of its
membrane GATES what it does (its glue per side, its pumps and engines, which way it divides, which way its front turns), each through
its own gene that starts near 0, so guidance has to evolve. The direct push is one more gene, so a lineage can come to push less and
guide more. Back to the moire as the heart of the look.

**What it looks like.** In the clean view nothing new is drawn: the change is in how cells sit, divide and shine. **Colour by guide**
(V, the sixth view; `?view=guides`) fills each body in its STRONGEST gate's ink, as strongly as that gene is: ivory glue (as a matured
junction's whitish wall), teal pumps, the burn green for engines, lilac division, the partner's yellow for turning, grey for a cell
whose gate genes are all small (every founder starts grey); and it shades each side's tube by what that side FEELS of field A, bright
where the field is high and dark where it is low, so the landscape each cell is guided by shows round its rim. With **the machinery**
(Shift+4) the halftone dots of the fields are now drawn from each cell's own beat: a lineage whose lever gene has drifted draws its own
ring spacing, and the lattice dots inside each cell follow its own lever and angle genes. The panel has a **GUIDES** line (each gate
gene's mean and spread, the push gene, which gate is strongest where, how much the cells feel) and a **FIELD GENES** line (each field
gene's mean, and the median beat period).

In the tissue lab each gate shows by itself (TISSUE.md, "C13: fields as guides, each gate alone"; pictures in `experiments/keep/c13/`):
- **division** (`lab-division-defaultbeat.jpg`): a clone growing from one cell grows ROUND when its daughters go along the felt gradient
  (it points to the clump's middle), a long column when they go by the inherited front alone, and sprawls when they go across;
- **turn** (`lab-turn-longbeat.jpg`): polar cells (front sticky) whose fronts turn up the gradient pack into one sheet; turned away, they
  fall into a loose ring of little trefoils;
- **glue** (`lab-glue-longbeat.jpg`): sides stickier where the field is high make a tighter sheet whose middle is a flower of narrow
  wedge-shaped cells (the moire's rosette pressed into the honeycomb); the other way, a looser sheet of straight rows;
- **engines and pumps** (`lab-engines-longbeat.jpg`): run slower where the field is high and the middle cells' battery cores shrink to
  dark centres while the rim stays full.
None of them makes stripes along the beat rings in a cloned lab culture: every cell is alike and feels the same rings, so a gate only
scales what the cells do (by where they sit in the clump). And every gate is weak with the default beat: a packed cell feels little of
field A there (its neighbours' bright cores and dark rings cancel along its sides), about a quarter of what it feels with the long beat.

**The rules as built** (`src/guides.js`, `cell_common.wgsl` Bio, `cell_step.wgsl`, `cell_eat.wgsl`):

- **Field genes.** Every number a cell uses for its fields is now its own gene (Bio words 56..67), and mutates at every birth:
  - field A: **lever** (x the global lever 0.4: how far the cell's lattice is from the medium's, so its BEAT PERIOD; x 0.25..4, drifting by
    about 4 % a birth), **emission** (x, 0.1..3), **sensing gain and sign** (x, -2..2: it drifts through 0, so a lineage can come to run
    from what its ancestors sought), **tuning width** (x tuneW, 0.2..4: how picky its receptor is), **lattice angle** (an offset from the
    key, +-0.5 rad, about 1 degree a birth: the field's lattice turns, the key itself, the cell's identity and adhesion match, does not);
  - field B: **lever**, **emission**, **sensing gain and sign** (as A's), and a **pickiness** (0..4; 0 = it feels every cell's B, as
    before; above 0 only cells whose B lattice is like its own, a Gaussian in the difference of the two B beats), **lattice angle**;
  - the partner A' (step 8; it is A's sine twin, so its lattice, lever and tuning are A's): a **share** (-1..1: how far the cell turns its
    beat from A into A', by share x 90 degrees of phase; at 1 its bright core becomes the partner's ring) and a **sensing gain and sign**
    (x step 8's push along the phase current and its sideways push).
  The founders carry today's values (x 1, offset 0, pickiness 0, share 0), so with mutation off nothing changes. The grid's scatter and
  the drawing have no genome, so the step copies what the beat needs into the Cell every tick (words 78..81, half floats, as deltas from
  today's values); the landscape (the machinery's halftone dots) and the lattice drawn inside the cells are made from each cell's own beat,
  so a lineage with its own beat period draws its own rings.
- **Guides.** What a cell feels on each of its six membrane sides is the exact segment integral sensing always computed (field A, with
  the sensing gene's gain and sign); `s_k = tanh(felt_k / ref)` (-1..1; ref 2.3, about the felt value at which the push saturates) is
  written into the Cell every tick (8 bits a side) and GATES, each through its own gene (-1..1; the founders' within +-0.05, so
  guidance must evolve; drifting 0.04 a birth, as the walls' genes):
  - **glue**: each side's adhesion (step C10's pattern) x (1 + g s_k), before the maturity and the cost: a side that feels the field
    high is stickier (g > 0) or less sticky (g < 0), and pays for it as any glue does (linkers, upkeep);
  - **pump**: both pump slots' rates x (1 + g s), s the mean of the six sides (the field at the cell);
  - **engine**: the three engine slots' rates x (1 + g s) (with them their upkeep and the pigments' depth);
  - **division**: the division axis (step C11's front-based axis) is pulled toward the felt GRADIENT (the direction the push would go;
    g > 0: the daughter lands up or down the gradient) or across it (g < 0), by |g| x the gradient's strength (tanh of the push it would
    give over the push's saturation), the two axes blended as doubled angles;
  - **turn**: the front turns toward the gradient (g > 0) or away from it (g < 0), at turnRate (1 rad/s) x g x the gradient's strength x
    the sine of the angle between them; with step C11's glue turning on (the default) the body turns (front and outline), else the front
    alone. Needs the patterned walls (the front is theirs).
  Every factor is bounded (0..2; the turning at most 1 rad/s). Nothing is placed by hand; no rule says where to stick or which way to
  divide.
- **Push.** Field A's direct push x the **push gene** (0..2; 1 = as before), so a lineage can come to push less and guide more.
- **Neutral control** (`?gatenull=1`): the gate genes and the push gene still mutate and drift but act on nothing (the field genes still
  act), to tell selection from drift.
- **Not gated:** field B's and the substrate's forces, the dipoles, and step 6's conversion (it still reads the A felt without the sensing
  gene). Turnover births (the fixed-count life cycle) are placed as before; only divisions (step C9) take the division gate.

**Switches** (rules panel, group **Fields as guides (step C13)**; panel only, no keys are free): **field genes**, **glue gate**, **pump
gate**, **engine gate**, **division gate**, **turn gate**, **push gene**, **neutral control**; knobs **felt reference** (`ref`) and
**turn gate rate**. URL: `?fgenes=0`, `?gateglue=0`, `?gatepump=0`, `?gateengine=0`, `?gatediv=0`, `?gateturn=0` (`?gates=0`: all five),
`?pushgene=0`, `?gatenull=1`, `?gateref=x`, `?gateturnrate=x`, `?view=guides`. Console: `moire.guides.params`, `.look`, `.census`; the genes
by name for the lab: `moire.genome.setAll({ gateGlue: 1, leverA: 1.5, ... })` (names in "Tissues" below).

**The census.** The panel's GUIDES line: each gate gene's mean ± spread (`·off` where the gate is switched off), the push gene, the share of
cells whose strongest gate is each one and of unguided ones, how much the cells feel (`felt`: mean |s| at the cell; `sides`: how
differently the six sides feel; `gradient`: the guidance strength), and the gates' marks: **contacts on felt** (the mean s of a cell's
touching sides minus that of all six; + = the contacts sit where the field is high), **front·gradient** (mean cos between the front and the
felt gradient; 0 by chance), **divisions |cos|** (between each division's axis and the felt gradient; 0.64 by chance). The FIELD GENES line:
every field gene's mean (and spread) and the median beat period (in bins: below 2, 2-3, 3-4.5, 4.5-7, 7-10, 10-15, 15-25, above 25 R). On a
phone one short line. Counted on the GPU on the frame's last tick (Stats.fg, 64 words; two of them, the divisions, run on); in `moire.sample()`
as `guides.*`. `experiments/tissue/c13-evo.js` measures how PATCHY each gene is in space (its correlation between touching neighbours).

**Layout and snapshots.** Bio 56 → 76 floats (304 bytes), Cell 78 → 84 words (336 bytes: the beat's gene words and the felt sides),
Fields 416 → 432, Stats 8768 → 9024, Draw 944 → 1056 bytes. A snapshot from before C13 loads with the new Cell words empty (today's values),
its genomes' field genes at today's values and the field genes, gates and push gene **off** (the note says so), so it runs on as saved
(checked: `c11-pol-lb-t1-100`, 100 cells, still one tissue after 40 s; run `experiments/conditions/c13/reload.json`).

**Experiments** (headless Chrome, GTX 1650; one run each, not bit-repeatable; tables `experiments/summaries/c13-evo-table.md`, plots
`experiments/summaries/c13-guides/` and `c13-fgenes/`, runs `experiments/runs/c13/`):

1. *Each gate alone in the tissue lab*: TISSUE.md, "C13: fields as guides, each gate alone" (above in plain words; 28 runs).

2. *Field genes only* (the default scene, 2000 cells, division, mutation; every gate and the push gene off; 20 minutes; seeds 3 and 7;
   against the same with the field genes off too, where they drift without effect): **no visible tiling by beat period.** The field genes
   spread fast (by 10 minutes the lever factor's spread is 0.4 to 0.8, the emission's 0.5 to 0.9: in the spotlight the hard light
   multiplies every mutation by about 4), but the median beat period stays in the 4.5 to 7 R bin in every run, and the neighbour
   correlation of the lever gene (how patchy it is) is 0.14 to 0.38 with the genes acting and 0.11 to 0.62 without: lineages sit
   together (every gene, acting or not, has 0.03 to 0.6: that is just relatedness), not sorted by their beat. In a packed colony the
   fields' halftone dots are hidden (they show only round loose cells), and the lattice drawn inside each cell, which does follow its
   own lever, is too fine to read at that scale (`evo-fgenes-s7-machinery-close.jpg`: a close-up with the machinery, busy rather than
   tiled). One faint hint: where the field genes act the sensing gain stayed near 1 (0.91 to 1.56 at the end of the six runs where it
   acts) while in the two runs where it does not it drifted to 0.13 and 0.92; two controls are too few to call it selection.

| at 20 min (cells; entropy; ORDER) | lever A | sense A | emit A | lever A patchiness |
|---|---|---|---|---|
| field genes, seed 3 (401; 15.9 M; 0.21) | 0.91 ± 0.72 | 1.09 ± 0.55 | 0.71 ± 0.59 | 0.21 |
| field genes, seed 7 (510; 18.0 M; 0.22) | 1.03 ± 0.42 | 0.91 ± 0.75 | 1.79 ± 0.93 | 0.14 |
| genes off, seed 3 (445; 16.1 M; 0.22) | 0.89 ± 0.43 | 0.13 ± 0.42 | 2.18 ± 0.70 | 0.12 |
| genes off, seed 7 (1519; 16.6 M; 0.23) | 1.01 ± 0.31 | 0.92 ± 0.39 | 1.33 ± 0.63 | 0.22 |

3. *Full C13 against the neutral control* (the defaults against `?gatenull=1`; 25 minutes; seeds 3 and 7): **no gate moved beyond
   neutral drift.** Every gate gene wanders far from 0 within 5 to 10 minutes in all four runs (means up to ±0.6, spreads 0.4 to 0.6),
   but the same genes wander as far in the control, and in no consistent direction:

| at 25 min | cells | entropy (rate) | ORDER | glue | pump | engine | division | turn | push | front·gradient |
|---|---|---|---|---|---|---|---|---|---|---|
| full, seed 3 | 591 | 26.2 M (17.4 k/s) | 0.21 | −0.40 ± 0.44 | +0.12 ± 0.50 | −0.34 ± 0.37 | +0.33 ± 0.41 | +0.45 ± 0.42 | 1.15 ± 0.63 | 0.04 |
| full, seed 7 | 362 | 20.6 M (12.0 k/s) | 0.21 | −0.14 ± 0.46 | −0.09 ± 0.47 | +0.40 ± 0.45 | −0.02 ± 0.59 | +0.62 ± 0.40 | 0.36 ± 0.36 | 0.07 |
| neutral, seed 3 | 320 | 19.4 M (13.3 k/s) | 0.20 | −0.17 ± 0.55 | +0.42 ± 0.54 | +0.58 ± 0.42 | +0.03 ± 0.59 | +0.54 ± 0.47 | 0.33 ± 0.27 | 0.00 |
| neutral, seed 7 | 436 | 22.9 M (15.0 k/s) | 0.20 | +0.12 ± 0.55 | +0.56 ± 0.40 | −0.19 ± 0.52 | +0.39 ± 0.47 | −0.62 ± 0.39 | 1.45 ± 0.47 | 0.00 |

   Plainly: the turn gene ended positive in both full runs (+0.45, +0.62; the colony's fronts then lean slightly up the gradient, 0.04 and
   0.07 against 0.00 in the control), but one control run went as far (+0.54) and the other as far the other way (−0.62); the push gene
   fell in one full run and in one control run. So the gates' genes drift by hitchhiking on the winning lineages (as the walls' genes did
   in C10 and C11), and selection, if any, is weaker than that drift in 25 minutes. Both full runs ended with more heat out than their
   controls (26.2 and 20.6 M against 19.4 and 22.9 M: one each way), the colony at 25 minutes 591 / 362 against 320 / 436: no difference
   beyond the runs' spread. ORDER 0.20 to 0.21 in all. Atoms and charge rounding exactly 0 in every sample of the eight evolution runs.

   **What it looks like** (`evo-full-s3-guides-t600.jpg`, `evo-full-s3-guides-close.jpg`): in the guides view the colony is a stained-glass
   patchwork of LINEAGES by their strongest gate: a yellow (turn) lineage filling the spot, green (engine) and teal (pump) ones round it,
   ivory (glue) and lilac (division) islands, every tube shaded bright on the sides that feel the field high, and in the middle a whorl of
   small dark cells round a point. The neutral control looks alike (`evo-null-s3-guides-close.jpg`: the same patchwork of lineage colours, a looser rim at that
   moment and no whorl): the patchwork is the lineages, not the guidance.

**Checked.** The books: a 700 s run at MAX (seed 5; `experiments/runs/c13/c13-check`) through N, a wash, a resize to 1000 × 700, G, a
resize back, two new springs, every C13 switch off and on at runtime (field genes, each gate, the push gene, the neutral control), every
C13 gene set by hand (gates ±1, push 0.3, lever 2, sensing −1, pickiness 2, share 0.5, ...), step 8's rules on and off with them, the guides
view, and a snapshot saved and loaded at once (exact): atoms and charge rounding exactly 0 and the energy's between −0.0007 and +0.044, except
in the two samples taken in the paused instant of each resize (atoms 781 and 316, the known artefact of steps C10 and C11; 10 s later 0
again). (After G only a handful of cells were left in that run, so the switches were toggled at full load in the smoke run too:
`experiments/conditions/c13/smoke.json`, 1700 cells, every switch, the neutral control, the genes by hand, a snapshot: exact, rounding 0.)
The 28 lab runs and the 8 evolution runs: atoms and charge 0 in every sample. No WebGPU errors in headless Chrome (also at phone size
390 × 844: the short GUIDES line, the rules panel's new group) or headed Firefox (1280 × 800, the guides view with the neutral control).

**Cost (speed).** Measured on a quiet GPU (no other runs; the user's Firefox open in the background), headless Chrome, the default scene,
seed 3, MAX, one run each: 2000 cells ×6.48 before C13 and ×5.93 with it (mean speed reached 40 to 150 s; −8 %), 10 000 cells ×1.47 and
×1.36 (20 to 60 s; −7 %). Where it goes, in principle: the Cell and the genome records are larger (every cell's step reads its genome and
each touching neighbour's, the scatter and the drawing read the Cell), the step writes the felt sides and the beat's gene words every tick,
and the census adds a few dozen atomic adds per cell on the frame's last tick.

**Known issues.** The default beat gives the gates little to read in a packed colony (felt 0.1 to 0.2); the long beat four times as much. The
lattice inside each cell follows its genes, but a packed colony hides the fields' dots, so lineages with different beat periods are hard to
see even with the machinery. The turn gate needs the patterned walls (the front is theirs). Field B's tuning gene (pickiness) only matters
where cells feel B; the partner's genes only with step 8's rules on.

## Step C12d: electrons

The user, 2026-11-16: "the main thing about oxygen is how it binds to things so easily"; then "on the linking we make the givers give
spare electrons and the takers take (basically electron orbitals)"; then "remember to add different energy levels to different
orbitals". The old table of step C4 ("a bond is a battery that light charges") made every giver + taker bond UPHILL: free atoms were
the calm state, so nothing grabbed, and breathing could never beat burning (the oxygen retry and C12c). This step rebuilds the bonds
around ELECTRONS. Past experiment numbers stop being comparable (the user accepted). The old table stays behind `?electrons=0`.

### The table, on paper (designed and checked before any shader was touched)

Still derived from ROW and GROUP only; nothing is set per substance. Energies are counted from the top: **all atoms free = 0**, every
bond goes DOWN from there (settled matter has negative energy; free atoms are the high, restless state). Every number is a multiple
of 1/16 (the books are integer: one count of a substance carries 16 x E heat counts).

**The ladder of levels (orbitals).** Each group has a core PULL Z (giver 5/4, linker 5/2, taker 11/2: the giver's core hardly holds
its spare electron, the taker's pulls hard on its empty slot). Shell k of an atom sits at -Z / 2^(k-1): each shell half as deep as
the one inside it. A row-r atom has shells 1..r filled (its outermost, shell r, is the VALENCE shell: the one that bonds) and shell
r+1 empty above it (where light can lift an electron). So **each row adds a shell, and outer shells sit higher and hold looser**:
row 1 has 2 levels, row 2 has 3 (a full core, the valence, the empty one above). Trace (row 3) has a closed shell: no grip, no bond,
no absorption.

| atom | levels (shell 1, 2, 3) | valence | GRIP | atom gap (valence to the empty shell) |
|---|---|---|---|---|
| g (light giver) | -1.25, -0.625 | -1.25 | holds its electron at 1.25 | 0.625 |
| G (heavy giver) | -1.25, **-0.625**, -0.3125 | -0.625 | holds at 0.625: **gives most easily (metal-like)** | 0.3125 |
| l (light linker) | -2.5, -1.25 | -2.5 | shares at 2.5 | 1.25 |
| L (heavy linker) | -2.5, **-1.25**, -0.625 | -1.25 | shares at 1.25 | 0.625 |
| t (light taker) | -5.5, -2.75 | -5.5 | **pulls at 5.5: the hardest grabber (oxygen-like)** | 2.75 |
| T (heavy taker) | -5.5, **-2.75**, -1.375 | -2.75 | pulls at 2.75 | 1.375 |

GRIP is the valence level: for a giver how tightly its spare electron is held (heavier = looser), for a taker how hard its empty slot
pulls (lighter = harder), for a linker the level it shares.

**Bonds.** Two kinds, from the same levels:
- an electron FALLS (any bond with a giver or a taker; the DONOR is the partner whose valence sits higher): released = donor's level -
  acceptor's level, + 1/4 when both are of the same row (shells of one size overlap best). Like with like (g + g, t + t): no bond.
- linkers SHARE (linker + linker): released = 1/4 x (row + row) (bigger shells overlap more), as the old chains.
- A bond has a lower (bonding) level, where the electron now sits, and an upper (anti-bonding) level: for a falling electron the
  donor's empty shell (the electron, lifted, is back on its donor, excited); for a shared pair the two levels split evenly. So the
  **bond gap** = released + the donor's atom gap (falling), = released (sharing).
- SPARK (activation) as before: 1/8 x (row + row) of the bond made or broken.

**Light is absorbed only where a photon matches a gap**: a substance absorbs a band when one of its gaps lies within 1/2 of the band's
photon (bands: warm 1, visible 1 = 2, visible 2 = 3, hard 5; the nearest band if two). So every substance has its own absorption
bands, from its levels: colour from the ladder.

| substance | kind | energy | bond gap(s) | absorbs | spark |
|---|---|---|---|---|---|
| gt | **mineral** (water-like) | -4.5 | 5.125 | hard | 0.25 |
| gT | **fuel** (its electron still sits high) | -1.5 | 2.125 | visible 1 | 0.375 |
| Gt | **mineral, the most settled** (rust-like) | -4.875 | 5.1875 | hard | 0.375 |
| GT | **fuel** | -2.375 | 2.6875 | visible 2 | 0.5 |
| ll, LL | crust | -0.5, -1 | 0.5, 1 | warm (dark: it warms) | 0.25, 0.5 |
| lL | oil | -0.75 | 0.75 | warm | 0.375 |
| glL | soap (+) | -2.25 (head 1.5 + tail 0.75) | 2.125, 0.75 | visible 1, warm | 0.25 |
| tlL | soap (-) | -4 (head 3.25 + tail 0.75) | 4.5, 0.75 | hard, warm | 0.25 |
| free g, l, L, T | atoms | 0 | 0.625, 1.25, 0.625, 1.375 | warm | - |
| free t | atom | 0 | 2.75 | visible 2 | - |
| free G | atom | 0 | 0.3125 | nothing | - |

"Fuel" and "mineral" are not labels: a compound is FUEL when a free light taker would still take its electron and release energy (gT:
3.0, GT: 2.5), a MINERAL when its electron already sits in the deepest slot (gt, Gt: nothing can take it). The drawing colours them
by that.

**Excited states.** A caught photon lifts an electron: the substance is EXCITED, holding the photon. It lives far shorter than a tick,
so it is resolved in the tick it was made (C12c's lasting excited atoms are folded in here: with electrons on, g* and t* stay empty,
because the free light taker itself is now the high, restless state the excited waste was invented for). In that instant it:
1. **reacts** (photochemistry): if it meets a partner, any UPHILL reaction of the table it takes part in whose rise + HALF its spark
   (excited: the spark is lower) the photon covers; the photon pays the rise, the rest is heat. Share `yRx` (1/2) when such a
   reaction exists;
2. **fluoresces**: falls back by emitting the next LOWER band (Stokes shift: absorb high, emit low; visible 1 emits warm, invisible);
   the difference is heat, the emitted light leaves the dish. Share `yFl` (2/5) of what does not react;
3. or turns into **heat**: the rest.
Warm light only ever makes heat (warm is heat only, Part C): the crust, oil and free linkers absorb it (dark matter warms in the light).

So under the spotlight: **soap tlL and the minerals glow sky blue** (hard in, visible 2 out: the fluorite / optical-brightener look),
**fuel GT and free t glow gold** (visible 2 in, visible 1 out), gT and glL absorb visible 1 and re-emit warm (they look dark).

**The reactions** (every one both ways: SYMMETRY; downhill by heat with its spark, uphill by light in the open, by a pigment or the
battery in a cell). Energy change of the downhill direction:

| family | downhill (by heat) | released | uphill (by light in the open) |
|---|---|---|---|
| bond | g + t -> gt | 4.5 | gt -> g + t: hard (5 >= 4.5 + 1/8) |
| bond | g + T -> gT | 1.5 | gT -> g + T: visible 1 (2 >= 1.5 + 3/16) |
| bond | G + t -> Gt | 4.875 | Gt -> G + t: **none** (5 < 4.875 + 3/16): only life can split it |
| bond | G + T -> GT | 2.375 | GT -> G + T: visible 2 (3 >= 2.375 + 1/4) |
| swap (breathe) | t + gT -> gt + T | **3.0** | gt + T -> gT + t: absorbed by gt, hard |
| swap (breathe) | t + GT -> Gt + T | 2.5 | Gt + T -> GT + t: absorbed by Gt, hard |
| swap | G + gT -> GT + g | 0.875 | GT + g -> gT + G: absorbed by GT, visible 2 |
| swap | G + gt -> Gt + g | 0.375 | Gt + g -> gt + G: absorbed by Gt, hard |
| trade (two compounds swap partners) | gT + Gt -> gt + GT | 0.5 | gt + GT -> gT + Gt: absorbed by GT, visible 2 |
| chain | l + l -> ll, L + L -> LL | 0.5, 1 | (crust absorbs warm only: cells crack it, as C12b's grazing) |
| oil (open) | l + L -> lL | 0.75 | (warm only) |
| head (open) | g + lL -> glL, t + lL -> tlL | 1.5, 3.25 | glL: visible 1; tlL: hard |

The engines a genome can carry are all of them except the open dish's oil and heads: 11 uphill (4 splits, 4 uphill swaps, the uphill
trade, 2 cracks) and 11 downhill (4 bonds, 4 swaps, the trade, 2 chains), 22 in all. A downhill engine that uses a free light taker t
(t + gT, t + GT, g + t, G + t) is BREATHING (census and the counter `cells.rate2.eSwap`); the other downhill ones (no t) FERMENT
(`eBurn`); the chains FORM.

### The checks (with numbers; none of these is written as a rule)

- **(a) heavy giver + light taker is the most settled**: Gt releases 4.875, more than gt 4.5, GT 2.375, gT 1.5. It follows from the
  ladder: G's electron sits highest (-0.625), t's slot lowest (-5.5).
- **(b) light giver + heavy taker is fuel**: gT releases only 1.5; its electron sits at -2.75 (T's slot), 2.75 above where a free t
  would take it.
- **(c) breathing beats everything**: for gT, a free t releases 3.0 (t + gT -> gt + T); the other ways: a free G 0.875, trading with
  Gt 0.5, breaking it is uphill (-1.5). For GT: t 2.5; nothing else takes it downhill. For a free giver as fuel: g + t 4.5 against
  g + T 1.5. Any reaction that ends with the electron in t's slot releases the most, because t's slot is the lowest level of the
  ladder (the taker's step between rows, 2.75, is larger than the giver's, 0.625, so a taker swap always beats a giver swap).
- **(d) photosynthesis**: a harvester with a visible 2 pigment runs gt + T -> gT + t (+3.0, one photon of 3 pays it exactly; the
  spark 0.375 from the battery) or Gt + T -> GT + t (+2.5, 0.5 of the photon heat): a settled mineral split, fuel made, a free light
  taker thrown out. With a visible 1 pigment the battery pays the missing 1.0. In the open the minerals absorb only hard light (they
  are clear in visible light), so without life only hard light makes fuel and t from them.
- **(e) harvesters must burn**: unchanged engines: a photon pays only what goes into the bonds, the spark always comes from the
  battery, only downhill engines fill it. A harvester must also breathe or ferment.
- **(f) life without oxygen**: the vent (below) drips free heavy givers G and the fuels gT, GT; the mineral spring drips gt.
  Fermenting runs downhill with no t at all: G + gT -> GT + g (0.875), G + gt -> Gt + g (0.375), g + T -> gT (1.5),
  gT + Gt -> gt + GT (0.5). So cells can live at a vent in the dark, slowly.
- **(g) crust, oil, soap**: l + l, L + L, l + L chain downhill by heat (0.5, 1, 0.75, as before); soap heads now go on downhill
  (1.5, 3.25) where a free g or t meets oil. The lipid builder's numbers (each lipid's bonds released, positive) follow.
- **(h) charges exact**: the electron picture gives the same rule as before (a giver that gave its electron is +1, a taker that took
  one -1, linkers 0, bonds neutral); every reaction keeps each atom's group, so charge is conserved exactly. Kept as it was.
- **(i) the swaps survive and rank**: t + gT -> gt + T (3.0) > t + GT -> Gt + T (2.5) > G + gT -> GT + g (0.875) > G + gt -> Gt + g
  (0.375): the light taker's swaps (breathing) first, the heavy giver's (fermenting) after.
- Every reaction balances to the heat count (light in = heat out + change of the bonds' energy + light re-emitted) and conserves
  charge; src/matter.js checks this when it loads.

**What was adjusted on the way.** First draft: a linear ladder (each row adds a fixed step) with the same step for givers and takers:
the taker swap and the giver swap then released the same (both the row step), so (c) and (i) failed. Making the step come from the
pull (each shell half as deep: the taker's step 2.75, the giver's 0.625) fixed both. Second: with gap = released energy alone, the
minerals absorbed visible 2 and visible light split water in the open (abiotic oxygen everywhere); taking the anti-bonding level at
the donor's empty shell (gap = released + the donor's atom gap) moved the minerals to hard light and left visible light to the fuels
and the pigments.

**Springs** (no free reactive atoms of row 1; light plus what springs carry is the energy in; any free t in the dish is made by light
or life): tap mode 2 is now a **MINERAL spring** (water-like gt + the linkers l, L that build crust, oil and membranes), tap mode 3
a **VENT** (fuel-like gT, GT, free heavy givers G, a little trace). The springs' energy (negative: settled matter) is counted in the
ledger as before (`chem.added`). With `?electrons=0` the springs drip what they did.

### As built

**What it looks like.** Under the spotlight the dish is now speckled with **tiny steady lights**, like a fluorescence microscope
image: **gold** ones where fuel GT and free light takers t (the oxygen) catch visible 2 and re-emit visible 1, **sky blue** ones
where the water-like mineral gt, the rust-like Gt and the minus soap catch hard light and re-emit visible 2. They sit at fixed places
(no flicker: an excited state lives far shorter than a frame) and thin out where there is less matter or less light; outside the
light nothing glows. The vent (tap mode 3, a green ring) is ringed with green fuel dust and gold lights and a few silver trace
sparks; the mineral spring (tap mode 2, a slate-blue ring) grows an oil droplet with its iridescent rim and a brown crust halo
around it (its linkers chain at once). Settled minerals are quiet dust: water-like gt a cool slate, rust Gt rust-brown. The cells
look as before; their engine parts keep their kinds' inks (breathing engines in the swap red, fermenting in the burn green).
Pictures: `experiments/keep/c12d/` (below and EXPERIMENTS.md "Electrons").

**Code** (README "Files": `src/electrons.js`; the table in `src/matter.js`): everything above is derived when the page loads and
checked (balance, charge, symmetry, 22 engines); `?electrons=0` builds the old table, and the derivation of the old table was
compared value by value with the previous commit (node, both modules: every substance, reaction and engine identical).
- The grid keeps its 18 channels (g* and t* stay empty with electrons on). The reactions grew to 38 (the shaders hold 48: ChemP
  `rx` and `el`, its reactions from byte 160). Each reaction's `open` word carries the excited states' bits (an excited state's
  event, photochemistry, the band it emits).
- `react` books a fluorescence event's photon rest as heat and only that as light caught (the emitted light passes on): the energy
  books stay exact. Warm light is caught by whatever has a warm gap (`dark` per channel, all 16 channels) and is heat.
- `paint` works out, as `react` shares the light, how much each pixel re-emits per tick in visible 1 and visible 2 (texture D x, w;
  y, z the minerals), and `matter_draw.wgsl` draws the lights (`glow`) and the minerals' dust.
- Cells: the engines are the 22 of the table (`ENG_COUNT` patched into the shaders by `setShaderConst`); pigments are unchanged (a
  gene picks the band: a pigment is the cell's own molecule whose gap matches that band); the C5 burner (fuel -> atoms) would be
  uphill and is not available with electrons; smell weighs each compound by what a free light taker would release from it
  (`smellW`: gT 3, GT 2.5, minerals 0); the census counts breathing engines as eating (strategies harvest / eat / both / other).
- A bug the electrons showed: the lipid builder booked the plus soap's release for both soaps (equal in the old table: 0.25); the
  minus soap now books its own (4 against 2.25), and the energy rounding went from +2.4 to about 0.01.
- Founders (`src/genome.js`): no free t at the start, so the four habits became: eaters (g + t -> gt and a fermenting engine),
  "both" (a visible 2 pigment splitting gt -> g + t and the burn g + t -> gt), photosynthesisers (gt + T -> gT + t and Gt + T -> GT + t
  with visible 2 pigments, a small burn), and others (a chain maker, the breather t + gT -> gt + T, a fermenter). A first set built
  on G + gT starved (gT is split by visible light and swapped away at once: 0.05 energy per s into all batteries against 26 with the
  old table); this set gives 15 to 19 per s.
- Snapshots record `electrons`. One saved before step C12d (or with the other table) opened by `?snap=` makes the page reload itself
  with `?electrons=` set to its table, and runs as saved; loading one from the console into a page of the other table refuses with
  a message saying which `?electrons=` to use (the table is fixed for the page).
- The rules panel group **Electrons (step C12d)**: electrons (reloads the page with the other table), fluorescence, excited states
  react (photochemistry), absorption depth, share that reacts, share that glows; the view panel: **fluorescence glow drawn**. The
  panel's ELECTRONS and LIGHT lines (replacing EXCITED):

      ELECTRONS  free t (oxygen) 82.3 · G 86.5 · fuel 174 · minerals 112 (rust 13.9) · batteries from breathing +0/s, fermenting +0/s
      LIGHT  absorbs: hard gt Gt tlL · V2 t GT · V1 gT glL · warm g l T L ll LL lL glL tlL · excited 79.0/s → react 15.6, glow 25.3, heat 38.0 · fluorescence out 53.0/s (gold 40.7, blue 10.9)

  (what absorbs which band among the substances in the dish now; the excitations per s and where they go; the fluorescence leaving
  the dish, energy per s). The F overlay prints the whole table (levels, gaps, bands, every reaction and engine). `moire.sample()`
  has `electrons.*` (`electrons.freeT`, `electrons.rust`, `electrons.rate.eBreath`, `.eFerment`, `.photo`, `.glow`, `.eGlow`, ...).

**The experiments** (EXPERIMENTS.md "Electrons"; conditions `experiments/conditions/c12d/`, summaries `experiments/summaries/c12d-*`,
pictures `experiments/keep/c12d/`):
- **The substrate alone** (one cell, the whole dish lit, a mineral spring and a vent, 6 min): a starfield of steady sky-blue and gold
  lights over the dish; an oil droplet with an iridescent rim and a crust halo at the mineral spring; green fuel dust and gold lights
  round the vent. Hard light splits the water-like mineral in the open, so free t piles up without life (207 units in 6 min, frozen
  in the cold dark); the vent's free G catches it as rust (0 -> 148).
- **The default scene** (20 min, seeds 3 and 7): with electrons the colony crashes harder at first (300 to 560 cells at 5 min against
  1300 to 1600 with the old table) and recovers to 1100 to 1800 at 20 min (the old table's falls to 560 to 620). Both end almost all
  "both": with electrons, cells that split gt with a pigment and burn g + t back. Battery income the same size (70 to 113 per s).
- **The oxygen story** (no spring of free atoms; a never-drying mineral spring and a slow vent; spot and whole dish; seeds 3 and 7;
  40 min): breathing RUNS now (60 to 180 events and 200 to 670 energy per s into batteries, against 0.02 to 0.09 events in C12c), but
  as a loop inside each cell: nearly every cell splits water with a pigment (selection moved the pigment from visible 2 to HARD light,
  whose photon pays the whole split) and burns its own g + t back. The haze stays at 50 to 90 under the spot and builds under the whole
  dish (to 500 by 40 min); rust grows all the time (to 170 to 250); oxygen also ends up as the minus soap tlL (to 320 units, a sink
  nobody wrote). True breathers of fuel (t + gT -> gt + T) are carried by 19 and 1425 cells at small rates: passengers, not a lineage
  living on it.

**Checked.**
- The books (`check.json`, seed 5, the whole dish, 420 s at MAX): springs of every kind, N, a wash, two resizes, G, the electrons'
  switches and knobs, grazing, lipids, membranes, engines and the chemistry off and on at runtime, a snapshot saved and loaded at once
  (exact). Atoms and charge 0 in every sample except the paused instant of each resize (the old grid not yet drained, as before);
  energy within -0.05 and +0.002 while 15.7 M came in. Every long run: atoms and charge 0, energy within -0.19 and +0.51 of 59 to 235 M.
- Old snapshots: the C11 lab configuration by `?snap=` reloads the page with `?electrons=0` and runs as saved (atoms and charge 0).
  `?electrons=0` derives the old table identically (checked value by value against the previous commit).
- Consoles clean: headless Chrome (every run), phone size (`tools/shot.py --mobile`, the rules panel open; the toolbar shows the
  mineral spring and the vent), headed Firefox (the whole dish lit, the ELECTRONS and LIGHT lines; the rules panel has the group).
- Speed at MAX (mean speed reached, GTX 1650, headless Chrome), the commit before (9a2822b) / electrons off / electrons on: 10 000
  cells ×1.36 / ×1.37 / ×1.43 (60 s); 2000 cells ×5.9 / ×6.1 / ×6.6 (150 s; at 2000 the speed follows how many cells are alive, 445 /
  677 / 224 at the end, more than the chemistry). No slowdown from the larger table.

**Known issues.**
- Light makes oxygen without life: hard light splits the water-like mineral in the open (photochemistry), so a lit dish gets free t
  from the start (the user's "made by light/life" allows it, but it blurs the oxygen story). Fewer hard photons (`?kabs=`, `?yrx=`) or
  a spotlight keep it small.
- "Breathing" (the census and `eSwap`) counts every engine that uses a free light taker, so a cell burning its own split water counts
  as a breather; `experiments/conditions/c12d/engines.py` tells the reactions apart from a snapshot.
- Pigments do not fluoresce (only substances in the dish glow); a cell's pigment glowing when its light is more than it can use would
  be the microscope's chlorophyll look, not built.
- Energies are counted from the top (all atoms free = 0), so "stored" and the springs' energy are negative numbers: only their changes
  mean something.
- The electrons switch reloads the page (the table is fixed for the page); free atoms in the warm band warm the dish where they lie.
- Each excited state is resolved within its tick (no lasting excited atoms); the shares (react 0.5, fluoresce 0.4 of the rest) are
  knobs, the same for every substance: which substance glows in which colour comes from its gaps.

## Step C12e: waste must leave

The user, 2026-11-16, after C12d (breathing ran, but as a loop inside each cell): "oxygen leaks out because of reaction byproducts
in nature, the cell has to expel co2 not to get saturated or too acidic"; then, replacing acidity: "osmosis on the ions could do the
job actually. And the membrane permeability with it"; then "remember to tie that to genes too". Two pressures, both DERIVED; no rule
says "expel", "breather" or "toxin". Waste leaves only by what already exists: the passive exchange (down the gradient, free) and the
C7 pump genes (up the gradient, paid).

### The rules

**Saturation (mass action).** Every reaction a cell runs, its engines (both ways), the table's heat-driven reactions inside it and
the cracking of grazed crust, runs at

    rate x (1 - Q / K),   Q = (products' concentrations) / (reactants' concentrations),   K = exp(drive / (theta x T))

with each concentration the substance's count over the stock's capacity (a share of what the cell holds at most), theta the sparks'
temperature scale (1/32, the same theta as every spark) and T the temperature under the cell. The DRIVE is the energy one event gives
off: a downhill reaction's release (breathing g + t 4.5, t + gT 3.0, fermenting G + gt 0.375, chains 0.5 to 1); an uphill one's
photon surplus over the rise plus its spark (the hard light split of water gt: 5 - 4.5 + 0.25 = 0.75; photosynthesis with visible 2,
gt + T -> gT + t: 3 - 3 + 0.375 = 0.375; a storer, paid by the battery: its spark). So a big release is practically never clogged
(K = e^18 for g + t at T 8) and a small one clogs as soon as its products stand about as high as its reactants (K = e^1.5 = 4.5 for
photosynthesis with visible 2). Nothing is set per substance. A reaction the products slow simply runs fewer events (a pigment's
unused photons become heat, as before), so the books do not change. The lipid builder is not slowed: its products go into the
membrane, never into the stock. **No saturation gene**: an engine is a catalyst, and a catalyst speeds a reaction both ways alike,
so it cannot move the balance point; what a cell can change is where its products go (leak, pumps, the next reaction).

**Osmosis on the ions.** Per cell, every tick:
- the PRESSURE = (free ions inside per R^2 of the cell - free ions in the dish under it per R^2) / the stock's capacity per R^2 (2):
  free ions are the free givers and takers (g, t, G, T) counted by number, + or -; bonded molecules are neutral and do not count, so
  binding atoms into a molecule lowers the load. A swollen cell's ions are spread over its larger area (dilution);
- the SWELLING (the cell's area over its rest area - 1) relaxes, at 1 per s, toward kOsm x pressure x closure / stiffness, within
  -0.4 .. +1: the CLOSURE is the membrane's mean integrity (a leaky membrane holds no pressure; 1 without the membrane chemistry), the
  STIFFNESS the sides' mean stiffness from step C12b (the bilayer's packing, oil, heat; a crust wall pulls it toward 4: the wall holds
  turgor hardest, as a bacterial cell wall) or, with the lipids off, the C6c material's; kOsm = 10;
- the step grows the cell's radius toward its rest size x sqrt(1 + swelling) (at its usual 0.8 per s), so a swollen cell is
  visibly bigger, a shrunk one smaller; a cell divides at its division size x the same factor;
- a swollen membrane is THINNER: the same material over a longer outline, so its integrity falls (C6c's "what it holds over what
  it wants", the want growing with the radius), so it leaks more and holds less, by the old rules;
- its STRETCH CHANNELS open: the passive exchange x (1 + kStretch x e^gene x swelling), kStretch = 3;
- past its STRETCH TOLERANCE, wTol x e^gene (wTol = 0.5), a membrane that has been whole TEARS: it bursts (C6c's burst: the stock,
  the membrane and the battery spilled where it is; a neighbour's daughter takes the slot; needs turnover) at a chance of 2 x
  (swelling / tolerance - 1) per s.

**Genes** (both mutate at each birth by 0.06 of a normal draw; founders and older genomes carry 0, the knobs' values):
- STRETCH CHANNELS, `Bio.lip.w` (-4..2, a log factor on kStretch), like bacteria's mechanosensitive channels MscL / MscS. It works
  together with the permeability gene (both multiply the passive exchange);
- STRETCH TOLERANCE, `Bio.gate2.z` (-2..1.5, a log factor on wTol). It costs upkeep, 0.003 x e^gene energy per s from the battery,
  as heat, while osmosis is on. With `?osmosis=0` both genes drift unpaid and without effect: the neutral control.
- The old genes feed in as they did: permeability (the exchange), the pumps, the stiffness gene, thickness, the lipid mix, the wall
  and its row (how hard the swelling is resisted).

**Photolysis switch** (`?photolysis=0`, rules panel): light cannot free atoms in the open dish: the light-driven splits (gt -> g + t,
gT, GT), the uphill swaps that free t or G, and the soaps' heads coming off by light do not run (the uphill trade, which frees
nothing, still does); the absorbed photon then fluoresces or warms. Inside cells the pigments work as before. So with it off any free
t in the dish was made by life.

**Pumps**: no change was needed: a pump slot can already name every grid substance a cell holds (the six atoms, the four
compounds gt gT Gt GT, trace; the crusts are always expelled), so OUT t, IN t, OUT gt, OUT T are all in the gene's range.

### As built

- **Look.** The default view is unchanged except for the swelling itself: a cell loaded with free ions puffs up (at most to twice its
  area), one in an ion-rich place shrinks; nothing is coloured for it.
- **Code** (README "Files": `src/waste.js`): the plan pass works out the pressure (flux word 30; the free ions inside in word 31) and
  the stretch channels' leak; the eat pass the saturation factors (`sat_f`, from `rx_lq`: ln Q in counts, the capacity's log for the
  units), the swelling (`Cell.osm`; the pressure in `Cell.osmP`), the tear, the tolerance's upkeep, and two counters per cell in its
  stock: the free t it MADE (word 62) and the free t it TOOK IN net through exchange and pumps (word 63), both since its birth (cleared
  when the slot is given back). The Cell record grew to 352 bytes (88 words: `osm`, `osmP`, two spare), the eat uniform to 1760 bytes
  (`ws[2]`, `ws2`), the ledger by 512 words (LG_WS 27776: 16 snapshot numbers and 16 counters, 16 slots each; LEDGER_WORDS 28288).
- **Panel line**:

      WASTE  saturation −16% of the reactions inside · pressure −0.00 · swelling −1% (puffed 1, shrunk 16) · torn 0/s · free t made 33.3/s, taken in 18.2/s, put out 9.88/s · breathers 2068: on outside t 1019, on their own 211 · pumps t OUT 14 IN 90, gt OUT 72, T OUT 21 · genes: stretch channels −0.60, tolerance −0.41

  (the share of the cells' reaction events lost to saturation; mean pressure and swelling, cells swollen or shrunk by more than
  10 %; bursts by overstretch per s; free t made inside, taken in and put out by all cells per s; cells with a breathing engine (one
  that uses a free t), of them living on OUTSIDE t (took in more than one unit, more than they made) and on their OWN (made more than
  one unit, at least what they took in); carriers of the pump genes OUT t, IN t, OUT gt, OUT T; the two stretch genes' means). The F
  overlay adds the counts, the genes' spread and the line every 10 s; `moire.sample()` has `waste.*`; `experiments/conditions/
  c12e/cells.py` reads the same from a snapshot, cell by cell, with every pump gene by the cells that carry it.
- **Switches** (rules panel, group "Waste must leave (step C12e)"; panel only, as no keys are left): saturation · osmosis · stretch
  opens channels · overstretch tears · tolerance costs · light frees atoms (open). Knobs: saturation scale, swelling per pressure,
  stretch channels, stretch tolerance. URL: `?saturation=0`, `?osmosis=0`, `?stretch=0`, `?tear=0`, `?tolcost=0`, `?satscale=`,
  `?kosm=`, `?kstretch=`, `?wtol=`, `?photolysis=0`. Console: `moire.waste.params` (also `rate`, `wMax`, `wMin`, `tearRate`, `upTol`).
- **Old snapshots**: one saved before this step (cells of 84 words) loads with the new words 0 and with saturation and osmosis OFF,
  so it runs as it ran (the evolved field genes are kept: only genomes shorter than 76 words get today's field genes).

### What happened (EXPERIMENTS.md "Waste must leave")

The C12d oxygen conditions (no spring of free atoms; a never-drying mineral spring and a slow vent; spot and whole dish; seeds 3
and 7; 40 min at MAX) with both rules on, then with `?photolysis=0`, then each rule alone (whole dish, seed 3, 20 min), and a control
for the photolysis runs with both rules off. Conditions `experiments/conditions/c12e/`, summaries `experiments/summaries/c12e-oxygen/`
and `c12e-single/`, pictures `experiments/keep/c12e/`. Plainly:
- **The look**: the cells now differ in size. In a close-up of a busy colony a few cells in a hundred are puffed up to one and a half
  or twice their neighbours' area, round and glossy, and a few are shrunk small and tight, mostly near the vent and in the oxygen-rich
  middle of the whole dish; the mean swelling stays near 0 (`swelling-full-s3-40min-close.jpg`).
- **The self-burn loop of C12d holds**: 60 to 85 % of the cells burn their OWN t (split water with a pigment, burn g + t back);
  breathers on OUTSIDE t are 4 to 12 % and do not rise as a lineage. Cells make 74 to 403 free t per s and put out a sixth to a
  quarter of it; the haze is as in C12d (about 110 under the spot, about 500 in the whole dish).
- **Saturation** costs 4 to 13 % of the reactions inside, mostly the small-release ones; it cannot clog the loop's big burn (release
  4.5, K = e^18), so it does not push the loop's t out.
- **Osmosis** acts on a minority (2 to 8 % of the cells swollen or shrunk by more than 10 %): free ions leak through the membrane fast
  and most membranes are thin (a leaky membrane holds no pressure). Overstretch tears 0.04 to 0.33 cells per s.
- **Pumps**: in one whole-dish run (seed 7) carriers of OUT t rose from 84 to 713 between 20 and 40 min while IN t fell (the "dumpers"
  picture, once). IN t carriers rose to 630 to 1725 in 3 of 4 C12d runs but stayed at 17 to 544 with C12e (the spot runs 35 and 17
  against 1725 and 763): suggestive, two seeds per light.
- **Photolysis off**: seed 3 died out in the founders' first crash (the control without the new rules too: it is the missing
  light-made t, not C12e); seed 7 got through a bottleneck and in the whole dish built a haze of **495 free t by 40 min, as much as with
  light-made oxygen, all made by life** (`nophotolysis-full-s7-40min.jpg`).
- **The stretch genes drift like the neutral control** (`?osmosis=0`: channels -0.16 ± 0.79, tolerance +0.60 ± 0.71 at 20 min; with
  osmosis -0.77 to +1.40 and -1.07 to +0.50 at 40 min, both signs). No selection is shown; the one outlier (channels +1.40 in the
  photolysis-off spot colony) is one run.

### Checked

- **Books** (`check.json`, seed 5, the whole dish, 420 s at MAX: springs of several kinds, N, a wash, two resizes, G, every C12e switch
  and knob off and on at runtime, a strong swelling with a low tolerance, photolysis off and on, membranes and lipids off and on, a
  snapshot saved and loaded at once): atoms and charge 0 in every sample except the paused instant of each resize (the old grid not
  yet drained, as before); energy +0.001 .. +0.066 while 15.5 M came in (C12d: -0.05 .. +0.002); the snapshot loads exact. Every long
  run: atoms and charge 0; energy within -0.12 and +0.51 of 16 to 217 M.
- **Old snapshots**: a C12d snapshot (`c12d-oxy-spot_s7` at 40 min) by `?snap=` widens to the new record and runs with saturation and
  osmosis off (atoms and charge 0, swelling 0).
- **Consoles clean**: headless Chrome (every run), phone size (`tools/shot.py --mobile`: the short WASTE line wraps onto two lines;
  touch works), headed Firefox (the whole dish, `?photolysis=0`: the WASTE line and "(no photolysis)" in the LIGHT line).
- **Speed** at MAX (mean speed reached, GTX 1650, headless Chrome; NOTE: two other workers were running GPU jobs at the same time,
  so these numbers are noisy): the commit before (22f9bb4, in a worktree, measured back to back) 2000 cells ×7.45, 10 000 cells ×1.86;
  C12e on ×7.57 / ×1.78; C12e with `?saturation=0&osmosis=0` ×7.42 / ×1.80. No measurable cost at 2000; at most a few % at 10 000.

### Known issues

- Osmosis needs kOsm = 10 to show at all (at 1 nothing swelled): the passive exchange lets free ions through about as fast as water,
  so few cells hold a pressure. A membrane that passes ions slower than the rest would make it bite harder (not built).
- The swelling's drift of the stretch genes cannot be told from noise in 40 min: the colonies pass a bottleneck in their first crash
  and the genes ride on the survivors. The neutral control ran 20 min only.
- "Breathers on outside / own t" count per cell since its birth (stock words 62, 63): a young cell has not yet made or taken in a unit,
  so it is in neither group.
- The share lost to saturation counts the cells' reaction events (engines, reactions inside, cracking) in counts / 16, sampled; it
  is a rate share, not energy.
- With `?photolysis=0` seed 3 does not survive the founders' first crash (with or without C12e): the founders need some light-made t
  to restart.

## Step C12f: vents in the dark

The user, 2026-11-16: "maybe we should adapt the chemistry then", after the app worker found that a fully dark vent dish starves in
about 100 s. First a diagnosis (what the budget really was), then CHEMOSYNTHESIS from a redox gradient, derived from the electron
table of step C12d: no rule names a chemosynthesiser, nothing is set per substance.

### Diagnosis: why life starved at a dark vent (before the change)

Run `c12f-diag-dark` (`?preset=vent&light=off`, seed 3, 150 s, the code of 5ca47c0; condition `experiments/conditions/c12f/diag-dark.json`):
- **What the vent dripped**: 18 atoms per s per vent, as atoms G 20 %, gT 36 %, GT 40 %, trace 4 %: per vent per s 3.6 free G, 3.2 gT,
  3.6 GT. In the dark the only downhill uses of this are fermenting: G + gT -> GT + g (0.875), the trade gT + Gt (no rust here) and
  G + gt (from the seeps, 0.375). GT is a dead end without a free t.
- **The vent ate its own food in the open.** Even with no light the colony warms its surroundings (crawling, upkeep, reactions: 2.5
  to 3 per R² under the cells), and G + gT -> GT + g has a small spark (0.375), so it runs by heat in the open: by 50 s the vent
  zone held GT 7 per R², gT 0.35, G 0.13, and free g (no partner in the dark) piled up to 750 units. The one fermentable pair was
  turned into GT before cells could take it.
- **The founders had the wrong engine.** With 3 colonies only founders 0 to 2 are used; their fermenting engine (drawn at random from
  four) was the trade gT + Gt -> gt + GT, which needs rust: 396 of 559 cells carried it, none carried G + gT.
- **They sat too far out**: each colony is a blob 15 R wide, which drifted outward (6 to 25 R from the vents), while the vent's heavy
  products spread at 0.14 R² per s (a few R per minute).
- **The budget per cell per s** (at 15 s, 559 cells): income **0.000015** (batteries +0.008 per s for the whole culture); costs
  **0.034**: engine, tolerance and pump upkeep 0.017, crawling 0.013, the stretch tolerance's upkeep 0.003, membrane repair and crust
  cracking 0.0006. The starter charge (1.4 per cell) lasts about 45 s; starvation from 60 s, all dead by 90 s. The gap is about
  2000 times.
- **Saturation (C12e)** took 65 % of the reactions inside at 15 s, but of tiny attempted rates (the trade with no rust, G + gT with
  its products all around): not the cause.
- **Verdict: not a bug and not a mis-scaled number.** The old vent's food is used up by the open chemistry, and what is left (GT)
  needs oxygen. That is chemistry, so the chemistry was changed.

### Design (derived from the table)

- **The HOT VENT** (`?hotvent=1`; the vents of tap mode 3 and of every preset follow the switch): it drips free GIVERS (as atoms: G 40 %, g 30 %: reduced, iron- and
  hydrogen-like), a little of the old fuel (gT 11 %, GT 11 %) and trace 8 % (twice the old vent's: vent water is rich in metals, the
  engines' cofactor), and it is HOT: it puts `heat` = 10 energy per atom it drips into the grid over its disc (like the warm fluid a
  vent pours out), booked as energy in.
- **The SEA** (`?sea=1`; on only in the Deep vents preset, so the other scenes stay as they were): on every grid pixel the free heavy
  TAKER T (oxidised, sulfate- or CO2-like) is topped up at `seaRate` = 0.02 atoms per R² per s where the pixel holds none, less as it
  nears the sea's `seaLevel` = 0.5 per R², none above (the sea renews what is used, it never takes anything out), booked as added
  matter like a spring's.
- **Nothing else.** By the table G + T -> GT releases 2.375 and g + T -> gT 1.5; their sparks (0.5, 0.375) keep them slow in the cold
  open; near a vent its heat pays them, so the gradient burns away abiotically there (into fuel, mostly GT: the vent's "ash"); a cell's
  engine (an enzyme: its spark is paid from the battery, not by heat) runs them anywhere. Both were already engines (C12d: "fermenting",
  kind 1, no free t), and founders carry them by chance (one of four fermenting engines), so "eating the gradient" needed no new
  engine; they are now COUNTED apart: a gradient engine is a bond made from two free atoms without a free t (`E2_GRAD`, `E2_GRADE`).
- Exact books: the vent heat is integer heat counts per pixel (random rounding, the same count into the grid and the ledger), the sea
  whole atom counts; every reaction already runs both ways (SYMMETRY: GT -> G + T is the uphill split, by light or a storer).
- Defaults: the hot vent and the sea are OFF except in the Deep vents preset (`?hotvent=1`, `?sea=1` anywhere); off, the vent is the
  C12d one exactly. With `?electrons=0` the vent is the old heavy spring and none of this acts.

### As built

- **Code** (README "Files": `src/vents.js`): the vent's mix follows the switch (`SPRING_KINDS.heavy.mix`, so the drip, the ink, the
  toolbar label "hot vent" and the active channels agree); a hot vent's heat per tick sits in its spring record's spare word `amt[18]`,
  and `matter.wgsl` `spread` adds it to the heat delta on the tick's first substep and books it (ledger `LG_VENT`, 64 slots); the sea is
  struct MatterP `sea` (MP_BYTES 704), topped up in `spread` and booked as added T and in `LG_SEA`. LEDGER_WORDS 28288 -> 28416. The heat's
  books count the vent heat as energy in (`heat.tot.vent`, `ledger.rate.vent`).
- **Panel line** (and `moire.sample()` `vents.*`):

      VENTS  3 hot vents (heat in 1200/s) · sea T +103/s (level 0.5/R²) · dish: G 302 g 1016 T 3788 · fuel gT 1300 GT 2404 · cells eat the gradient (g + T, G + T) 2.65/s → batteries +3.05/s

- **Switches** (rules panel, group "Vents in the dark (step C12f)"): hot vents, the sea; knobs vent heat per atom, sea rate, sea level.
  URL: `?hotvent=1`, `?ventheat=x`, `?sea=1`, `?searate=x`, `?sealevel=x`, and `?starter=x` (the founders' starter charge as a share of
  the battery, any scene; booked as energy in as before). `moire.vents.params`.
- **The Deep vents preset** (`?preset=vent`) is now the dark one: light off, hot vents and the sea on, three vents at 40 atoms per s each with
  its mineral seep (12 per s, linkers for membranes), 600 cells in three colonies on the vents, RANDOM genomes (`diversity=random`: every
  cell its own; about a third then carry a gradient engine, so selection has something to pick from), starter charge 0.55 of the
  battery (just short of dividing). `&light=full` gives the old dim variant (a third of the power).
- **Old snapshots** (no `vents.params`) run with the C12d vent and no sea; their books get vent heat 0.
- **Look**: no new drawing. Round each vent the hot core glows in the ripple background; the vents' ash (GT, gT) is the green fuel dust
  that spreads into a three-lobed cloud and, over 40 minutes, carpets the dish; the mineral seeps grow big oil lenses with iridescent
  rims (`experiments/keep/c12f/`).

### What happened (EXPERIMENTS.md "Vents in the dark")

EXPERIMENTS.md "Vents in the dark" has the tables; conditions `experiments/conditions/c12f/`, summaries `experiments/summaries/c12f-vents/`
and `c12f-controls/`, pictures `experiments/keep/c12f/`. Plainly:
- **The chemistry makes the ring.** Round each hot vent a HOT CORE (about 6 heat per R² at the vent, 2.7 at 3 to 6 R) where the
  vent's heat burns the gradient by itself: the sea's T is gone there and the "ash" GT piles up (21 per R² at 5 min, 60 at 40 min);
  round it a COLD RING, 9 to 30 R, where free G (0.3 to 0.6 per R²), free g (0.3) and the sea's T (0.5) sit side by side, unburned: the
  richest food in the dish. The ash front creeps outward over 40 minutes.
- **No cell lives in the ring.** The cells are pushed out through it, within the first minute, to 40 to 60 R and beyond (between the
  vents and the dish's edge), where only the fast light giver g reaches: the hot vent's free givers are +1 ions, the charge field round
  each vent is strongly positive, and a cell full of g is positive and drifts out at the field's saturating speed (1 R per s). Cells
  placed straight into the ring at 5 minutes were pushed out of it too.
- **Selection is fast and total.** Founders are random genomes: at 1 minute a third to a half carry a gradient engine; at 2 minutes
  175 to 223 of the 190 to 240 survivors carry g + T -> gT; from 5 minutes on every survivor does (G + T: a few, as they live where only g
  reaches). Where the culture lasts (membrane chemistry off), the useless g + t engine is gone by 30 minutes and the permeability gene
  rises.
- **But life does not persist in the dark with every rule on.** Seeds 3 and 7: 600 founders, 190 cells at 2 minutes (earning 0.055 per
  cell per s against 0.04 of costs: they divide), 10 to 18 at 5 minutes, none by 16 to 20 minutes. Why (pilots, `percell.py`): a cell's
  stock is small (a cell with a poor membrane holds 0.3 to 0.4 of its capacity, step C6c; osmosis shrinks it in the ion-rich sea) and
  fills with the plentiful, fast partner g and its own slow-leaving product gT, so the scarce heavy T cannot get in (inside: T 0.05 units
  against 0.3 per R² outside). With the membrane chemistry off (`?membrane=0`, full capacity) the culture survives the 40 minutes as a
  thin boom-and-bust belt of 8 to 100 cells along the dish's edge. Both limits (which ions pass, and how the cell's charge follows) are
  what membranes decide in real cells: step C12g's subject.
- **Dim light** (`&light=full`, a third of the power) warms the whole dish to 8 to 11 per R², the gradient burns everywhere, and the
  culture dies at 36 minutes after a second wave.
- **The old vent** (`?hotvent=0&sea=0`) in the same preset: all dead by 3 minutes.
- **The default scene with a hot vent** (`?hotvent=1`): its colony fell to 140 to 330 cells (20 min) against 1000 to 1450 with the
  C12d vent, so the hot vent is off by default and only the Deep vents preset turns it (and the sea) on.

### Checked

- **Books** (`check.json`, seed 5, the whole dish lit, 360 s at MAX: hot vents and a mineral spring, the sea switched on at runtime, N,
  40 cells placed with the add-cell tool, a wash, a resize and back, the hot vent off and on, its heat x4 and the sea's rate x5 and level
  x4 and back, the sea off and on, G, a snapshot saved and loaded at once): atoms and charge rounding 0 in every sample except the paused
  instant of each resize (the old grid not yet drained, as before); energy within -0.046 and +0.001 while 26 M came in (186 k of it vent
  heat); the snapshot loaded exact. Every experiment run: atoms and charge 0 in every sample, energy within -0.026 and +0.016.
- **Old snapshots**: a C12e snapshot (`c12e-oxy-spot_s7` at 40 min) by `?snap=` runs with the C12d vent and no sea (`vents.hot` 0,
  `vents.sea` 0), atoms and charge 0 (`reload-c12e.json`).
- **Speed** at MAX (the default scene, where the hot vent and the sea are off; GTX 1650 free, headless Chrome, as "Speed after the
  C12e/H1/APP merge"): 2000 cells neon x7.37, x7.49, x7.35 (mean x7.40; before x7.39), harmonic x7.86 (before x7.75); 10 000 cells neon
  x1.75, x1.80, x1.74 (mean x1.76; before x1.75), harmonic x1.91 (before x1.92). No change. The Deep vents preset itself runs at x10 to
  x21 (few cells). Runs `experiments/runs/c12f-speedafter-*`, condition `speed-after.json`.
- **Consoles clean**: headless Chrome (every run), phone size (`tools/shot.py --mobile`, the Deep vents preset with the rules panel
  open: the short VENTS line), headed Firefox (the Deep vents preset with the F overlay: the VENTS line, the overlay's vent and energy
  lines with "hot vents 1200" as energy in; no console messages).

### Known issues

- Life does not persist in the dark preset with every rule on (above). The two limits are older rules (the charge field's push on
  cells, the stock's room and the membranes' hold); not changed here, as they act in every scene. `?membrane=0` is the one switch that
  keeps a dark culture alive for 40 minutes (thinly).
- The hot vent is off by default: in the default scene it starves the colony (it lives on the C12d vent's fuel). The tap-mode-3 vent
  is therefore the C12d one unless the rules panel's "hot vents" (or `?hotvent=1`) is on.
- The vent's free givers are ions (+1): a hot vent is a strong positive charge source; real vent water is neutral (its metal ions come
  with anions), and this toy has no inert anion.
- The vent heat is booked as energy in (`heat.tot.vent`, in "in" of the energy line) but not drawn on its own; the ripple background
  shows it as a warm shimmer round each vent.
- The sea tops T up everywhere, also under the cells and in the hot core (where the vent burns it at once).
- The founders of the Deep vents preset are random genomes (`diversity=random`); the dialog keeps that unless another diversity is picked.
- Runs are not bit-repeatable; two seeds per condition at most.

## Step C12g: ion flow

The user, 2026-11-16: "Yes, membranes modulate ion flow". Two earlier findings pointed here. Step C12e: free ions (the free givers
and takers g t G T) crossed the membrane as easily as anything, so osmosis barely bit and cells kept their own oxygen. Step C12f: in
the dark vent dish the cells flooded with the vent's fast free givers g, turned positive and were pushed out of the food ring by the
vent's + charge field, and their stocks clogged so the sea's T could not get in. Real cells decide which ions pass: a lipid bilayer
is nearly tight for ions, and ions cross through channel proteins. So the membrane now does the same, derived from what it is made of.

### The rules

**The bilayer blocks ions.** For every cell, the INTACT share of its membrane is its mean integrity (with the lipid membranes of step
C12b: the soap bilayer plus the oil between its tails, over what the thickness gene asks; with `?lipids=0`: the C6c linker weave's).
The crust WALL never counts in the integrity, so it is porous, as a bacterial wall. Per free ion (charged atom: g t G T, and g* t*)
the membrane passes, as a share of a neutral molecule's rate:

    pass(z) = (1 - integrity)                                 the holes: as a neutral molecule
            + integrity x min(1, ionPass + channel(z))        the intact bilayer: its own small leak (ionPass = 1/20) and its channel
            + stretch                                         the C12e stretch channels: kStretch x e^gene x swelling (non-selective)

and a neutral molecule passes x (1 + stretch), as in step C12e. Everything else in the passive exchange is unchanged (the
permeability gene, the C6c leak of a damaged membrane, the room left, the 3 x 3 pixels).

**Channels are genes.** A CATION channel (free givers, +) and an ANION channel (free takers, -):

    cation = chanBase x e^level x (1 + balance)       anion = chanBase x e^level x (1 - balance)

- `level` is a new gene (Bio `gate2.w`, the last spare word of the genome; -4..2, a log factor like the C12e stretch genes; it drifts
  by 0.06 of a normal draw per birth). Founders draw it within ±0.5 (their own random stream, so a seed keeps every other gene).
- `balance` is the old C6c ION SELECTIVITY gene (`memb.w`, -1..1, drifting 0.03 per birth), folded in instead of adding a duplicate:
  two genes, two channels, and any pair of channel levels has exactly one (level, balance). Balance +1 is a cell with only a cation
  channel, -1 only an anion channel. Founders now draw it within ±0.25 (it was ±0.08), so their two channels differ a little from
  the start. With the block off, the gene keeps its C6c meaning (all ion exchange x (1 ± s)).
- `chanBase` = 0.2: a founder's channels let ions through at about a fifth of a neutral molecule's rate (0.25 with the bilayer's own
  leak), so today's cells still get ions in, four times slower through a whole membrane. A level of +1.6 opens a channel fully.

**Pumps are the active route** (C7), unchanged: they move what their genes say whatever the block (checked: pumped counts are the same
words as before, untouched by the exchange's rates).

**A tight membrane holds its voltage.** The C7 membrane voltage leaks back as ions cross, so its leak rate is multiplied by the mean
of pass(+) and pass(-). A cell with a whole bilayer and narrow channels keeps the voltage its pumps build (and pumping one sign the
same way gets dearer). Derived, not new: a voltage cannot leak through a membrane that ions cannot cross.

**Voltage push** (optional, `?ionvolt=1`, OFF by default): the ions that cross through the intact membrane (channels, the bilayer's
leak, the stretch path; not the holes) settle at inside / outside = exp(-z x kV x V) instead of equal concentrations (kV = 4): a
positive cell lets its cations out and pulls anions in. A toy of electrophysiology (Nernst-like); it biases where ions sit and does
not discharge the voltage (the C7 leak does that), so the energy books do not change.

**Osmosis** (C12e) is unchanged in its rule; what changes is that a whole membrane now holds its ions, so the pressure can last.

### As built

- **Code** (README "Files": `src/ions.js`): `cell_eat.wgsl` `ion_chan` (the two levels) and `ion_open` (the intact share's pass), the
  block and the voltage push in `plan`'s exchange (the ions held back per sign go to flux words 44, 45), the voltage's slower leak and
  the counters in `eat`, the census in `ledger`. The eat uniform grew by `io[2]` (EP_BYTES 1792), the ledger by 512 words (LG_IO 28416:
  16 snapshot numbers and 16 counters, 16 slots each; LEDGER_WORDS 28928). No new Cell words: the genome had a spare word.
- **Panel line** (and `moire.sample()` `ions.*`):

      IONS  blocked 21% (held back + 0.58 − 0.51/s) · passed in + 1.37 − 1.31, out + 0.70 − 0.66/s · membranes pass + 99% − 99% of a neutral's rate (tight 18) · channels + 0.20 − 0.22 (level +0.01, balance −0.04; + only 0, − only 0) · swelling −0% (puffed 0, shrunk 11)

  (the share of the ion flow the block held back, against what the same cells would pass with no block, and its counts per s by sign;
  the free ions passed in and out per s by sign; the mean share of a neutral's rate the membranes pass now, and the cells whose membrane
  passes both signs at less than half (tight); the mean cation and anion channels, the two genes' means and the cells with balance above
  0.3 (+ only) and below -0.3 (- only); the C12e swelling). On a phone `IONS blocked 21% · in + 1.37 − 1.31/s · channels + 0.20 − 0.22`.
  The F overlay adds the genes' spread, the cells with the level gene above +1 and below -1, and the numbers every 10 s.
- **Switches** (rules panel, group "Ion flow (step C12g)"): bilayer blocks ions · channel genes (off: every cell's channels at chanBase,
  balanced, the genes drifting without effect: the NEUTRAL control, with the physics otherwise the same) · voltage pushes ions; knobs
  bilayer ion leak, channel base level, voltage push. URL: `?ionblock=0`, `?channels=0`, `?ionvolt=1`, `?ionpass=x`, `?chanbase=x`,
  `?kv=x`. Console: `moire.ions.params`.
- **Old snapshots** (no `ions.params`) load with the block, the channel genes and the push OFF and run as they ran (their genomes have
  level 0 and their old selectivity).
- **Look**: nothing new is drawn. What shows is the C12e swelling (cells that hold their ions puff up or shrink).

### The charge field off by default

Decided with the user during this step ("maybe the way we are handling charge is too exaggerated. Maybe the chemicals should be
enough ... except the polarity case, membranes, oils etc"). Real salty water screens charge within about a nanometre and stays
electroneutral, so no cell should feel a charge cloud across the dish; charge matters at membranes (voltage, gradients, channels,
pumps) and inside molecules (polarity). The C12f finding (cells pushed out of the vent's food ring by the vent's + field at the
field's saturating 1 R per s) was this exaggeration at work. So, from this step:

- **OFF by default**, each kept as a switch: the C6b dish-wide screened charge field (`charge.params.on`, Shift+7), with it the free
  charged atoms' DRIFT in it and the cells FEELING it (Shift+9, needs the field), and the C6d DIPOLES (`dipole.params.on`: side charges,
  their turning, pushing and stretching; the C10/C11 front-follows-dipole gene stays and simply has no dipole to follow).
  `?chargefield=1` turns the field, the drift, the feeling and the B charge from the stock back on (the C6b behaviour); `?dipoles=1`
  the dipoles; `?charge=1` the field alone.
- **KEPT**: the atoms' charges as bookkeeping (the charge's books, rounding exactly 0), the CHARGE panel line (free + and − in the dish,
  in the cells, cells by sign; it says "no dish-wide field" while off), the C12 polarity (oil, soap, droplets, bilayers: it never used
  the field), the C7 membrane voltage, the C12g channels and pumps. The charge contours draw only while the field is on.
- **SWAPPED**: field B's charge (what a cell emits into the moire field B and listens with) came from the stock's net charge (C6b). It
  now comes from the cell's own C13 field genes: qGene x the sign of its B sensing gene (the B emission gene scales the beat as
  before; the listener's sign is carried by its sensing gene, so like repels like by the genes' signs, with the U key's rule). The
  magnitude `qGene` = 0.15 (`?qgene=`): every founder carries the same sign, and at 1 the default colony's like-repels-like broke it
  into crumbs of 2 to 6 cells within 30 s; at 0.15 it holds together as before (about the size of the stock charges, mean |q| 0.07 to
  0.2). Shift+8 (`?qstock=1`) gives the stock charges back; `?qgenes=0` with the stock off the per-fate charges of step 5.
- **Old snapshots** carry their charge and dipole settings and so load with the field, the drift, the dipoles and the stock charges on,
  as they ran (no extra code: the saved settings are applied; checked: a C12f snapshot reloads with phi rms about 9, the field running).

### What happened (EXPERIMENTS.md "Ion flow, charge field off")

Conditions `experiments/conditions/c12g/`, summaries `experiments/summaries/c12g-oxygen/` and `c12g-dark-default/`, pictures
`experiments/keep/c12g/`. Plainly:
- **The block bites only where a membrane is whole, and few are.** Mean integrity stays at 0.08 to 0.25 in the oxygen dishes and 0.05
  to 0.15 in the dark: most of every membrane is holes. The bilayer held back 12 to 25 % of the ion flow; cells passing ions at less
  than half a neutral's rate were 0 to 10 %.
- **Oxygen**: no more swelling than in C12e, the haze the same (105 to 117 under the spot, 474 to 521 in the whole dish), more free t
  exchanged in the whole dish (put out 61 to 118 per s against 55; t-IN pumps common), breathing into batteries up a little (793 to
  828 per s against 467 to 677), but breathers on OUTSIDE t still 4 to 10 % and falling: the self-burn loop holds.
- **Channel genes** wander 2 to 5 times further than in the neutral control (`?channels=0`), each colony a different way (cation-only,
  anion-only, nearly shut, wide open): selection on whichever lineage wins, no common answer.
- **The dark vents**: the ion flow alone changed nothing (cells still flooded with g, positive, pushed out, dead by 7 to 15 min). With
  the charge field OFF the cells are no longer pushed and sit in the vent zone and the cold ring (0 to 25 R), but the vents' givers now
  pile up close to the vents instead of being spread wide by their own repulsion, the zone where giver and taker meet is a thin shell,
  and the culture dies FASTER (by 4 min against 7 to 19). Soap springs in the rings gave whole membranes (integrity up to 1, 30 to 77 % of
  the ions held back) and did not save it (dead by 5.5 min).
- **The default scene** runs as before; with the charge field off the colony looked smaller and looser at 20 minutes (664 against
  1136 cells, one run each). With the field-B charge at qGene 1 the colony broke into crumbs; at 0.15 it holds.

### Checked

- **Books** (`check.json`, seed 5, the whole dish lit, 420 s at MAX: soap, linker, ion, mineral and vent springs, N, 40 cells placed with
  the add-cell tool, a wash, two resizes, G, the block off and on, the channel genes off and on, the voltage push on at kV 20, ions nearly
  shut with a small capacitance, ions wide open, the knobs back, the membrane chemistry off, the lipids off (the C6c weave then blocks),
  the selectivity gene off and on, a snapshot saved and loaded at once): run once with the charge field on (before it went off) and once
  with the new defaults. Atoms and charge rounding exactly 0 in every sample except the paused instant of each resize (the old grid not
  yet drained, as before); energy within −0.023 and +0.025 while 14.9 M came in; the snapshot loaded exact. Every experiment run: atoms
  and charge 0 in every sample, energy within −0.19 and +0.33.
- **Old snapshots**: a C12f snapshot (`c12f-dark_s3` at 2 min) by `?snap=` loads with the note "saved before step C12g: the bilayer
  passes ions as before, channel genes off (as it ran)", its charge field on, atoms and charge 0 (`reload-c12f.json`).
- **Consoles clean**: headless Chrome (every run), phone size (`tools/shot.py --mobile`: the short IONS line, the rules panel's new
  group with its toggles and knobs), headed Firefox (the default scene with the F overlay: the IONS line, the overlay's ion lines, the
  CHARGE line saying "no dish-wide field"; no console messages).
- **Speed** at MAX (the default scene, seed 3, headless Chrome on the GTX 1650; the N1 worker's runs may still have shared the GPU, so
  noisy): 2000 cells ×8.55 and ×8.71 (C12g defaults), ×8.55 and ×8.72 (`?ionblock=0`), ×7.38 and ×7.49 (`?chargefield=1&dipoles=1`,
  closest to C12f's ×7.40); 10 000 cells ×2.03, ×2.17, ×1.98 (C12f ×1.76). The ion block costs nothing measurable; switching the charge
  field off saves its relaxation sweeps (about 15 % at 2000 cells).

### Known issues

- The block acts through the membranes' integrity, and in every scene so far most membranes are thin (mean 0.05 to 0.25), so most ion
  flow still passes through "holes". Whether channels matter depends on cells building whole bilayers, which the default chemistry
  rarely lets them (the C12b supply problem).
- Channel genes: no consistent direction across seeds; one run per condition, the neutral controls ran 40 min (spot) and 20 min
  (whole dish) only.
- The voltage push (`?ionvolt=1`) was only checked in the books run (kV 20), not run as an experiment.
- With the charge field off the dark vent dish dies faster than before (the field was what spread the vents' givers wide). The vent
  preset may need retuning (vent rate, sea level, founders) for the new physics.
- (Fixed after the merge with N1, README "Merge: C12g + N1": founders now get a mixed B sign.) Field B's charge from the genes uses the
  sign of the B sensing gene; all founders were +, so like repels like among all founders until
  a sign flips by mutation; qGene 0.15 was chosen by eye (crumbs at 1).
- `charge.params.feel` stays true but acts only with the field on (the overlay says "Shift+9 cells feel the grid on" while the field is off).

## Step N1: nutrient landscape

The user, 2026-11-16: "I think light is fueling them too easily. We might need to make the nutrient landscape more interesting." The dish
should have GEOGRAPHY: things to find, defend, share. Five parts, as proposed in CLAUDE.md (N1), each its own switch, rules panel group
**Nutrient landscape (step N1)**, URL option; all on in the default scene (old snapshots load with all of them off). Files:
`src/pigments.js`, `src/oases.js`, `src/water.js`, `src/shaders/water_common.wgsl`, `water.wgsl`, `water_draw.wgsl`; changed:
`cell_eat.wgsl` (the "step N1" blocks), `matter.wgsl` (advection, the caustic light, trace settling), `heat.wgsl` (the caustic light),
`cell_step.wgsl` (the drift), `heat_common.wgsl`, `background_draw.wgsl` (the swell), and the JS around them.

### Diagnosis: where the cells' energy came from (before the change)

Runs `n1-diag-default_s3/_s7` and `n1-diag-shallows_s3/_s7` (`experiments/conditions/n1/diag.json`: 15 minutes, the light as it was:
`?pigmatter=0&pigsat=0&inhib=0`, with the new counters; numbers by `experiments/conditions/n1/analyse.py`, means over 2 to 15 min):

| run | cells (mean, end) | batteries' income per s | made by light | photons caught, used | idle: no trace / no material / clogged / battery | engines' speed (cofactor) |
|---|---|---|---|---|---|---|
| default s3 | 542, 1165 | 76 | 101 % | 138 units/s, 20 % | 40 / 22 / 16 / 2 % | 51 % |
| default s7 | 1221, 1192 | 138 | 105 % | 336, 13 % | 44 / 41 / 1 / 1 % | 53 % |
| shallows s3 | 4935, 6000 (the cap) | 679 | 116 % | 950, 25 % | 65 / 8 / 2 / 0 % | 35 % (no trace at all) |
| shallows s7 | 5298, 6000 | 1018 | 129 % | 1828, 21 % | 65 / 11 / 2 / 0 % | 35 % |

Plainly: **light made all of the cells' income** ("made by light" = the energy the pigments' photons stored uphill x 0.75, the share a
burn gives back; above 100 % because some of it stays stored or leaves as fuel). Nothing else counted: the vent's fuel and the minerals
fed under 5 % (the "eat" engines run mostly on what the cells' own pigments split). And **raw materials DID limit, locally**: of the
photons the pigments caught only 13 to 25 % were used; most of the rest found no trace for the cofactor (40 to 65 %) or no material to
split (8 to 41 %: the water-like gt ran out inside the cell). But light was so plentiful that even that fifth fed the shallows to the
dish's capacity (6000 cells) within minutes. So the pressure had to come from light itself (pigments that cost, a ceiling, a price for
too much) and from WHERE the materials are.

### What was built (five parts, each its own switch)

**1. Counters first.** Before changing anything, the eat pass got a new set of counters (ledger `LG_N1`, 16 x 64-bit, words 28416 to
30463; LEDGER_WORDS 28416 -> 30464): the energy the pigments' photons store uphill (each harvest event x its rise: what light MAKES),
the photons the pigments catch, and for every photon not used, why: past saturation, no cofactor (trace), no raw material (the
engine's reactants ran out), the engine's top speed, the battery (it could not pay the spark), clogged by its products (step C12e).
The panel's PIGMENTS line and `moire.sample()` `lightmatter.*` show them; "light made X % of income" = rise x (1 - ineff) / the
batteries' income (every unit stored uphill gives 0.75 back when it is burned).

**2. Light needs matter** (`src/pigments.js`; the "step N1" blocks in `cell_eat.wgsl`). A harvest slot's pigment is a molecule the
cell BUILDS from its stock: two light linkers l (a chain that shares its electrons, an antenna, like the conjugated ring of
chlorophyll, which is carbon and nitrogen: linkers) holding one TRACE atom at its heart (like chlorophyll's magnesium). Why these:
the electron table gives linkers the shared, delocalised electrons a light-catching antenna needs, and trace is already the cells'
one catalyst inside (the cofactor of step C7b), so the scarce element (part 3) becomes what light-catching costs. Stock word 30
holds it (counts; the atoms' books count each count as 1 trace + 2 l with the cells' own, so atoms and charge stay exact; its
energy is the free atoms', 0).
- want: `want` (0.01) units per R^2 of the cell's area per unit of harvest rate; built at `build` (0.5/s) of the shortfall per s,
  from one trace and two l of the stock each, the assembly paid from the battery, `cost` (4) energy per unit, as heat;
- wear: `wear` (1/120 per s) of it falls apart into its atoms (back into the stock), so a harvester keeps paying matter and battery;
- depth: a slot's optical depth = pigK x rate x the share of the wanted pigment held (so no pigment, no light);
- SATURATION: of the photons caught at a light s (the light falling on the cell, x the caustic light, as a share of the full noon
  light: power 33 straight down), only Isat tanh(s / Isat) / s can be used (`isat` 1: a cell under the full noon sun is near its
  limit, one on a bright caustic line or the near side of a tilted spot is past it); the rest are idle photons (heat);
- PHOTOINHIBITION: each photon past saturation bleaches `bleach` (0.002) counts of the pigment back into its atoms, which must be
  rebuilt: shade is worth having.
Switches: light needs matter (`?pigmatter=0`), photosynthesis saturates (`?pigsat=0`), strong light bleaches (`?inhib=0`); knobs
`?pigwant= ?pigwear= ?pigcost= ?isat= ?bleach=`, `moire.pigments.params`.

**3. One scarce nutrient** (`src/oases.js`). TRACE, nothing new: the rare inert row 3 atom, already the engines' cofactor (every
engine at 35 % without it) and now the heart of every pigment. It never reacts, barely spreads (0.017 R^2/s) and passes a membrane
slowly: it stays where it is dripped unless the water moves it. A new atom was not needed: trace already had every property a
phosphorus-like nutrient wants (needed everywhere, used up by nothing, scarce by supply), and a new atom would have meant new grid and
stock channels in every pass.
- `scarce` (on): no spring drips trace (the vents' 4 % and the presets' springs: their trace share left out, the rest scaled up so a
  spring drips as many atoms as before), except the OASES: `count` (3) nutrient springs (tap kind `oasis`, drawn in trace's silver),
  each dripping trace and l half and half at `rate` (1 atom per s), gushing at 4 x when new (settling over 30 s);
- `roam` (on): each oasis WANDERS (a smooth random walk at 0.12 R/s, turned back at the edges), PULSES (rate x (1 + 0.6 sin), its own
  period 40 to 110 s), DRIES UP after 150 to 450 s, and 10 to 30 s later a new one rises elsewhere (away from the others).
- TRACE SETTLES: with `scarce` on, 1/150 of the free trace in each pixel settles into the floor per s (buried, like phosphate in
  sediment; booked as lost, with the rim's), so a plume fades with distance (about 50 R at the eddies' speed) and an old oasis's trace
  does not pile up for ever (`?bury=`). Without it, 20 minutes of three oases left 800 units lying round the dish, and trace stopped
  being scarce where it mattered. Off: they
  stay put and never dry. The default scene's first oasis is a LASTING one (it stays put at the spot's edge on the springs' side, pulses,
  never dries); the other two roam.
- Matter is booked as every spring's: the GPU counts what it drips, wherever the spring is and however fast it drips.
URL `?scarce=0 ?roam=0 ?oases=N`; `moire.oases.params`.

**4. Caustic light** (`src/water.js`, `water_common.wgsl`, `water.wgsl`). The ripple background is the water's SURFACE: the simulated
ripples (divisions, deaths, the heat's simmer: `ripples` 0.6) plus a slow SWELL of six travelling waves (wavelengths 5 to 12 R, from
all round the wind's direction, each running at 0.3 to 0.5 R/s; drawn faintly in the background too). Light coming down through it
is bent by the slope, so a point x of the surface lights the floor at x + D grad h: where neighbouring rays converge the floor is bright.
Brightness = 1 / sqrt(det(I + D H)^2 + eps^2), H the surface's curvature, D `depth` (20 R), capped at `imax` (12), scaled so the
swell alone averages 1 (light is moved, not made), mixed in by `strength`. The swell's height is set from `focus` (1.8: each wave's
D h k^2 = focus / sqrt 6), which makes a connected net of thin bright fold lines. One pass per frame (before the ticks) writes each
heat pixel's mean over 3 x 3 points into a block of the heat buffer; that multiplies the light wherever it is USED: the dish's
absorption (heat.wgsl absorb), the substances' light reactions and glow (matter.wgsl light_here), the cells' pigments and their hard
light dose (cell_eat.wgsl). The books are untouched (the light in is booked per pixel as it arrives). Drawn per screen pixel from the
same surface (so the lines stay thin at any zoom): a faint net of the light's warm white under the cells (neon), a dimmer cool grey
in the harmonic look. Measured (full field): mean 1.0, median 0.5, 10 % of the floor below 0.12, 10 % above 2.7, the brightest
lines 4 to 6 x the mean. `?caustics=0 ?focus=x ?wind=deg`; `moire.water.params`.

**5. Currents** (same module). A stream function psi at the heat pixels' CORNERS, so the velocity (d psi / dy, -d psi / dx) is
divergence-free and psi = 0 on the rim (no flow through the wall):
psi = window x (A x sum over m of cos(q_m . (x - centre) + phase_m) + G x sin(pi x / W) sin(pi y / H)),
with q_m the MOIRE BEAT of the medium's lattice against a copy of itself turned by `turn` (2.2 degrees) (the user's original
"chemical landscape made of moire beats": a hexagonal array of slow eddies, about 19 to 27 R across), following `breathe` (0.3) of
the medium's breathing (the eddies swell and shrink a little) and wandering (phases +-0.015 t); A set so the eddies run at `speed`
(0.35 R/s); plus one basin-wide GYRE that slowly reverses (`gyre` 0.25 R/s, period 360 s), so matter is not trapped in one eddy
forever. The matter's spreading (matter.wgsl spread) adds to each edge's flow a share a = (psi at one end - psi at the other) x dt /
px^2 of the pixel it leaves (upwind, flux form), before the edge's random rounding and within the same cap: every count that leaves
one pixel arrives in the other, so the atoms and charge stay exact; both pixels of an edge compute a from the same two stored
corners by the same expression. Sediment does not move; everything else (trace too, which hardly spreads by itself) drifts alike.
Cells drift with `drift` (0.3) of the water's speed (a force, booked as work like every force). Streamlines (psi's level lines,
faint teal) in the machinery view. `?currents=0 ?curspeed= ?gyre= ?curdrift=`.

### What it looks like

- **The caustic net**: where the light falls, a faint net of thin warm-white lines on the dish floor, cells of the net about 5 to 10
  cell widths across, drifting and re-forming slowly (the waves run at 0.3 to 0.5 R/s); the ripples of divisions and deaths add small
  bright rings to it. Under the colony it is mostly hidden by the cells (the cells still get it). The ripple background shows the swell
  only as a very faint slow relief. Harmonic look: the same net as a very dim cool grey (light has no channel there; it should not look
  like signal). Measured on the floor: mean 1.0, median 0.5, a tenth below 0.12, a tenth above 2.7, the brightest lines about 4 x.
- **The oases**: silver rings (trace's ink) with a pulsing centre dot, trailing fine silver specks that the eddies draw out into
  curving plumes, which fade within a few eddies (trace settling); a new oasis gushes, then settles. They wander slowly; one dries up
  and, a little later, a new one rises elsewhere.
- **The currents**: no drawing in the clean view (the plumes and the drifting specks show them); the machinery view (Shift+4) draws the
  streamlines as faint teal closed loops (the hexagonal eddies of the moire beat) bent by the gyre.
- **The cells**: pigment cells look as before; colonies hug the light and, in the presets, the mineral springs; crowds and streams
  along the current in the Plumes preset.
Pictures: `experiments/keep/n1/`.

### What happened (EXPERIMENTS.md "Nutrient landscape")

- **The default scene is harder and thinner**: batteries got 40 to 50 % less (47 and 68 energy per s against 71 and 128 with the old
  light, seeds 3 and 7, 5 to 15 min); the colony settled at 700 to 880 cells (seed 7; old: 1190 to 1540) or dwindled to 100 by 20 min
  (seed 3; old: 1165). Light still made 88 to 97 % of the income (in this scene there is nothing else: the springs dry up at 4 minutes),
  but now only a fifth to a third of the photons caught are used (a third past saturation, the rest short of trace or of gt). The
  colony crowds into the spot round its lasting oasis. Milder: `?isat=1.5&bury=0.0033` brought seed 3 back to ~600 cells.
- **The full-light presets still fill up, but later and in patches**: the Oases preset as first built filled the dish (6000) by 10 min
  like the old Sunlit shallows, with three colonies centred on the MINERAL springs, not the oases; retuned (half the light, slow mineral
  springs) it crashed to 130 at 2 min and grew back to 2400 by 15 min as a patchwork of small colonies, light making 75 % of the income.
  Plumes: crowds on the springs and fixed oases, swept round by the gyre; the cells near the oases had 1.5 x the battery and 3 x the
  pigment.
- **Why the oases decide where life STARTS, not where it stays**: trace is never used up, only recycled (a worn pigment gives it back,
  a dying cell drops it, a daughter takes half), so a lineage that once found trace carries it along: at 20 minutes the cells held more
  trace (460 to 510 units) than the dish (350 to 380). Not changed here: "trace must leave life too" is in EXPERIMENTS.md's next steps.
- **Entropy and ORDER**: less life, less heat out (default 10.0 and 16.6 M at 15 min against 12.0 and 19.4 M); ORDER fell from 0.20 to
  0.22 to 0.13 to 0.14 with the currents mixing the springs' matter.

### Checked

- **Books** (`n1-check`, seed 5, the whole dish lit, 420 s at MAX: N, 40 cells placed, a wash, a resize and back, every N1 switch off
  and on at runtime and the currents x 6, the oases fixed and 6, roaming with short lives and 2, G, a snapshot saved and loaded at once,
  exact): atoms and charge rounding 0 in every sample except the paused instant of each resize (as before); energy within -0.032 and
  +0.016 while 16.3 M came in. Every experiment run: atoms and charge 0, energy within -0.09 and +0.17.
- **Old snapshots**: one made by the code before N1 (5c7b944, default scene, 60 s) loads with every N1 part off and runs on with atoms
  and charge 0 (`n1-reload-old`). Snapshots made now carry the N1 settings and the oases (a loaded snapshot's oases roam on).
- **Consoles clean**: headless Chrome (every run), phone size (`tools/shot.py --mobile`, the Oases preset: the short PIGMENTS, WATER and
  OASES lines fit, the caustic net shows), headed Firefox (the Oases preset; no console messages).
- **Speed**: measured with the GPU shared with another worker's runs the whole time, so noisy (`n1-speed-*`, `experiments/conditions/n1/speed.json`, headless Chrome, MAX): 2000 cells x3.64 neon, x2.31 harmonic, x2.06 with every N1 part off (but the live cells differed, 275, 341 and 732 at the end, and at 2000 the speed follows the count); 10 000 cells x0.51 neon, x0.54 harmonic, x0.54 with every N1 part off (the README's reference with the GPU free: x1.75 / x1.92). Within the noise the N1 parts cost nothing visible; by construction they add one pass per frame (the water: a 3 x 3 caustic sample per heat pixel and the stream function at its corners), 4 corner reads per pixel per spreading substep, 4 reads per cell per tick (the drift) and one per cell for the caustic light, and the net drawn per screen pixel (six sines). Remeasure when the GPU is free.

### Known issues

- The default scene is thin and seed-dependent (100 to 900 cells); the knobs `isat`, `bury`, `pigcost`, `pigwant` move it between "as
  before" and "thin". Light still makes nearly all of the income wherever there is light: it is dearer and patchier, not replaced.
- Trace is recycled within lineages, so in a lit dish the oases set the start, not the end (above). (After the merge with C12g a worn
  pigment's trace goes to the dish, README "Merge: C12g + N1": the cells then hold less of it, but where they live did not change.)
- The caustic block is updated once per frame (all the frame's ticks see the same net); at MAX that is a few tenths of a second of
  simulated time, much less than the net needs to change.
- The cells drift with the current at 0.3 of its speed as a force (its work is booked as every force's); the heat grid and the charge
  field are not carried by the water (only the substances).
- The swell is the same set of six waves in every dish (a fixed table), so the net's character does not change with the seed.
- EatP (`nl`), the ledger (LG_N1), HeatP (`caus`, `cur`, `curDrift`, its spare words) and MatterP (`n1`, 720 bytes) all grew at their
  ends. Merged after C12g (README "Merge: C12g + N1"): EatP `nl` at words 448..455 (after C12g's `io` at 440..447; EP_BYTES 1824), LG_N1
  at words 28928..30975 (after C12g's LG_IO 28416..28927; LEDGER_WORDS 30976); HeatP and MatterP unchanged (C12g did not grow them).

## Merge: C12g + N1

Step C12g (ion flow, the charge field off) was built on main while step N1 (nutrient landscape) was built on the branch `landscape`;
merged on 2026-11-16 (commit a118d09), then two small follow-ups, each with its own switch.

### How the merge was resolved

Both steps appended to the same GPU structures from the same starting point; N1's blocks now sit after C12g's:

| structure | C12g (main) | N1 (alone, on `landscape`) | merged |
|---|---|---|---|
| struct EatP (eat uniform) | `io[2]` at words 440..447 | `nl[2]` at words 440..447 | `io` 440..447, `nl` 448..455; EP_BYTES 1760 -> 1824 (`EP_NL` 448) |
| the heat buffer's ledger | `LG_IO` 28416..28927 (512 words) | `LG_N1` 28416..30463 (2048) | `LG_IO` 28416..28927, `LG_N1` 28928..30975; LEDGER_WORDS 30976 (heat_common.wgsl, heat.js, pigments.js) |
| HeatP spare words, MatterP, cell_step | untouched (C12g removed the cells feeling the charge field) | `caus`, `cur`, `curDrift`; MatterP `n1` (720 bytes); the water drift | N1's, unchanged; both cell_step changes kept |

Everything else merged as text: the panel lines (IONS, then PIGMENTS, WATER, OASES), the overlay, `moire.*`, the lab's census, the rules
panel groups, URL options, the presets (Oases, Plumes; the Deep vents keep `scarce=0`). Snapshots: each step adds its "saved before
step X" rule, so a snapshot loads with each newer step's parts off (a C12f snapshot: ion flow and every N1 part off; an N1-branch
snapshot: ion flow off, N1 as saved; a C12g snapshot: N1 off).

### Follow-up a: trace leaves life (`?pigshed=0` turns it off)

N1 found that the oases decide where life STARTS, not where it stays, because trace was only recycled inside lineages. What happened
to a cell's trace before this change, checked in the code: a dying or bursting cell already spills its whole stock and its pigment's
atoms into the dish (`give_back`); free trace in the stock already crosses the membrane with the passive exchange at its own spreading
speed (about 1/70 of a light atom's, so a cell with the mean permeability gene equalises its free trace with the floor in about 20 s);
a dividing cell gives half its pigment and stock to the daughter. What kept trace INSIDE life was the pigment: about half of the cells'
trace sits in pigment, which the exchange does not touch, and a worn or bleached pigment gave its trace back to the stock.

The one change (minimal, derived): **a worn or bleached pigment's trace atom goes to the DISH under the cell; its two l go back into the
stock.** The broken antenna loses its metal, as a cell loses the nutrients of the proteins it breaks down. So every pigment's trace
passes through the dish once per pigment lifetime (wear 1/120 per s: about 2 minutes), where N1's settling (1/150 per s) can bury it
or a cell can catch it again. Code: `n1_shed` in `cell_eat.wgsl` (flag NLF_SHED, counter N1_SHED = LG_N1 slot 14), `pigments.params.shed`,
the PIGMENTS line ("trace to the dish x/s"), rules panel "trace leaves life", `?pigshed=0`. Snapshots saved before it load with it off.

### Follow-up b: the founders' field-B sign mixed (`?bsign=plus` turns it off)

C12g made field B's charge come from the cells' own genes (qGene x the sign of the B sensing gene), and every founder carried sign +,
so all founders repelled each other until a sign mutated. Now each founder's B sensing sign is drawn + or - from its OWN random stream
(`Genome.brng`, so every other gene of a seed is as it was), and if all came out alike (2 or more founders) one flips: both signs are
always present, like repels like and unlike attracts. With founders = 0 each cell draws its own; the add-cell tool's and the zoo's
founders draw it too; the New culture "few" diversity keeps its draw order. Switch `genome.params.bSign` ('mixed' | 'plus'), rules panel
"founders mixed B sign" (group Fields as guides; acts on the next founders drawn, G or N), `?bsign=plus`. Snapshots saved before it
load with 'plus' (their founders are saved anyway; it matters only for a new G).

### The combined dish (EXPERIMENTS.md "Merge: C12g + N1")

The default scene and the Oases preset, seeds 3 and 7, 20 minutes, a and b on; the Oases preset also with `?pigshed=0` as a control.
Conditions `experiments/conditions/merge-n1/main.json`; numbers by `experiments/conditions/n1/analyse.py --from 600` and `where.py`
(it now picks the last snapshot by time; `--t` for another); pictures `experiments/keep/merge-n1/`.

| run | cells 2 / 5 / 10 / 15 / 20 min | light made (10..20 min) | within 15 R of an oasis (20 min) | trace in dish / cells (20 min) | ORDER 20 min |
|---|---|---|---|---|---|
| default s3 | 358 / 1037 / 909 / 555 / 623 | 94 % | 22 % of the cells on 8 % of the dish (x2.7) | 308 / 94 | 0.141 |
| default s7 | 306 / 1054 / 897 / 524 / 498 | 92 % | 27 % on 9 % (x3.1) | 321 / 64 | 0.147 |
| Oases s3 | 135 / 79 / 644 / 1990 / 4581 | 92 % | 10 % on 12 % (x0.9) | 396 / 266 | 0.147 |
| Oases s7 | 82 / 124 / 2599 / 5811 / 6000 | 100 % | 12 % on 11 % (x1.0) | 353 / 484 | 0.164 |
| Oases s3, shed off | 104 / 105 / 1384 / 3485 / 6000 | 97 % | 11 % on 12 % (x1.0) | 371 / 425 | 0.161 |
| Oases s7, shed off | 80 / 191 / 3837 / 5999 / 5999 | 105 % | 9 % on 9 % (x1.0) | 391 / 505 | 0.158 |

Plainly:
- **The default scene is healthier than N1 alone**: both seeds keep a colony of 500 to 900 cells in the spot (N1 alone: seed 3 dwindled
  to 99, seed 7 held 712). It crowds into the spot round the lasting oasis (22 to 27 % of the cells within 15 R of an oasis, on 8 to 9 %
  of the dish, as in N1: the lasting oasis sits at the spot's edge), with 1.2 to 1.3 x the battery and 1.4 to 1.5 x the pigment of the
  cells further away. The two roaming oases wander the dark half with their silver specks and nobody follows them. Light makes 92 to 97 %
  of the income, as in N1.
- **Trace leaves life**: with the shed on the cells hold far less trace than the dish in the default scene (64 to 94 units against 308
  to 321; in N1 alone the cells of the Oases preset held MORE than the dish). In the Oases preset the shed cut the cells' trace (seed 3:
  266 against 425 with it off; seed 7: 484 against 505 in a full dish) and slowed the filling (mean 2600 cells over 10..20 min against
  4000 for seed 3; 5150 against 5530 for seed 7).
- **But the oases still do not decide where life stays in the Oases preset**: with or without the shed the cells sit no closer to an
  oasis than chance (x0.9 to x1.0), and the trace under the cells equals the dish's mean. The reason, from the numbers: the currents
  spread the oases' trace over the whole dish faster than it settles (the plumes are about 50 R long, the dish about 100 x 60 R), so
  there is about the same thin trace everywhere and the light plus the mineral springs decide where colonies grow; then the dish fills
  (6000, the capacity) and every pixel is under a cell. So the shed was needed (it takes away the lineages' private store) but is not
  enough on its own. A knob probe (`merge-n1-oases-bury30_s3`, `?bury=0.0333`: trace settles 5 x faster, plumes about 20 R) shows the
  trade-off: at 10 minutes the cells DID gather at the oases (36 % of them within 15 R, on 11 % of the dish: x3.1; the trace under them
  2.6 x the dish's mean), but trace became so scarce that light-catching stopped paying (light made 12 % of the income over 10..20 min,
  two thirds of the cells turned to eating the mineral springs), and by 20 minutes the eaters spread and the share fell back to x1.1. So
  the geography the user wants sits between the two settings; not tuned here.
- **Founders' B sign**: the founders start mixed (the B sensing gene's mean +-0.3, spread 0.95). In the default scene one sign takes
  over the colony within 5 minutes (seed 3 mostly -, mean -0.77; seed 7 mostly +, +0.71); in the Oases preset both signs persist (mean
  -0.7 to 0.0, spread 0.9 to 1.05). No visible change in the colony's shape against C12g's all-+ start (qGene 0.15 is weak).
- **Entropy and ORDER**: heat out at 15 min 11.0 and 10.4 M (default; N1 alone 10.0 and 16.6 M), 18.6 and 25.7 M (Oases; 21.0 and 30.0
  M with the shed off: less life, less heat); ORDER 0.14 to 0.16, as in N1 (the currents mix the springs' matter).

### Checked

- **Books** (`merge-n1-check`, then `merge-n1-check-ab` with a and b): seed 5, the whole dish lit, 480 s at MAX: soap, linker, ion,
  mineral springs and the oases; N, 40 cells placed with the add-cell tool, a wash, two resizes, every N1 switch off and on (pigments
  free, no saturation, no bleaching, caustics, currents, currents x 6, trace everywhere, oases fixed x 6, roaming x 2 with 20 s lives),
  every C12g switch and knob (block, channel genes, voltage push at kV 20, ions shut and wide open, membrane chemistry off, lipids off,
  the charge field on and off), the shed off and on, G, a snapshot saved and loaded at once (exact), G with bSign plus (all +) and mixed
  (3 +, 9 -). Atoms and charge rounding exactly 0 in every sample but the paused instant of each resize (as before); energy within -0.033
  and +0.026 while 16.3 M came in. Every experiment run: atoms and charge 0, energy within -0.11 and +0.30.
- **Old snapshots**: a C12f snapshot (`c12f-dark_s3` at 2 min) loads with the ion flow and every N1 part off; an N1-branch snapshot (the
  Oases preset at 20 min, 6000 cells) loads with N1 as saved, the ion flow off, the shed off and bSign plus; both run on with atoms and
  charge 0 (`merge-n1-reload-*`).
- **Consoles clean**: headless Chrome (every run, and `tools/shot.py` on the presets oases, plumes, vent, shallows, lab, the default
  scene neon and harmonic, the Oases preset harmonic), phone size (`tools/shot.py --mobile`, the Oases preset: the short
  IONS, PIGMENTS, WATER and OASES lines fit), headed Firefox (the Oases preset with the F overlay and the default scene: no console
  messages, 49 fps). A moment after a `?snap=` load in the live page (not paused, as `tools/shot.py` opens it) the panel showed an
  energy rounding of +50 for a few frames; 20 s later +0.07, and the experiment runner's reloads stay at +0.08 (a frame-old read-back
  meeting the loaded books, cosmetic).

### Speed after the merge (GPU free)

Measured as README "Speed after the C12e/H1/APP merge" (headless Chrome, GTX 1650, 1280 x 800, the default scene, seed 3, MAX; 2000
cells for 150 s, 10 000 for 60 s; three runs each, alternating the looks; `experiments/conditions/merge-n1/speed.json`, table by
`experiments/conditions/c12f/speed.py merge-n1-speed`; one harmonic 2000 run failed in the runner before the page loaded and was rerun):

| cells | neon look | harmonic look | before (C12e/H1/APP merge) |
|---|---|---|---|
| 2000 | x7.63, x7.35, x7.38 (mean x7.45) | x8.23, x8.12, x8.04 (mean x8.13) | x7.39 / x7.75 |
| 10 000 | x1.90, x1.88, x1.75 (mean x1.84) | x2.04, x2.06, x2.07 (mean x2.06) | x1.75 / x1.92 |

A little faster than before both steps (1 to 7 %): C12g's charge field off saves its relaxation sweeps, which pays for N1's water pass,
the caustic light and the currents' reads. The follow-ups cost nothing measurable (one more counter, a spread9 when a pigment wears).

### Known issues

- The oases mark where life STARTS and, in the default scene, the lasting oasis at the spot's edge; in a fully lit dish they do not keep
  life near them (above). Next knob: plumes shorter than the dish (`?bury=`, `?curspeed=`), or a smell for trace.
- The shed sends a worn pigment's trace to the 3 x 3 pixels under the cell only while trace moves in the dish (as every excretion);
  otherwise it stays in the stock.
- One run per seed; the shed-off control only in the Oases preset.

## Step M1: whole membranes

Claude's call (BUILD QUEUE 2c, 2026-11-16): membranes were mostly holes (mean integrity 0.05 to 0.25 in the C12g runs), so the C12g ion
block, the C12e osmosis and the coming T1 "inside" (sheltered inner cells) could not act, and a stock held little (0.3 + 0.7 x
integrity of its room). First the membrane material's BUDGET was counted (new counters), then the waste it showed was fixed by two
derived rules, each its own switch. Plus two preset tasks: the dark vents (Task B) and the oases' geography (Task C).

### Diagnosis: the membrane material budget (EXPERIMENTS.md "Whole membranes", 1)

New counters (src/whole.js, ledger LG_M1) count, per s, every way bilayer material (soap glL/tlL, oil lL) enters or leaves the
membranes: FUSED from the dish (soap, oil), MADE by the C12b builder from atoms (soap = head + l + L, oil = l + L), BITTEN out, SHED
back into the dish, SPILLED at deaths and bursts, given TO NEWBORNS at births; and, when the builder wanted soap it could not make,
what it lacked first (a head, l, L, the battery). A census gives the integrity's spread (bins), the bilayer held against wanted, and
the cells whose stocks hold L, l, and both with a head. `experiments/conditions/m1/memb.py` reads each cell from a snapshot (its
membrane, stock and the dish under it).

Ten minutes of five scenes with the fixes off (`batch-diag.json`, seed 3; means over 2..10 min, molecule units per s):

| scene | cells | integrity; whole (>= 0.6) / holes (< 0.2) | fused soap / oil | made soap / oil | bitten soap / oil | shed oil | spilled | builder short of L / l | stocks holding L |
|---|---|---|---|---|---|---|---|---|---|
| default | 637 | 0.46; 34 % / 25 % | 1.41 / 3.14 | 0.05 / 0.03 | 1.26 / 0.46 | 2.61 | 0.26 | 64 / 33 % | 1 % |
| Oases | 162 | 0.83; 80 % / 6 % | 0.02 / 0.94 | 0.12 / 0.07 | 0.01 / 0.00 | 0.94 | 0.08 | 97 / 2 % | 61 % |
| shallows | 4431 | 0.34; 25 % / 54 % | 2.77 / 31.9 | 0.50 / 0.20 | 2.13 / 1.00 | 30.7 | 0.93 | 72 / 28 % | 6 % |
| oxygen, spot | 395 | 0.56; 43 % / 11 % | 0.58 / 2.01 | 0.13 / 0.04 | 0.37 / 0.15 | 1.78 | 0.38 | 86 / 11 % | 4 % |
| oxygen, whole dish | 490 | 0.55; 49 % / 28 % | 0.26 / 8.44 | 0.09 / 0.05 | 0.19 / 0.17 | 8.20 | 0.13 | 81 / 17 % | 6 % |

(molecule units of 4096 counts per s, the whole dish; "spilled" at deaths and bursts; the newborns took 0.1 to 0.5 per s. Heads were
missing in under 1 % of the builder's shortfalls, the battery in 1 to 3 %.)

What the numbers say, plainly:
1. **The bottleneck atom is the heavy linker L.** Every soap and every oil molecule needs one L; when the builder wants soap it lacks L
   first in 64 to 97 % of the cases (the light linker l in the rest; heads and batteries almost never). Only 1 to 6 % of the cells
   hold any L in their stock (61 % in the Oases preset, where mineral springs and l-dripping oases are spread over the dish). Heads
   (free g and t) are in 97 to 100 % of the stocks; batteries are empty in under 15 %.
2. **The linkers are where the springs were, not where the cells are.** Cell by cell (memb.py on the 20..40 min snapshots of
   `merge-n1-default_s3`, `c12g-oxy-spot_s3`, `c12g-oxy-full_s3`): holey cells (integrity < 0.2, 64 to 79 % of the cells there) hold
   no L at all, have no soap, oil or free linkers in the dish under them, and sit in the light away from the springs; the whole cells
   sit on or next to the springs' crust and oil. The crust that holds most of the dish's L (heavy crust LL: 88 units in the default
   scene at 20 min, 1258 in the oxygen spot dish) lies in dense patches under about 3 % of the cells (34 of 1000 cells sit over more
   than 0.1 per R²).
3. **Oil was wasted.** The biggest flow of all was oil going in and out: fused 0.9 to 32 units per s and shed again just as fast.
   Oil is soap without its head, but a cell took it only between its soap's tails; on a side without soap it was shed at once.
4. **Bites ate soap as fast as fusion brought it** where the free light atoms are (default: fused soap 1.41 against bitten 1.26 per
   s): a whole bilayer was bitten as freely as a torn one.
5. Spills at deaths (0.1 to 0.9 per s) and the newborns' share (0.1 to 0.5) are small; nothing was lost to "wear"; tearing by
   osmosis was nil.
6. **When the springs stop, the membranes go.** In the default scene the springs dry up at 4 minutes; integrity is 0.4 to 0.5 at 2
   to 10 min and falls to 0.2 by 20 min as births dilute what the colony holds.

### The fixes (each its own switch; rules panel group "Whole membranes (step M1)")

**HEAD ON OIL** (`?oilsoap=0` turns it off). Oil (lL) is exactly a soap's tail. A side short of soap whose oil is more than its soap's
tails take puts a head from the stock on it: g + lL -> glL, t + lL -> tlL, the table's own "head on" reaction (step C12 ran it only
in the open dish), at the bilayer's reseal rate:

    x = min(wS - S, (O - cap S) / (1 + cap))     (soap short; oil beyond the tails of the soap it will have; cap = oil per soap, 1)
    events per tick = repK dt 2 / (1 + k) x, rounded at random      (k: the bilayer's stiffness, as the C12b builder)
    head: the head gene's share of g first, then t, as far as the stock holds them
    battery pays the head bond's spark (soap's build sparks - oil's: 0.25) + the rise if the bond is uphill (old table: 0.5);
    heat gets the spark + the release (electrons: g-head 1.5, t-head 3.25)

Fusion takes oil for the soap still short (after the dish's soap), and oil waiting for a head is not shed (the shed's oil limit is the
tails of the soap the side wants, plus that shortfall). Without heads in the stock all is as in step C12b.

**BITES THROUGH THE BLOCK** (`?biteblock=0`). The biting atoms (C6c, C12b) are free IONS, and step C12g's rule is that an intact
bilayer keeps ions away from its oily core. So they reach a side's chains where it is torn, and through the intact share only at the
bilayer's own ion leak:

    a side's bilayer exposure x ((1 - its integrity) + integrity x ionPass)        (ionPass 1/20; needs the ion block on)

The crust wall, outside, is bitten as before. A whole membrane now resists bites, a holey one unravels as fast as before: poisoned and
poor cells stay leaky.

Nothing else changed: the counters only count; the books are exact (a head moves from the stock into a soap with the oil's l and L,
the spark from the battery and the release to heat; the lipids' chemical energy is the ledger's snapshot as before). Old snapshots load
with both fixes off ("saved before step M1").

Candidates looked at and not taken (by the evidence): repair priority from the battery (batteries were not the limit: under 2 % of
the builder's shortfalls), a cheaper crust wall (a wall does not seal: the C12g block rightly ignores it), more L from springs (a scene
change: left to the user, below).

### What changed (EXPERIMENTS.md "Whole membranes", 2 and 3)

The same five scenes with both fixes on (`batch-fix12.json`, 10 min, seed 3), then records with the fixes on and controls with them off,
on the same code (`batch-final.json`, `batch-off.json`, seed 3; default 20 min, oxygen spot 40 min, oxygen whole dish 40 min on, 20 min
off). Mean integrity, the share of whole membranes (>= 0.6) and of holes (< 0.2):

| run | fixes off | fixes on |
|---|---|---|
| default, 2..10 min | 0.46; 34 % / 25 % | 0.49; 40 % / 33 % (soap bites 1.26 -> 0.33 per s) |
| default, 10..20 min | 0.27; 16 % / 56 % | 0.32; 22 % / 53 % (0.24 at 20 min) |
| Oases, 2..10 min | 0.83; 80 % / 6 % | 0.92; 92 % / 3 % |
| Oases (20 min runs of Task C) | (merge-n1: 0.53 to 0.59 at 20 min) | 0.66 to 0.92 at 20 min (whole 55 to 95 %) |
| shallows, 2..10 min | 0.34; 25 % / 54 % | 0.55; 47 % / 26 % (0.64, 57 % whole at 10 min) |
| oxygen spot, 2..10 min | 0.56; 43 % / 11 % | 0.72; 66 % / 7 % |
| oxygen spot, 20..40 min | 0.77; 74 % / 6 % | **0.94; 94 % / 0 %** (0.97, 99 % whole at 40 min) |
| oxygen whole dish, 2..10 min | 0.55; 49 % / 28 % | 0.67; 61 % / 18 % |
| oxygen whole dish, 10..20 min | 0.27; 20 % / 63 % (3576 cells) | 0.65; 53 % / 5 % (2445 cells) |
| oxygen whole dish, 20..40 min | - | **0.77; 70 % / 2 %** (5410 cells; 0.86, 82 % whole at 40 min) |

Plainly:
- **Where linkers keep coming, membranes are now whole.** In the oxygen dishes (a never-drying mineral spring), the shallows and the Oases
  preset most cells hold a whole membrane, with a few leaky ones at the colonies' rims and in lineages that want thick membranes.
  Head on oil turned the oil churn into soap (0.1 to 0.45 soap per s made this way; the oil fused-and-shed fell from 2 to 32 to 0.3 to
  6 per s), and bites on whole membranes fell 3 to 6 times (soap bitten 0.37 -> 0.06 per s in the spot dish).
- **Where the linkers run out, they still go.** The default scene's springs dry up at 4 minutes, so a growing colony dilutes what it
  once took: 0.5 at 2 minutes, 0.24 at 20 minutes, with the fixes or without. That is the honest state of a linker-starved dish, not a
  leak in the rules; a lasting linker source (a mineral spring that does not dry, as in the oxygen dishes) is the scene's choice.
- **Cells evolve thin membranes.** In the oxygen dishes the thickness gene fell from 0.012..0.017 (the founders' and the first
  minutes') to 0.005 within 40 minutes, with the fixes and without (the off control too: 0.0055): a thin bilayer is whole with a third of the material. So part of
  the rise in every 40-minute run (off: 0.41 at 10 min to 0.77 at 30..40 min) is selection, not the fixes. In the default scene, where
  nothing seals for long, the gene drifts up instead (0.017 to 0.033).
- **Variety by lineage**: in each dish the holey cells belong to lineages with a high thickness gene (wanting 2 to 3 times more than
  their neighbours) or sit away from the springs; bursts (only a membrane that has been whole can burst) rose with the whole membranes
  (oxygen whole dish 10 to 12.5 per s with the fixes, 1.6 without them, 0.5 in the C12g run).

### Downstream: what whole membranes change (EXPERIMENTS.md "Whole membranes", 3)

Same code, fixes on against off (`down.py`; one seed each, so differences between lineages count as much as the rules):

| | oxygen spot 20..40 min, off / on | oxygen whole dish 10..20 min, off / on | oxygen whole dish 20..40 min, on | default 10..20 min, off / on |
|---|---|---|---|---|
| ion flow held back by the block | 68 % / 41 % | 29 % / 41 % | 52 % | 26 % / 28 % |
| cells passing ions at < half a neutral's rate (tight) | 58 % / 3 % | 6 % / 19 % | 27 % | 10 % / 8 % |
| channel level gene (mean, spread) | +0.08 (0.92) / **+1.61 (0.40)** | +0.46 (0.73) / +0.87 (0.82) | +0.40 (1.00) | +0.29 / +0.38 |
| channel balance (cation-only / anion-only cells) | +0.23 (575 / 135) / -0.31 (65 / 475) | +0.13 (2021 / 838) / -0.19 (244 / 1372) | -0.06 (1293 / 1805) | -0.35 / -0.39 |
| swelling; puffed / shrunk cells | -0.026; 2 / 58 vs -0.028; 0 / 52 | -0.006; 7 / 35 vs -0.012; 7 / 36 | -0.011; 58 / 203 | -0.008; 0 / 10 vs -0.003; 0 / 3 |
| free t made inside / taken in / put out per s | 11.6 / 8.4 / 1.0 vs **0.65 / 9.3 / 0.11** | 136 / 25 / 19 vs 66 / 19 / 9 | 227 / 40 / 42 | 17 / 1.7 / 1.0 both |
| cells burning their own t / breathing outside t | 290 / 205 vs **14 / 409** | 2236 / 372 vs 1206 / 434 | 3631 / 649 | ~420 / ~3 both |
| bursts per s | 0.84 vs 0.32 | 1.57 vs 9.93 | 12.5 | 1.11 both |

Plainly:
- **The ion block now holds ions back** where membranes are whole: 41 to 52 % of the ion flow in the oxygen dishes with the fixes (19
  to 20 % in the C12g runs, 29 % in the whole dish's off control). The spot dish's off control held back more (68 %): its lineage kept
  narrow channels, and by 30 minutes its membranes were mostly whole too (the thin membranes, above).
- **The channel genes matter more**: with whole membranes the spot dish's lineage opened its channels wide (level +1.61, 5 x the
  founders', spread 0.40: the strongest and narrowest the census has shown) and turned them toward anions (the takers t, T: 475
  anion-only cells against 65); so only 3 % of its cells end up tight, against 58 % in the off control, whose channels stayed near the
  founders' and whose holes did the passing. The whole-dish lineage went the same way more mildly (+0.87, anion-leaning). Selection or
  drift? The neutral control in the whole dish (`?channels=0`: every cell's channels at the base level, the genes drifting with no
  effect; 10..20 min) ended at level +0.43 (spread 0.82), balance +0.33: the whole-dish lineage's +0.87 / -0.19 lies within that drift;
  the spot lineage's +1.61 (spread 0.40) lies well above it (suggestive; one seed, and the control is the whole dish). The control also
  shows what fixed channels would do with whole membranes: 68 % of its cells tight, 66 % of the ion flow held back.
- **Osmosis still swells little**: cells shrink a little (the ion-rich dish outside), a few puff; no visible change against the
  controls. Whole membranes did not make osmosis bite more: the cells open their channels instead.
- **Oxygen kept or released**: in the spot dish with whole membranes the self-burn loop of step C12d (a pigment splits the water-like
  gt, the cell burns its own g + t) nearly vanished (cells burning their own t: 14 against 290; t made inside 0.65 per s against 11.6),
  while cells breathing OUTSIDE t doubled (409 of 912 against 205): the haze is eaten from outside, as C12e hoped. In the whole dish
  the loop stays (1206 to 3631 self-burners). One seed each: worth a second look before reading much into it.
- **Bursts** rise with whole membranes (only a membrane that has been whole can burst): 10 to 12.5 per s in the whole dish.

### Task B: the dark vents (charge field off)

Step C12g found that, with the dish-wide charge field off, the Deep vents' givers piled up at the cores, the zone where giver meets taker
thinned to a shell, and life died by about 4 minutes. Retuned within the preset's own options (EXPERIMENTS.md "Whole membranes", 4):
18 pilots of 5 minutes (`batch-ventpilot*.json`, seed 3): the vents' rate (10, 15, 20, 40, 80 atoms per s), their heat (2, 3, 5, 10 per
atom), the sea (level 0.5, 1, 2; rate 0.02, 0.05, 0.1), the starter charge (0.55, 0.9), where the founders start, which engines they
carry (`?genes=`), and the M1 fixes and the ion block off.

- **The geography is there.** At 1 minute (dark_s3, as shipped): free G 1.8 per R² and g 1.9 at 3..6 R (the hot core, 3.7 heat per R²,
  the sea's T burnt to 0.05), then a cold zone 6..20 R where g (1.0 to 0.17), G (0.4 to 0.04) and the sea's T (0.23 to 0.43) sit side
  by side; by 5 minutes g and G have spread to 20..30 R at 0.7 to 1.6 and 0.2 to 0.5 with T 0.4: a broad ring of food round each vent.
- **One change kept: the founders start ON that ring** (`ring: [8, 20]` in the preset, `?ventring=a,b`; they started as blobs on the
  hot cores). At 1 minute 400 of 600 are alive (C12g: 41 to 44 at 2 min) and they sit 6 to 25 R from the vents
  (`experiments/keep/m1/dark-vents-rings-1min.jpg`: three loose rings of dim green cells round the vents' green fuel clouds).
- **Life still does not hold in total darkness.** Every pilot and both seeds of the 40-minute runs die: the retuned preset (`dark_s3`,
  `_s7`) has 47 to 53 cells at 2 minutes and none after 4.5 and 7 minutes; with every founder carrying only the gradient engine
  g + T -> gT (`dark-eaters`, a probe) 230 to 240 at 2 minutes, none after 6 to 8 minutes. More food (vents 80 per s, a sea at 2 per
  R²), a fuller starter (0.9), less heat, a wider ring: no pilot kept more than 14 cells at 5 minutes.
  The budget says why (per cell per s, from the samples): the random founders earn 0.006 from the gradient at 30 s against 0.025 of
  upkeep and crawling (they carry two or three engines, most useless in the dark, and pay upkeep for each; crawling is 40 to 60 % of
  the cost); the founders that all carry only g + T earn 0.023 against 0.028, and within a minute and a half their income falls four
  times (0.0056 at 2 min against 0.012 of costs): they eat the g near them faster than the vents' slow spreading (no charge field to
  push it out) brings more. Saturation (C12e) costs a quarter to a third of the gradient engines' events. With the M1 fixes
  off, or the ion block off, the same.
- So the dark vents are an ECONOMY problem now, not a geography one. Not fixed here (it needs rules: e.g. upkeep only for engines that
  ran, or vent water that carries its givers further); the preset keeps random founders (selection has something to pick from).

### Task C: the oases' geography

N1 found that in the Oases preset cells sit near oases only by chance (the currents spread trace over the dish faster than it settles),
and that 5 x faster settling over-shoots. Four 20-minute runs (`batch-oases.json`, seed 3, with M1 on; `where.py`, `n1/analyse.py`):

| run | cells 5 / 10 / 20 min | within 15 R of an oasis, 10 / 20 min | light made (10..20 min) | integrity 20 min |
|---|---|---|---|---|
| as shipped (bury 1/150 per s, currents 0.35 R/s, oases 1 atom/s) | 76 / 726 / 6000 | x1.8 / x1.0 | 98 % | 0.66 |
| bury 1/60 | 58 / 243 / 996 | x0.9 / x0.4 | 10 % | 0.92 |
| bury 1/60, currents 0.2 R/s | 107 / 886 / 1455 | x0.7 / x1.6 | 58 % | 0.82 |
| bury 1/60, oases 2 atoms/s | 65 / 562 / 4414 | x0.7 / x1.1 | 92 % | 0.70 |

No setting gives the wanted geography: faster settling makes trace so scarce that light stops paying (eaters on the mineral springs take
over: 59 % eaters with bury 1/60), and where light still pays the cells sit at the oases no more than chance by 20 minutes. What the
pictures show instead (`experiments/keep/m1/oases-10min.jpg`): colonies centred on the MINERAL springs, which now matter twice (food and
the heavy linker L that every membrane needs). The preset is left as shipped; the knobs are not the lever. A smell for trace (cells
climbing a plume) is the next thing to try.

### Checked

- **Books** (`check.json`, seed 5, the whole dish lit, 420 s at MAX: soap, oil, linker, ion, mineral, vent and emulsion springs; N; 40 cells
  placed with the add-cell tool; a wash; two resizes; head on oil off and on, bites through the block off and on, the ion block, the lipid
  membranes and the membrane chemistry off and on at runtime; G; a snapshot saved and loaded at once): atoms and charge rounding exactly
  0 in every sample but the two paused instants of the resizes (the old grid not yet drained, as before; the energy line jumps at the
  same two instants); energy within -0.061 and 0 elsewhere while 14.4 M came in; the snapshot loaded exact. Every experiment run: atoms
  and charge 0 in every sample, energy within -0.06 and +0.18.
- **Old snapshots**: a snapshot made before M1 (`merge-n1-default_s3` at 10 min) loads with both fixes off ("saved before step M1") and
  runs 60 s with atoms and charge 0 (`reload.json`).
- **Consoles clean**: headless Chrome (every run), phone size (`tools/shot.py --mobile`, the oxygen preset: the short MEMBRANES line fits
  on one line), headed Firefox (the oxygen preset with the F overlay: the MEMBRANES line and the overlay's three lines; no console
  messages).
- **Speed** (GPU free, as "Merge: C12g + N1": headless Chrome, 1280 x 800, the default scene, seed 3, MAX; 2000 cells 150 s, 10 000
  60 s; three runs each; `speed.json`):

  | cells | neon look | harmonic look | before (Merge: C12g + N1) |
  |---|---|---|---|
  | 2000 | x7.48, x7.49, x7.56 (mean x7.51) | x7.93, x7.87, x7.86 (mean x7.89) | x7.45 / x8.13 |
  | 10 000 | x1.85, x1.87, x1.87 (mean x1.86) | x2.08, x2.11, x2.05 (mean x2.08) | x1.84 / x2.06 |

  No change within the runs' spread (the harmonic 2000-cell runs 3 % slower, inside the earlier runs' range); the fixes add a few
  operations per side and tick in the eat pass and one census block in the ledger pass.

### Known issues

- The default scene stays holey after its springs dry (0.24 at 20 min): a linker-starved dish. Membranes are whole only where linkers keep
  coming (or where lineages evolve thin membranes). A lasting mineral spring in the default scene would change that; a scene choice left
  to the user.
- The heavy linker L is still the bottleneck everywhere (the builder short of L in 56 to 97 % of its shortfalls): most of it lies in
  heavy crust patches under a few % of the cells. Grazing serves only the cells on them; spreading membrane stuff through a colony is
  T1's kin channels' job.
- Oil still goes in and out of whole cells' membranes for nothing (fused and shed again, 0.3 to 3 per s): free, matter-neutral, but it
  makes the counters noisy. The shed rounds each side's small excess up to a whole count per tick.
- The dark vents do not hold life (above): an economy problem, needs rules.
- The Oases geography is not reached by its knobs (above).
- One seed per condition (two for the dark vents); the downstream differences (channel genes, the self-burn loop) may be lineage luck.
- LG_M1 grew the ledger (LEDGER_WORDS 30976 -> 31488) and EatP by `m1[2]` (1856 bytes); the Cell, the genome and the stock did not grow.

## Step T1a: tissues 1, an inside, kin channels, the self marker

BUILD QUEUE item 3 (2026-11-17): the first pieces of "T1. Tissues that pay" (CLAUDE.md). What a cell gains by being inside a tissue, a way
for relatives to recognise each other, and a channel through which they share; plus wild and blank founders for the random-colony
experiments, and two scene fixes (a lasting mineral spring in the default scene, a smell for trace). Every piece is its own switch (rules
panel group "Tissues 1: inside, kin, marker (step T1a)", URL options below), derived from what is there; no rule names a role.
Code: `src/kin.js` (switches, knobs, census, panel line), `cell_eat.wgsl` (plan, eat, ledger: "step T1a"), `cell_common.wgsl`
(`kin_match`, `kin_accept`, the genes' drift), `cell_step.wgsl` (the clock), `cell_draw.wgsl` (the view, the texture), `src/genome.js`
(the genes, founder modes).

### An inside (`?inside=0` turns it off)

A membrane side is COVERED when the step lists a neighbour across it (Cell.nbr, the pumps' contact list) closer than `press` x the two
radii (1.1). A covered side does not trade with the dish under it; only free sides do. Each per-cell and per-side exchange with the dish,
checked one by one:

| exchange | before | now |
|---|---|---|
| passive exchange (every substance, ions, oxygen-like t, the haze's excited atoms) | the cell's 9 pixels, the whole membrane | x the FREE SHARE of the perimeter: 1 - seal x (covered sides' length) / perimeter |
| bites (C6c weave, C12b lipids) | per side, the pixel outside its middle | covered sides are not bitten (x (1 - seal)) |
| pumps to the dish (C7) | per side, a free side only when contact pumping is on | a covered side never reaches the dish (x (1 - seal)) |
| fusion of soap / oil (C12, C12b) and grazing crust (C12b supply fix) | the 9 pixels under the cell | x the free share |
| osmosis's outside (C12e) | the free ions in the 9 pixels | over a covered side, the neighbour's inside (its free ions per R^2), weighted by length |
| pumps across contact (C7) | neighbour to neighbour | unchanged (they already go to the neighbour) |
| light | falls on every cell | unchanged: a 2D dish lit from above |
| heat (temperature, heat damage) | the 9 pixels' heat | unchanged: heat is not matter; it passes through cells |
| spills at deaths and bursts, expelled crust, shed lipids, a worn pigment's trace | into the dish under the cell | unchanged (debris leaves through the tissue's gaps; a toy simplification) |
| smell (corners sample the grid) | | unchanged (sensing, not exchange) |

`seal` (1) is how much of a covered side is closed. So a rim cell meets the haze, the vandal atoms and oxygen through its free sides, and
an enclosed cell meets none of them, but it also gets no food, heads, linkers or soap from the dish: only what its neighbours pass on.

### Kin channels (`?kinchan=0`; controls `?kinnull=1`, `?kinblind=1`)

Gap junctions / plasmodesmata, a gene `kin.x` (0..1, how far the cell opens them). Two cells in CONTACT (each lists the other, pressed)
share small NEUTRAL molecules down the gradient, free:

    conductance G = min(open_i x accept_i, open_j x accept_j)          (both cells must open their half, as both sides' glue in C10)
    per tick, per channel: the share min(1, kinK x G x wall / R x speed x dt) of the way to equal concentrations
                           (wall: the shared sides' length; speed: the molecule's own spreading speed, EP.ratio; kinK 1 per s)
    an inflow x the receiver's room (1 - fill); whole counts at random; a pair moves at most kinCap (1/32) of the source per tick

What passes: the four FUELS (food), the free LINKERS l and L (membrane building blocks: L is the membrane's bottleneck, M1) and TRACE (the
vitamin). Not the free ions (g t G T and the excited atoms: charged, they cross a bilayer only through the ion channels of C12g, which face
the dish; leaving them out also keeps the membrane voltage and charge books simple), not lipids or crust (too big). The lower-index cell of
each pair works the pair out in the plan pass; both cells apply it in the eat pass (the same numbers), so every count leaves one stock and
arrives in the other. With the pumps' worst case (6 sides x 2 slots, out and pulled) the six pairs a cell can be in never take a stock
below 0 (`kinCap` is capped at (1 - pumps' worst) / 6).

Controls: `null` the channels move nothing while their genes drift (the neutral control); `blind` the channels open to every neighbour
(kinship ignored: does recognition matter?).

### The self marker as a membrane landscape (`?clock=0`: no drift)

Marker genes `mark` (Bio words 76..79): an ANGLE (0..2 pi), a PERIOD (0.12 to 0.5 R; the founders 0.15 to 0.4), a PHASE (0..2 pi), and a
DISPLAY gene (0..1). They set a fine stripe pattern on the membrane, cos(q . x + phase), q = 2 pi / period in the angle's direction (in
the dish, as the cell's key lattice). They have no other effect. At every birth (with mutation on, key M, or hard light's extra) they
drift as a MOLECULAR CLOCK: Gaussian steps of clockSize x (0.02 rad of angle, 1 % of period, 0.05 rad of phase), never a jump; so the
marker distance between two cells grows with the births since their common ancestor.

At a contact the two patterns lie on top of each other along the shared wall and beat (moire). KINSHIP:

    N = |q_i - q_j| x ell / (2 pi)                (beat fringes across the wall; ell = (r_i + r_j) / 2, a honeycomb side)
    kinship = exp(-(pi N)^2 / 6) x (1 + cos(phase_i - phase_j)) / 2 x display_i x display_j

Near-identical patterns beat slowly (one bright band along the whole wall: N << 1, kinship near 1); different ones beat fast (many fringes
that cancel: kinship near 0). exp(-(pi N)^2 / 6) is the start of the sinc that the exact overlap integral gives, without its side lobes.
Each cell ACCEPTS a neighbour as kin as far as kinship is above 1 - its TOLERANCE gene (`kin.y`; smoothstep over 0.1). Hiding the marker
(display) lowers kinship for both: others do not recognise the cell, and its own channels close (camouflage costs). The kinship per
contact is what P1's kin sparing and engulfing will read.

How it differs from the IDENTITY KEY (Bio.key, steps 3b..C13): the key is the cell's moire LATTICE, the one its fields beat with and its
glue compares; it is under selection (fields, adhesion), so unrelated lineages can converge on the same key. The marker does nothing but
be compared: it drifts neutrally, so it records descent (like MHC, or the fusion genes of slime moulds and sea squirts).

### Lineage view and the marker's texture

View `marker` (key V cycles to it; `?view=marker`): the body filled in its marker's colour, like Brainbow / Confetti lineage tracing: the
angle sets the hue round the colour wheel (each founder its own hue; close relatives close hues, drifting apart over time), the period the
brightness. Zoomed in (`?zoom=` 3 and more), each membrane tube carries the marker as fine stripes, as deep as the cell displays it
(surface immunostaining); in the harmonic look on the green rim.

### Wild and blank founders (`?founders=wild|blank`, the New culture dialog's "genes")

- std (default): today's founders with a marker each (their own random stream), display 1, no kin channels (0), tolerance 0.5.
- blank: the newer ABILITIES at 0: no pumps, every guide gate 0 (push 1), uniform walls, no A' share, stretch / ion genes at the knobs'
  values, no kin channels.
- wild: every gene drawn over the whole range mutate() keeps it in: heat tolerance, permeability, membrane (mix, thickness 0.002..0.2,
  stiffness, selectivity, stretch tolerance, ion channels), pumps (each slot half the time empty, else any substance either way, rate
  0.05..6), walls, lipids, field genes, gates, push, display, kin channels, tolerance. The ENGINES keep the founder's habit (slots and
  rates: a founder must be able to eat), and key, receptors and body are random already. `?wild=groups` picks the gene groups (body,
  membrane, pumps, walls, lipids, fields, gates, kin; default all).
Both from their own random streams (`krng`, `xrng`), after every other draw, so a seed's std founders are unchanged.

### Scene fixes

(a) The default scene's MINERAL SPRING lasts (never dries; `?lasting=0`: 240 s as before), since M1 found the colony's membranes starve
of linkers once it dries. (b) A SMELL FOR TRACE (`?smelltrace=0`): the membrane's six corners already smell the fuels (energy-weighted);
they smell trace too, each unit weighing as traceWorth (50) units of the richest fuel x (1 - cofactor(trace inside)) / (1 - f0): 1 with
no trace inside, 0 when the cofactor is saturated (nothing while the cofactor rule is off). A cell short of trace climbs its plume; a sated
one follows the fuel.

### What it looks like

- The lineage view (`marker`): a culture of mixed founders is confetti, every founder its own hue (Brainbow-like); a colony from one
  founder is one family of hues that mottles slowly as the clock drifts (yellow-green to green, or salmon to rose), and two lineages
  that meet keep apart in colour as in kinship (0.01). `experiments/keep/t1a/lineage-view-*.jpg`.
- Zoomed in (x3 and more), every membrane tube is broken into fine regular dashes, the marker's stripes, their spacing and slant
  different from cell to cell, faint on cells that display little; in the harmonic look the green honeycomb rims are dotted like an
  immunostained surface. `experiments/keep/t1a/marker-texture-close-*.jpg`.
- The inside and the kin channels have no look of their own (a rim cell looks like an inner one); the TISSUES panel line counts them.

### Experiments (EXPERIMENTS.md "Tissues 1: inside, kin, marker")

Random colonies (`?spread=colonies&colonies=6`, founders wild or blank, the default scene and the Oases preset, seeds 3 and 7, 30 min),
each with the kin channels' neutral control; two inside-off controls; the smell for trace on / off in the Oases preset (seeds 3, 7); the
oxygen spot dish (seed 7) with its neutral control. Plainly:

- **The colonies hardly meet.** Every run crashes in its first 2 to 5 minutes (2000 founders down to 4 .. 700 cells) and one colony
  survives and fills the dish alone (in the default scene always the one sitting in the spotlight). Where two lineages touched, their
  kinship was 0.01 and their hues stayed apart.
- **Kin channels do not spread beyond drift**: blank founders' gene rises from 0 to 0.23 .. 0.31 in 30 min, the neutral control's to
  0.21 .. 0.29; wild survivors end at 0.23 .. 0.57 against 0.31 .. 0.45 in the control (also 0.69 against 0.63 in the oxygen dish). The
  channels work when open (up to 3 to 9 fuel units per s over a full dish), but with one lineage per dish every neighbour is kin anyway.
  The DISPLAY gene wanders (0.37 .. 0.84 from 1 or from wild) as much in the control: drift. An honest null, as for C13's gates.
- **Rim and inside cells differ, but mostly by geography**: in the default scene inner cells hold fuller batteries (0.30 .. 0.47 against
  0.03 .. 0.17 at the rim), less whole membranes (0.63 .. 0.84 against 0.85 .. 1.00) and more of their own free t; the inside-off controls
  show the same gradients. The inside itself doubles the free t enclosed cells keep (they cannot vent it) and barely changes the rest:
  with whole membranes (M1) little haze gets into any cell.
- **The smell for trace works early**: at 10 min x2.3 and x2.5 more cells within 15 R of an oasis than the area there (trace under them
  twice the dish's mean), against x0.0 and x1.6 without it; by 20 to 30 min the dish is full (6000 cells) and the share is the area's again.
- **The M1 oxygen finding holds on a second seed**: whole membranes, the self-burn loop nearly gone (51 and 23 self-burners against 384 and
  429 cells breathing outside t, seed 7 with and without the kin channels; seed 3 in M1: 14 / 410). The channels open wide again (+1.71),
  this time toward cations (M1's seed 3 went toward anions): the opening repeats, the direction is lineage luck.
- **The default scene's lasting mineral spring** keeps its colony's membranes mostly whole (integrity 0.67 to 0.88 at 30 min in the colony runs,
  against 0.24 at 20 min in M1 once the spring dried).

### Checked

- **Books** (`check.json`, seed 5, the whole dish lit, 420 s at MAX): springs, N, 40 cells placed with the add-cell tool, a wash, two
  resizes, every T1a switch toggled at runtime (inside, kin channels, blind, null, clock, smell; seal 0.5, kinK 20), G and N with WILD
  founders, a snapshot saved and loaded at once (exact): atoms and charge rounding exactly 0 in every sample but the two paused resize
  instants (as before); energy within -0.041 and 0 elsewhere while 14.7 M came in. Every experiment run: atoms and charge 0 in every
  sample, energy within -0.17 and +0.37.
- **Old snapshots**: the M1 default snapshot at 10 min loads with the inside, kin channels, clock and smell off, its genomes widened
  (marker and kin genes 0), and runs 60 s with atoms and charge 0 (`reload.json`).
- **Consoles**: headless Chrome (every run), headed Firefox (the lineage view, the TISSUES line and overlay: no console messages),
  phone size (`tools/shot.py --mobile`, six wild colonies in the lineage view, a finger tap on the dish: the short TISSUES line fits on one
  line, the colonies show as distinct hues; no console messages but the usual powerPreference note).
- **Speed** (GPU free, as "Step M1": headless Chrome, 1280 x 800, the default scene, seed 3, MAX; 2000 cells 150 s, 10 000 60 s; three runs
  each; `experiments/conditions/t1a/speed.json`, table by `experiments/conditions/c12f/speed.py t1a-speed`):

  | cells | neon look | harmonic look | before (Step M1) |
  |---|---|---|---|
  | 2000 | x7.65, x7.76, x7.67 (mean x7.69) | x7.93, x7.87, x8.01 (mean x7.94) | x7.51 / x7.89 |
  | 10 000 | x1.83, x1.88, x1.83 (mean x1.85) | x2.01, x2.06, x2.02 (mean x2.03) | x1.86 / x2.08 |

  No change within the runs' spread (the default scene's lasting spring and the cover check per side cost about what the noise is).

### Known issues

- The founders' crash leaves one colony per dish, so "colonies meeting" and kin recognition between lineages are barely tested.
- The kinship formula's phase term compares the two genes' phases directly ("in register"), not the stripes' positions on the wall: a
  toy simplification (the exact overlap would make kinship flicker with every move).
- Crust expelled, shed lipids, a worn pigment's trace and the spills of deaths still leave into the dish under a cell, enclosed or not
  (debris escapes through the tissue's gaps); light and heat reach every cell (a 2D dish lit from above; heat is not matter).
- Kin channels pass neutral molecules only (fuels, l, L, trace), not ions; the lower-index cell works out each pair, so a pair's flow is
  one-tick old for the other cell's view (exact in the books).
- The lineage view's fill is bright on a packed dish; `moire.kin.look.viewFill` (0.4) tones it down.
- One run per seed and condition; the wild founders' first version died on seed 3 (an unlucky draw: 19 later wild runs all lived).
- The ledger grew (LEDGER_WORDS 31488 -> 32256), EatP by t1[2] (1888 bytes), Fields by t1 (448), Draw by kin (1232), Bio by 8 words (84),
  the flux buffer by 24 words a cell; the Cell and the stock did not grow.

## Step T1b: gene network

BUILD QUEUE item 4 (2026-11-17): "SAME DNA, DIFFERENT JOBS, BY A GENE NETWORK" from "T1. Tissues that pay" (CLAUDE.md). The user: "our
genetics must be stronger, tissue differentiation by contact is too rigid. We need to approximate that with phenotype and genes." Every
cell now runs a small GENE REGULATORY NETWORK. Its regulators' EXPRESSION levels are the cell's state (inherited by its daughters: cell
memory); they rise and fall with what the cell senses and with each other, and they turn its existing genes up or down. PHENOTYPE = genes
x state x surroundings. Cell types are then the network's stable states (attractors, a Waddington landscape), not rules. Code: `src/grn.js`
(switches, knobs, the census, the GENES panel line, the reporter's words), `src/shaders/cell_grn.wgsl` (the network's own pass), the
outputs where each gene is read (`cell_eat.wgsl` "step T1b": `gof`, `bio_memb`, `bio_pump`, `bio_mark`, `bio_kin_open`, `bio_chan`;
`cell_step.wgsl`: `gofP`), the senses the eat pass hands over (`Cell.sns0`, `sns1`), the reporter view (`cell_draw.wgsl`), the layout and
founders (`src/genome.js`: `grnDefaults`, `wildGrn`). Every piece its own switch (rules panel group "Gene network (step T1b)", URL below).

### The network

Eight regulators per cell, expression x_0 .. x_7 in 0..1. Each reads up to three SOURCES (another regulator, or a sense) through genome
weights, and relaxes slowly toward a sigmoid of its input:

    x_i  <-  x_i + dt / tau ( sigmoid( b_i + w_i1 src(c_i1) + w_i2 src(c_i2) + w_i3 src(c_i3) ) - x_i )        tau = 5 s (?grntau=)

The regulators read each other as they were at the tick's start. The pass runs every tick for every live cell, after the cells' step and
before they eat (so the step's newborns are still marked for the mutation below); a newborn starts with her mother's expression.

### Senses (each 0..1; the fields and the swelling -1..1)

| source | sense | from |
|---|---|---|
| 9 | contact: the share of the six sides pressed against a neighbour (0 alone, 1 enclosed) | the step's neighbour per side (`Cell.nbr`), closer than press x the two radii (T1a's) |
| 10 | field A felt, the six sides' mean | the C13 guides' s per side (`Cell.felt`) |
| 11 | field A's spread across the cell, (max - min) / 2 (a gradient) | the same |
| 12 | field B at the cell: tanh(sensing gene x B x bRef) | the step's field-B loop (new: `Cell.felt[1]` byte 2) |
| 13 | light: 1 - e^-(light x caustic x the day's level) | the eat pass (`Cell.sns0` x) |
| 14, 15, 16 | free t (oxygen-like) inside, the battery, the swelling | `sns0` y; `Cell.bat`; `Cell.osm` |
| 17, 18 | fuel (gt gT Gt GT), free linkers (l L) inside | `sns0` z, w |
| 19 | trace: the cofactor it gives (0..1) | `sns1` x |
| 20 | the membrane's integrity (the sides' mean) | `Cell.integ` |
| 21 | the CONTACT SIGNAL: the mean over touching neighbours of the regulator each BROADCASTS | gene `gm.x`; last tick's genome copy (race-free) |
| 22 | heat: the temperature over twice the cell's tolerance | `sns1` y |

An amount inside is 1 - e^-(amount / (capacity x ref)), refs free t 0.001, fuel 0.005, linkers 0.001 of the capacity (chosen so the
default scene's means are neither 0 nor 1). The contact signal is weighted per neighbour by mix(1, kin accepted, the gene `gm.y`): a cell
may listen to kin only (T1a's marker). Source 0 is "none"; 1..8 are the regulators.

### Outputs (16, each multiplies an existing gene's base level)

    gene as expressed = gene x min( exp( u_o x_j(o) ), 4 )          u_o in -8..8; one regulator j(o) per output; u = 0: no effect

| output | gene it scales | read in |
|---|---|---|
| pigment | the harvest slots' rate (their pigment, what they want, the light they catch) | eat |
| engine 1, 2, 3 | each engine slot's rate | eat |
| wall, thickness, stiffness | the crust wall wanted, the membrane's thickness, the stiffness gene | eat (plan and eat) |
| glue | a0, the overall stickiness | eat (walls), step (the old adhesion) |
| pumps | both pump slots' rates (the cap pmax still holds) | eat (plan and eat) |
| channels | the ion channels' level (a log factor: + ln f) | eat |
| kin channels, display | how far the kin channels open (at most 1), the marker's display (kinship as the channels see it) | eat |
| division | division readiness: the chance per s to divide once able | step |
| motility, emit A, emit B | motility, field A's and B's emission (the emissions only while the field genes are on) | step |

ENGINE UPKEEP FOLLOWS THE EXPRESSED RATE (it was always upEng x the rate; now the rate as expressed), and so does the pigment a harvest
slot builds and wants: a cell that expresses an engine near 0 pays nothing for it. This is the fix M1 asked for the dark vents' economy.
The network moves no matter and no energy: the books are untouched.

### Mutation (at every birth, with key M; hard light adds, as for every gene)

- every weight and bias in use nudged by 0.1 x a Gaussian, every output gain in use by 0.08 (x the birth's mutation size);
- chance 0.05: one input REWIRED to another source (any regulator or sense), or cut one time in seven; a new link starts at -3..3;
- chance 0.03: one output pointed at another regulator (switched on at -3..3 if it was off), or switched off one time in five;
- chance 0.005: one regulator DUPLICATED into the least used slot (bias, inputs and expression copied; each output it drives goes to the
  copy half the time): gene families;
- chance 0.02: the broadcast regulator changes; the kinship weighting drifts by 0.04.

### Founders and controls

- std and blank founders: NO network (every weight, gain and code 0, x = 0.5): every output is exp(0) = 1, exactly the gene as before. A
  network grows only by mutation (rewiring, outputs switched on).
- wild founders (`?founders=wild`, gene group `grn`; `?wild=grn` for the network alone): a random sparse network: biases -2..2, each input a
  random source at -4..4 six times in ten, each output a random regulator at -3..3 four times in ten, a random broadcast regulator and kin
  weighting. Wild founders' markers are now turned a golden angle apart (no random number drawn), so a few surviving lineages show clearly
  different hues in the lineage view.
- `?grn=0`: the network frozen, no effect, no mutation (as before T1b). `?grnnull=1` the NEUTRAL CONTROL: it runs and mutates, its outputs
  have no effect. `?grnsignal=0` no contact signal; `?grnkin=0` the signal not weighted by kinship; `?grnmut=0` copied exactly at births;
  `?grntau=`, `?grnrewire=`, `?grndup=`, `?grncensus=` (s between censuses, 0 never). `?habit=both|burn|pigments|other`: every founder's
  engines of one habit (the Colonies preset's 'both').

### Genome layout and memory

Bio words 84..155 (struct Bio in `cell_common.wgsl`): `gx[2]` (84..91) the expression (state, not mutated), `gb[2]` (92..99) the biases,
`gw[6]` (100..123) the weights (regulator i's input k at 3 i + k), `gi[2]` (124..131) the input codes (a + 32 b + 1024 c), `gu[4]` (132..147)
the output gains, `go` (148..151) each output's regulator (four to a word, 3 bits each), `gm` (152..155) broadcast regulator, kin weighting,
2 spare. Bio grew from 84 to 156 words (336 -> 624 bytes; double-buffered: 672 -> 1248 bytes a cell). The Cell record is unchanged (352
bytes: its two spare words became `sns0`, `sns1`). All per-slot buffers together: about 1900 -> 2476 bytes a slot (+30 %): 11.4 -> 14.9 MB
at the default capacity (6000 slots), 57 -> 74 MB at 30 000 slots (10 000 cells); the largest single buffer (one Bio copy) is 18.7 MB at
30 000 slots, well inside the 128 MB binding limit. Draw uniform 1232 -> 1280 bytes. Old snapshots (genomes of 84 words) load with the
network's words 0 and the network off.

### The reporter view and the census

- REPORTER view (key V cycles to it; `?view=reporter`, `?reporter=i`, the rules panel's "reporter"): like a GFP reporter line, every cell
  glows by one regulator's expression: neon, off cells grey and dark, on cells a green tube, a green fill and a soft nucleus-like glow; in
  the harmonic look (where green is the membranes' channel) the reporter is an extra red channel (mCherry-like): a soft red nucleus-like
  spot and faint cytoplasm, as bright as the expression.
- CENSUS (every 15 s of simulated time a read-back of the genomes and cells; `moire.grn.census`, `await moire.grn.typesNow()`; the same code
  runs offline on saved snapshots: `experiments/conditions/t1b/analyse.mjs`): the CELL TYPES of each lineage (founder id, 20 cells and more)
  are k-means clusters of its cells' expression over the regulators that drive an output (|u| >= 0.5) in at least half of them: the largest
  k (1..6) whose clusters each hold at least 3 % of the lineage (and 5 cells) and whose centres differ by at least 0.25 in some regulator.
  (A first version binned every output-driving regulator low / mid / high; once a lineage drives 6 or 7 regulators that split it into
  hundreds of tiny patterns and counted 0 types.) Per type: its share, where it sits (sides pressed, light, fuel, battery, distance to the
  nearest spring, share at a border with another lineage); per lineage which outputs differ between its types (mean factor ratio 1.5 and
  up), its SPREAD (the mean sd of its output-driving regulators) and whether a type's cells sit together (same-type neighbours against
  chance, the sum of the shares squared); dish-wide the wiring (inputs per regulator, outputs per cell), the BORDER (the share of touching
  pairs between two lineages) and the regulator that differs most between cells (`reporter.best`: the reporter worth looking at). The GENES
  panel line shows it.

### The Colonies preset (`?preset=colonies`)

T1a found random colonies crash and one lineage fills each dish. Five colonies of wild founders (all with the 'both' habit, light + burn,
so each can eat under the light; everything else, the network too, wild), each round its own never-drying mineral spring (rate 8) with a
slow vent beside it (rate 2), the whole dish lit at 0.6 of the usual power, 1000 cells, trace from every spring (no oases). Pilots (8 min,
seeds 3, 7): at springs 4 / 1 the founders' crash (60 .. 120 s) left one or two lineages; at 8 / 2, two or three persist and meet.

### What it looks like

- The REPORTER view of a 40-minute colony dish is a MOSAIC: patches of green-lit cells among dark ones, the patches a few to a few dozen
  cells across. Zoomed in, the "on" cells are bigger and rounder, filled green with a bright nucleus-like glow; the "off" cells are smaller,
  dark inside, their engine parts showing (`experiments/keep/t1b/reporter-close-neon-s7-40min.jpg`, `reporter-mosaic-neon-s7-40min.jpg`).
- In the harmonic look the same dish reads like a multiphoton image of a reporter line: a green membrane honeycomb, red nucleus-like spots
  in the expressing cells, dark empty insides in the rest, orange fibrous streaks in stretched cells and yellow crust rings round the five
  springs (`reporter-close-harmonic-s7-40min.jpg`, `harmonic-reporter-dish-s11-40min.jpg`). In one 6-minute pilot the reporter was OFF in
  the cells on the springs' crust rings and ON further out (`harmonic-reporter-colonies-6min.jpg`); the 40-minute runs show no such
  geography (below).
- The lineage view of the Colonies preset at 10 minutes (seed 3): a pink lineage and a yellow one sharing the dish along a ragged,
  interdigitated border (`lineage-border-s3-10min.jpg`).

### Experiments (EXPERIMENTS.md "Tissues 2: gene network")

The Colonies preset, 40 min, seeds 3, 7 and 11, the network on against its neutral control (`?grnnull=1`); the Deep vents preset with
random networks (and its control), seeds 3 and 7; a hand-wired "dark switch" in the vents; the default scene once. Plainly:

- **Colonies meet, briefly.** Every dish starts with five lineages; the founders' crash (1 to 2 min) leaves two to four. In seed 3 two
  lineages share the dish for the whole 40 minutes (the loser shrinking from 1028 cells at 10 min to 85 at 40, all of them at the border);
  in seeds 7 and 11 one lineage fills the dish by 10 minutes. The neutral control gives the SAME outcome seed by seed (the same winner,
  nearly the same sizes): who wins is decided by the founders' other genes, not by what their networks do.
- **Cell types: five or six per lineage, on and off alike.** Every lineage splits into 5 or 6 expression clusters (k-means) that differ
  in what they express: at 40 min e.g. engine 1 x3.7, pigment x3.2, division x2.9 between the types of seed 7's lineage; display x5.7,
  division x3.5 in seed 11's; display and motility in seed 3's. The types sit in PATCHES (same-type neighbours 0.34 to 0.63 against chance
  0.18 to 0.31: about twice chance), not in places: their mean sides pressed (0.71 .. 0.89), light (0.22 .. 0.30) and distance to the
  nearest spring (16 .. 28 R) barely differ, and no type keeps to the rim, the springs, the light or the border. The neutral control has as
  many types (6), as patchy (0.26 .. 0.39 against 0.17 .. 0.19), with outputs differing as much (wall x2.4, engine 1 x2.2): the patches are
  CLONES (a daughter inherits her mother's state), not induced positions. An honest NULL for "types in positions".
- **The networks grew a little more where they act**: inputs per regulator 1.99 -> 2.30 (seed 7) and 1.81 -> 2.26 (seed 11) with the
  network on, against 2.00 -> 2.02 and 1.82 -> 2.06 in the control; seed 3 the other way (1.64 -> 1.69 against 1.64 -> 1.74). A hint at
  most.
- **Dark vents: no.** With random networks (on or the control) life dies by 4 to 8 minutes, as in M1. The expression-scaled upkeep works
  (a hand-wired dark switch, every cell's pigment output read from a regulator that is high in the dark, put the pigment factor at 0.000),
  but it saved nothing: the culture's upkeep only fell from 3.62 to 3.46 per s against an income from the gradient of 1.6 to 2.0 per s.
  The dark vents' problem is the GRADIENT ENGINES' own upkeep against what they earn, not idle pigments.
- **Default scene** (seed 3, 20 min, std founders: no network at the start): runs as before (a crash to 607 cells at 5 min, regrowth to
  1632 at 20 min, membranes whole, integrity 0.76, books exact). Mutation alone grows a network there: 0.25 inputs per regulator and 2.0
  outputs per cell by 15 minutes, 3 types in the surviving lineage. So the default culture's genes now drift a little more in phenotype
  than before T1b (outputs switched on by mutation are random gene multipliers).

### Checked

- **A blank network is the old cell**: with std founders and mutation off every output factor in the census is exactly 1 (the network's
  words are 0 and exp(0) = 1, so every gene is multiplied by exactly 1.0). The dish itself is not bit-repeatable run to run (two runs of the
  same seed with the network off differ: 1590 and 1585 cells at 60 s); with the network on it ended at 1585 cells, heat out 990 k against
  988 .. 990 k (`same.json`).
- **Books** (`check.json`, seed 5, the whole dish lit, 420 s at MAX): springs, N, 40 cells placed with the add-cell tool, a wash, two
  resizes, G with WILD founders (random networks, 140 s), the network's null, contact signal, kin weighting, mutation and the whole network
  switched at runtime, a fast tau (0.5 s) with heavy rewiring (0.5) and duplication (0.2), the reporter view in both looks, G and N with
  wild founders again, a snapshot saved and loaded at once (exact): atoms and charge rounding exactly 0 in every sample but the two paused
  resize instants (as before). Every experiment run: atoms and charge 0 in every sample, energy within -0.11 and +0.34.
- A first version of the check put G (new genomes) at the very instant of a resize and the atoms rounding jumped by 665 and stayed: the same
  happens on the code before T1b (651 atoms, T1a's check with G moved onto the resize): an old edge case, not the network (known issues).
- **Old snapshots**: T1a's six-wild-colonies snapshot at 10 min loads (exact) with the network's words 0 and the network off, and runs 60 s
  with atoms and charge 0 (`reload.json`).
- **Consoles**: headless Chrome (every run), headed Firefox (the Colonies preset in the reporter view with the overlay: the GENES line, no
  console messages), phone size (`tools/shot.py --mobile`, the Colonies preset, reporter view, a finger tap on the dish: the short GENES
  line fits, no console messages but the usual powerPreference note).
- **Speed** (GPU free, as "Step T1a": headless Chrome, 1280 x 800, the default scene, seed 3, MAX; 2000 cells 150 s, 10 000 60 s; three
  runs each; `experiments/conditions/t1b/speed.json`):

  | cells | neon look | harmonic look | before (Step T1a) |
  |---|---|---|---|
  | 2000 | x6.94, x7.01, x7.02 (mean x6.99) | x7.45, x7.45, x7.35 (mean x7.42) | x7.69 / x7.94 |
  | 10 000 | x1.53, x1.54, x1.59 (mean x1.55) | x1.79, x1.78, x1.78 (mean x1.78) | x1.85 / x2.03 |

  About 9 % slower at 2000 cells and 16 % at 10 000 (neon). Where it goes, at 10 000 cells (one run each, `speed-parts.json`,
  `speed-null.json`): the network off (`?grn=0`: no pass, outputs not read) x1.82, so the bigger genome itself costs about 2 %; the pass
  running with its outputs not read (`?grnnull=1`) x1.68, so the pass costs about 8 %; reading the outputs where the genes are read (about
  20 look-ups a cell a tick in the eat pass and the step) another 8 %; the census's read-back nothing measurable (`?grncensus=0` x1.57).
  Updating only half the cells each tick did not help (x1.54): the pass's cost is its dispatch, not its arithmetic.

### Known issues

- The founders' crash still decides most dishes: in 2 of 3 seeds one lineage fills the Colonies dish by 10 minutes, and the neutral
  control gives the same winner, so the network has not yet been shown to matter for who wins.
- Cell types are clonal patches, not positions: nothing in the dish yet rewards a cell for expressing differently from its neighbour
  (no division of labour pays). P1's predators or T1c's designed tissues may give it a reason.
- In a std or blank culture mutation switches outputs on at random (0.03 a birth), so the default culture's phenotypes drift a little more
  than before T1b (each switched-on output multiplies a gene by up to 4 or down to 0). `?grnmut=0` (or `?grn=0`) keeps the old behaviour.
- The emission outputs act only while the field genes are on (`?fgenes=0` leaves them at today's values); the kin weighting of the contact
  signal uses the marker's display GENE, not the display as expressed; a newborn's senses are zero for its first tick.
- The census reads the whole genome and cell buffers back every 15 s of simulated time (about 29 MB at 30 000 slots); `?grncensus=0`
  turns it off.
- Speed: 9 .. 16 % slower (above). A cheaper path would compute the 16 factors once per tick in the network's pass (it needs 16 more words a
  cell, or packing).
- G (new genomes) at the same instant as a resize leaks atoms (about 650): older than T1b (found by this check).

## Step P1: predators

BUILD QUEUE item 5 (2026-11-17): ENGULF and KIN SPARING as genes, and a hand-placed predator. The user: "I think it's fair to add those
genes, right? It is a gigantic level of abstraction anyways." and "Cannibalism should select itself off. But then they need to be able to
tell its genetic proximity to each other." Predation is meant as the missing PRESSURE TO LINK (algae evolve clumps under a predator that eats
single cells): a cell glued into a tissue holds on, so a clump acts as one big cell. No rule names a predator: any cell whose engulf gene is
above 0 may wrap a smaller neighbour it out-pulls. Code: `src/predators.js` (switches, knobs, counters, clusters, panel line, the hand-made
predator), "step P1" in `cell_step.wgsl` (the hold, the search, the wrap, the catch, the census), `cell_eat.wgsl` (the cost, the digestion,
the phagosome's membrane, orphans), `cell_grid.wgsl` (the ghosts' bucket), `cell_grn.wgsl` (the network's ENGULF output, two senses),
`cell_draw.wgsl` (the look), `src/genome.js` (the genes, the hand-made predator). Every piece its own switch (rules panel group "Predators
(step P1)", URL options below).

### The genes

- ENGULF (`Bio.kin.z`, 0..1): the cell's drive to wrap a smaller touching cell. Std and blank founders 0; it drifts at every birth (Gaussian
  steps of 0.03, kept in 0..1, as the display gene), so predation must arise and pay to spread.
- KIN SPARING (`Bio.kin.w`, 0..1): the drive x (1 - spare x kinship), kinship the T1a marker's moire match (`kin_match_m`: the two markers'
  beat over the shared wall x their phases' register x what both DISPLAY, as expressed). Founders 0: early predators are cannibals. Hiding
  the marker (the display gene, or the network's display output) lowers kinship both ways: a hidden cell is eaten as a stranger and eats
  its kin as strangers.
- The gene network gets a 17th output, ENGULF (gain `Bio.gm.z`, regulator `gm.w`: the two spare words), so engulfing can be expressed by
  some cell types only, and two senses: MEAL (digesting: the share of the meal still to digest; 23) and PREY (a cell it could engulf touches
  it, or it is wrapping one; 24). Mutation rewires to them and moves the 17th output like the others.
- WILD founders (`?founders=wild`, gene group `engulf`) draw both genes anywhere in 0..1 and the ENGULF output four times in ten (gain
  -3..3, a random regulator), from their own random stream (`erng`), so a seed's other wild genes are as in step T1b.

### Engulfing (`cell_step.wgsl`, each tick, only with the changing count: division mode, C9)

A cell i can START wrapping a touching cell j (within reach x the two radii) when

    (a) it is bigger:        r_i^2 >= sizeRatio x r_j^2                                  (sizeRatio 1.4: about 18 % wider)
    (b) it out-pulls it:     drive x e_i x (1 - s_i x kin_ij)  >  hold_j - glue_ij + holdBase
                             e_i the engulf gene as expressed (x the network's ENGULF output), s_i the kin sparing gene, drive 3
                             hold_j = sum over j's touching neighbours of their glue (the C10/C11 contact adhesion: the smaller of the two
                                      sides' effective adhesion x the keys' likeness + same-fate glue, or the plain adhesion with the walls
                                      off) + j's ARMOUR: wallArm x its crust wall's cover (C12b, mean of the sides) + stiffArm x (its
                                      membrane's stiffness - 1) / (kmax - 1) (the lipid membrane's per side; else the C6c material's)
                                      (wallArm 2, stiffArm 1, holdBase 0.25); glue_ij this pair's own glue (it does not hold j against i)
    (c) it can pay:          battery >= batStart (0.25 of its capacity), membrane integrity >= integMin (0.3, the sides' mean)

at a chance startRate (1) per s, against the best such neighbour (the largest margin). Starting costs startCost (0.05 of a full battery),
wrapping wrapCost (0.03 of a full battery) per s, from the battery as heat (`Cell.engPay`, paid by the eat pass).

The WRAP takes wrapTime (3 s). Meanwhile the prey is pulled toward the predator (pull x progress, 1 R/s at a full wrap), the pair's
contact push softens (x (1 - 0.85 x progress)) and their honeycomb walls give way (past 0.3 of the wrap), so the prey sinks into the
predator's side. Each tick the predator checks again; the prey ESCAPES when it slips out of reach ("lost"), when its hold rises above the
drive or it grows too big ("held": e.g. it made new contacts, its junctions matured, it grew), or when the predator runs out (battery below
batKeep 0.05, membrane below integMin / 2: "poor").

At full progress the PREY is caught: in its own step it sees a neighbour's closed wrap and dies (a death by being EATEN, C9's alive flag,
Stats div[6]); if two predators close at the same tick, the lowest index gets it and the other finds no meal. Its slot does not go back to
the dish: it becomes a GHOST (`Cell.engBy` = BY_GHOST | host), kept in a grid bucket of its own after the free slots (so no newborn claims
it), and its stock, membrane and battery are the predator's MEAL, a phagosome.

### Digestion (`cell_eat.wgsl`)

Over digestTime (8 s) the meal moves into the host, each tick a share of what is left (so it is gone at the end):

- atoms and fuels into the host's stock, as far as the host has room (its capacity less what it holds);
- the meal's C6c membrane weave and its pigment as their atoms (free linkers; trace + 2 l);
- its lipids (soap, oil, crust) into the host's own membrane, side by side (the phagosome's membrane recycled; a side that holds more than
  it wants sheds the extra into the dish as usual);
- its battery: batShare (0.5) into the host's battery (as far as there is room), the rest heat at the host;
- at the CATCH a share wrapShare x (prey radius / host radius) (0.4) of the host's own bilayer (soap and oil; with the lipid membranes off
  its C6c weave) goes round the meal: wrapping costs membrane, which the host must repair from its stock, and which comes back as the
  phagosome is digested;
- at the END whatever found no room spills into the dish under the host (the battery's rest and the membrane voltage's energy as heat),
  and the slot is free.

A host that dies, bursts or is itself eaten while digesting leaves an ORPHAN ghost: the next tick it spills its whole content where the
host was, as any death does (`dump`). Every count leaves one word and arrives in another (atomics), so atoms, charge and energy stay exact.
The network's MEAL sense is the share still to digest; a digesting cell starts no new wrap (handling time).

### The switches (rules panel "Predators (step P1)"; URL)

| switch | URL | what |
|---|---|---|
| engulfing | `?engulf=0` | off: nobody eats (old snapshots load with it off) |
| neutral control | `?engulfnull=1` | the genes drift as usual, nothing is ever engulfed |
| kin sparing's control | `?kinsparenull=1` | kinship ignored (the sparing gene drifts without effect) |
| mark engulfers | `?predmark=1` | a diagnostic: a small dark-red mouth in cells with the engulf gene >= 0.25 |
| knobs | `?sizeratio= ?drive= ?holdbase= ?wallarm= ?stiffarm= ?wraptime= ?digesttime= ?startrate= ?batstart= ?wrapcost= ?startcost= ?wrapshare= ?batshare= ?predcensus=` | as above (`moire.predators.params`) |

### The hand-made predator

The cells zoo's last founder button "predator", and `moire.predators.place(points | n, { engulf, spare, size })` (`moire.predators.genome()`):
a founder genome with the engulf gene 1, kin sparing 0 (a cannibal too; `spare` sets it), the size gene at its top (1.25), little glue (0.15),
crawling 1.6 x, and engines that live on what cells hold: bonding free atoms (g + t -> gt), breathing (t + gT -> gt + T) and a fermenter
(G + gT -> GT + g). Placed as any added cell: an empty stock and the starter charge (booked as energy in).

### Layout and memory

- Cell 352 -> 368 bytes: `eng` (88: mode, prey-near and fresh bits, 12-bit progress, the partner), `engBy` (89: wrapped by / ghost of, the
  wrap's progress for the drawing), `hold` (90), `engPay` (91). The grid's lean copy (CellCore, 120 bytes) carries `eng` and `hold` in place
  of `dead` (which only the cell's own slot needs). Bio unchanged (156 words: the genes in kin.z, kin.w, the output in gm.z, gm.w).
- Fields + p1..p1d (448 -> 512 bytes), EatP + p1[2] (1888 -> 1920), Stats + p1 (64 words, 9024 -> 9280 bytes), Draw + p1, p1Ink (1280 ->
  1312). The eat pass's counters use the T1a counter block's spare counters 4..13 (no new ledger words). The grid has one more bucket.
- Snapshots save the ghosts with the live cells (their stocks are in the books) and renumber partners when slots are packed; snapshots from
  before P1 (cells of 88 words) load with the new words 0 and engulfing OFF.

### The look

- NEON: a neighbour wrapping a cell draws its membrane as a TUBE round it (in the wrapper's colour, white-hot along its middle), at a
  little more than the prey's radius, from the wrapper's side as far round as the wrap has gone; at a full wrap the prey sits in a closed
  ring. Inside a digesting host the meal is a GHOST: a dim disc in the prey's own colour, its faint outline, shrinking (0.8 -> 0.35 of the
  prey's radius) and fading as it is digested, inside a bright ring (the phagosome's membrane, the host's colour), off-centre.
- HARMONIC: the wrap is a green rim round the prey (an interface: third harmonic); the phagosome a DARK ring (a vacuole gives no signal)
  with a violet glow inside it (the meal's metabolism, autofluorescence) fading as it is digested, and a faint green membrane round it. Like
  live imaging of a macrophage eating.
- The machinery's mark (`?predmark=1`, off by default): a small dark-red mouth near the top of every cell with the engulf gene >= 0.25.

### The census and the panel line

PREDATION: the engulf gene (mean ± sd, carriers: >= 0.25), kin sparing (and the carriers' own), wraps, escapes and meals per s, how many
cells are wrapping and digesting now, of the meals in the last 10 s the KIN share (marker match > 0.5: cannibalism of relatives) and the
SINGLE-cell share (prey with no glue to others), the prey's hold; the cells' mean hold, armour and glue gene; the CLUSTERS (a read-back every
15 s: cells joined by mutual contact, the share in clusters of 8 and more, singles, the largest, contacts per cell). `moire.predators.census`,
`moire.sample()`'s `pred.*`, `moire.predators.clustersNow()`.

### What it looks like

- NEON, zoomed in (x6): a predator's membrane reaches round a neighbour as a white-hot arc, a little outside the prey's outline, from the
  predator's side; over three seconds the arc closes into a ring and the prey slides into the predator. Then the prey is gone and the
  predator carries a glowing GHOST off-centre inside it: a bright disc in the prey's colour inside a thin ring, dimming and shrinking over
  eight seconds until only the predator's own core and parts are left (`experiments/keep/p1/wrap-close-neon-s7.jpg`,
  `phagosome-close-neon-s7.jpg`). At the whole-dish scale predation shows mostly as small dark HOLES in a tissue, where cells were eaten
  and not yet replaced (`lineage-colonies-s11-10min-holes.jpg`).
- HARMONIC: the wrap is a thin green arc round the prey, like a membrane surface reaching round it; the phagosome a round violet glow in a
  dark ring with a faint green rim, inside a cell of the green honeycomb, like live imaging of a macrophage with a labelled vacuole
  (`wrap-close-harmonic-s7.jpg`, `phagosome-close-harmonic-s7.jpg`).
- A clip of one engulfment (12 s at 1x, zoom x5): `experiments/keep/p1/engulfment-clip-s7.webm` (kept locally: `*.webm` is ignored by git).
- The lineage view shows no predator waves or spirals: lineages mix and one takes the dish, as before (`lineage-drop-default-s3-15min.jpg`).

### Experiments (EXPERIMENTS.md "Predators")

The Colonies preset with wild founders (now drawing the engulf and kin sparing genes too: most start as predators), 40 min, seeds 3, 7, 11,
against the neutral control (`?engulfnull=1`) and, seeds 3 and 7, kin sparing's control (`?kinsparenull=1`); 20 hand-made predators
dropped at 5 min into the default scene and the Sunlit shallows, 30 min, seeds 3 and 7, each with its neutral control. Plainly:

- **Predation is everywhere and steady, not boom-bust.** Colonies: 4 to 20 meals per s for the whole 40 minutes (7 000 to 34 000 meals per
  run), about one wrap in five ending in a meal (the rest escape: mostly "held", the prey's hold rose, or "lost", it slipped away). The
  dish still fills to its capacity (2 900 cells against 3 000 in the null); no waves, spirals or crashes. Dropped predators: the default
  scene keeps 15 % fewer cells than its control (1 280 .. 1 400 against 1 560 .. 1 620 at 30 min); the shallows stay full.
- **Clumps protect, but nothing new links.** Single cells (no glue to others) are 15 to 40 % of the prey but 0 to 4 % of the cells: the
  hold works, a loner is about ten times likelier to be eaten. Yet the glue gene and the clusters do not move against the controls (glue
  a0 0.46 .. 0.52 against 0.35 .. 0.63; 91 .. 100 % of cells in clusters of 8 and more either way): the dishes are already one big clump,
  so there is little left to select.
- **ARMOUR rises, in every pair**: the membrane genes' stiffness (thickness, mix and the stiffness gene together) ends higher with
  predation than in its control in 9 of 9 seed pairs (colonies 3.66 / 3.34 / 2.67 against 2.44 / 1.47 / 2.05; kin control 3.36 / 3.34;
  dropped predators 3.81 / 1.69 and 2.94 / 3.43 against 2.08 / 1.57 and 1.57 / 2.62), the THICKNESS gene in 8 of 9 (e.g. 0.08 against
  0.04), and with it the cells' hold in 8 of 9 (colonies 2.04 / 1.48 / 1.71 against 1.40 / 0.61 / 1.72). Predation selects thicker, stiffer membranes, a prey's armour.
  The crust wall gene does not follow (higher in 3 of 9).
- **"Cannibalism selects itself off" by losing the ENGULF gene, not by sparing kin.** In the colonies the engulf gene falls further with
  predation on than in the neutral control in all three seeds (40 min: 0.53 / 0.41 / 0.25 against 0.63 / 0.57 / 0.63; kin control 0.63 /
  0.35); the kin sparing gene ends where its controls do (0.44 / 0.60 / 0.60 against 0.38 / 0.51 / 0.58, and 0.37 / 0.53 with kinship
  ignored). The reason: KINSHIP HAS VANISHED. In one-lineage dishes the contacts' marker match is 0.03 .. 0.07 by 20 minutes (wild
  displays near 0.5, the marker clock, hard light's extra mutation under the whole-dish light), so meals are "kin" by lineage but strangers by marker: the meals'
  kinship equals the contacts' (0.03 against 0.05), and sparing has nothing to read. In the default scene (std founders, full display)
  kinship stays readable longer in seed 3 (0.25 .. 0.66: half its meals are marker kin) but falls to 0.09 in seed 7.
- **Dropped predators**: the hand-made ones (engulf 1, size 1.25) never built a lineage of 20 cells; predation spread by the residents'
  own engulf genes, which ended higher than in the control in the default scene (0.59 / 0.55 against 0.23 / 0.40 at 30 min) and alike in
  the shallows (0.42 / 0.44 against 0.35 / 0.27). The neutral controls' engulf genes rise too (0.2 .. 0.6): the gene drifts fast under hard
  light's extra mutation and from a floor at 0, so only the comparison with the control means anything.

### Checked

- **Books** (`check.json`, seed 5, the whole dish lit, 480 s at MAX): springs, N, 40 predators placed, a wash, two resizes (150 s WITH G at
  the same instant: the old leak; 220 s), G with WILD founders, 40 predators again, the neutral control, kin sparing's control, engulfing
  off and on at runtime, EASY engulfing (drive 30, area ratio 1.05, wrap 0.8 s: hundreds of meals) with the membrane chemistry off (the
  C6c-weave path), then the lipid membranes off and on, the harmonic look and the mark, G and N with wild founders and 60 predators each, a
  snapshot saved and loaded while 56 meals were being digested and 8 wraps were closing (exact): atoms and charge rounding exactly 0 in
  every sample but the paused resize instant at 220 s (as before), energy within -0.003 and +0.085; 1 474 meals, 1 107 digestions finished,
  302 ghosts orphaned (their hosts died) and spilled, 0 void. Every experiment run: atoms and charge 0 in every sample, energy -0.18 .. +0.39.
- **The old leak** (G at the instant of a resize, found in T1b): fixed. A resize leaves the old heat grid to be drained at the next frame,
  and the drain copies the old grid's ledger over the new one's; a new culture's reset (and the old cells' heat deposit) in between booked
  the stocks it handed back into the new ledger, which the copy then erased (~650 atoms for good). The old grid is now drained first
  (`heat.drainNow()`): in the check the atoms rounding stays 0 after G at the resize instant.
- **Old snapshots**: T1b's Colonies snapshot (seed 3, 20 min, cells of 88 words) loads with engulfing off and runs 60 s, atoms and charge 0.
- **Consoles**: headless Chrome (every run), headed Firefox (the default scene with 15 predators placed and the mark: the PREDATION line
  and overlay, no console messages), phone size (`tools/shot.py --mobile`, the Colonies preset, a finger tap opening the rules panel: the
  short PREDATION line fits on one line; no console messages but the usual powerPreference note).
- **Speed** (GPU free, as "Step T1b": headless Chrome, 1280 x 800, the default scene, seed 3, MAX; 2000 cells 150 s, 10 000 60 s; three
  runs each; `experiments/conditions/p1/speed.json`, `speed-parts.json`):

  | cells | neon look | harmonic look | before (Step T1b) |
  |---|---|---|---|
  | 2000 | x6.70, x6.47, x6.62 (mean x6.60) | x6.97, x7.07, x6.93 (mean x6.99) | x6.99 / x7.42 |
  | 10 000 | x1.37, x1.41, x1.40 (mean x1.39) | x1.57, x1.58, x1.60 (mean x1.58) | x1.55 / x1.78 |

  About 6 % slower at 2000 cells and 10 % at 10 000. The predation logic itself costs nothing measurable here (10 000 cells: engulfing off
  x1.40, its null x1.39, on x1.40; the default scene's founders start at engulf 0); the T1b code measured the same day gave x1.54 / x1.51, so
  the loss is in the bigger records (Cell 352 -> 368 bytes, read and written whole by the step, the drawing and the grid) and the extra
  grid bucket.

### Known issues

- Kin recognition fades within a lineage in 10 to 20 minutes under the default marker clock and wild displays (contact kinship 0.03 ..
  0.07), so kin sparing cannot act in long runs; a slower clock (`?clocksize=`) or full displays would give it something to read.
- Predation only acts with the changing count (division mode, C9): with fixed-count turnover nothing is engulfed (a meal's slot must stay
  a ghost while it is digested). A digestion already running finishes in either mode.
- The engulf gene drifts fast from its floor at 0 (and faster where hard light falls), so its rise must be read against the neutral
  control; the 'kin' meal count uses a marker match above 0.5, which the meals' mean kinship complements.
- Two predators closing on one prey at the same tick: the lower index gets it; the other finds no meal (counted "void"; none seen).
- A slot reused by a newborn while a wrap is under way can be wrapped in its place (the predator remembers the slot, not the cell).
- The ghost is drawn by its host (the dead slot itself is not drawn); the arms are drawn by the prey. The cells zoo's portraits do not show
  wraps or ghosts.
- Speed: 6 .. 10 % slower than T1b, from the record sizes (above).

## Step G1: error correction

BUILD QUEUE item 6b (2026-11-17, the user: "yes"): a FIDELITY gene, PROOFREADING. In real cells the enzyme that copies DNA checks its own
work and cuts out wrong letters; that checking costs energy, and lineages differ in how careful they are ("mutators" copy sloppily, which
can pay off when the world changes). Here: higher fidelity = smaller and rarer mutations at each birth, for every gene, paid with battery.
Code: `src/fidelity.js` (switches, knobs, counters, census, panel line), `fid_m` / `fid_birth` in `cell_common.wgsl`, `daughter_genome` in
`cell_step.wgsl`, the network's mutation in `cell_grn.wgsl`, the cost in `cell_eat.wgsl` (`split`). Every piece has its switch (rules panel
group "Error correction (step G1)", URL options below).

### The gene

- FIDELITY F lives in genome word 31 (`Bio.conv.w`), a spare word among the state words, so the record does NOT grow (no speed cost from
  a bigger genome). It is a gene: inherited, mutated, copied by the lab's `cloneAll`, settable as `setAll({ fidelity: x })`. Words 20..30
  stay state. Old genomes and snapshots hold 0 there, which is the founders' value: they load copying exactly as before.
- F is a LOG FACTOR (as the stretch and ion-channel genes): a birth's copying errors are x m = e^-F. F runs from -2 (7.4 x today's errors:
  a sloppy "mutator") to 3 (0.05 x: very careful). Founders (std, blank and wild alike) start at 0: m = 1, today's mutation exactly, so with
  the gene at the founders' value nothing changes.
- WHAT IS PROOFREAD: everything a birth copies. The small steps of every gene and the chance of every jump (the big redraws, the engine and
  pump slot jumps) in `mutate`, the gene network's nudges, rewiring, output moves and regulator duplication, and the SELF MARKER's clock
  (T1a): a careful lineage's marker drifts slower, so its cells keep recognising each other as kin for longer.
- ITS OWN DRIFT: F drifts at every birth by 0.08 x today's mutation size, NOT reduced by itself. My call: if proofreading proofread its own
  gene, a careful lineage would lock itself in; this way care can be lost again, and the neutral control drifts exactly as the real thing.

### Hard light (step C8)

Hard light's extra mutation (the parent's dose: x (1 + 0.05 x dose), at most x 10) is DAMAGE TO THE TEMPLATE, not only a copying error.
Proofreading checks the new copy against the template, so it can catch errors made while copying past a lesion but not a letter the light
has already changed. Derived as a split: a share `beyond` (0.5, knob) of the extra lies beyond proofreading and acts as it is; the rest is
caught like any copying error:

    mutation scale at a birth = (key M on) x m  +  hard light's extra x (beyond + (1 - beyond) x m)

So a careful lineage in the spotlight still mutates more than in the shade, but less than a sloppy one there: repair can evolve against hard
light without ever cancelling it. With `beyond` 1 proofreading ignores the light; with 0 it catches it all.

### The cost

Proofreading costs the PARENT battery at every birth (turnover or division alike), as heat where she is (the eat pass's `split`, next to
the division's own cost; counted in the step C9 ledger block):

    cost per birth = cost x (e^F - 1)  for F > 0;  nothing for F <= 0          (cost 0.1 energy units)

F = 0.5 costs 0.065 a birth, 1 costs 0.17, 2 costs 0.64, 3 costs 1.9 (a division itself costs 0.4; the battery holds 4). Today's copying is
the cheapest there is: a sloppy lineage saves nothing, it only mutates more (my call: the founders' cost must be 0 so that nothing changes at
the founders' value, and an energy refund for sloppiness would have to come from nowhere). A parent with too little pays what she has and
the copy is proofread anyway (counted as "short"; rare: dividing cells need 0.6 of a battery).

### The switches (rules panel "Error correction (step G1)"; URL)

- `?fidelity=0`: off. The gene is frozen and has no effect and no cost: today's mutation.
- `?fidelitynull=1`: the NEUTRAL CONTROL. The gene drifts at births exactly as when on, but has no effect and costs nothing: the yardstick
  for "did selection move it?".
- Knobs: `?fidcost=` (0.1), `?fidbeyond=` (0.5), `?fidcensus=` (s between the census's read-backs, 15).

### The census and the panel line

FIDELITY: the gene's mean ± spread (and what it means for the errors, e^-mean), the share of cells above and below the founders (|F| >
0.1), the mutation scale per birth over the last 10 s (1 = today's copying with no hard light; the spotlight scene sits near 4 because of
hard light) and what it would have been at the founders' care, proofreading's cost per s and per birth; the gene in the LIGHT and the
SHADE (the cell's light sense, Cell.sns0.x, at least 0.25) and in cells with a hard light dose of 1 and more; in tissue INTERIORS (4 or
more mutual contacts), EDGES (1..3) and LONERS (none); the self marker's MATCH at contacts within a lineage (the moire beat over the shared
wall x the phases' register, without the displays, as the warfare census), and that match for CAREFUL pairs (both above the founders) and
SLOPPY ones (both below). The overlay adds counts, births per s, the share that paid, the top five lineages (cells, F, match) and a series.
`moire.fidelity.census`, `moire.fidelity.now()` (a fresh read-back), `moire.sample()`'s `fid.*`. The cells zoo says it in words when a
lineage is off the founders' care ("copies carefully (proofreading: 0.4x the usual errors)", "copies sloppily").

### What it looks like

Nothing new is drawn: fidelity is a number in the genome, like a polymerase's error rate, invisible under the microscope. What shows is its
consequence in the lineage view (key V, "marker": the Brainbow-like colours of the self marker): a careful lineage keeps one even colour
for longer; a sloppy one breaks into speckles of near hues sooner. In the quick runs the spotlight colony ends as two lineages, lime and
magenta, interleaved in patches (`experiments/runs/g1-spot-on_s3/shots/marker_end.png`, kept locally).

### Quick checks (EXPERIMENTS.md "Error correction")

QUICK CHECKS only (the user: experiments are not valid until more changes land). 20 minutes, the Colonies preset (five colonies of wild
founders, the whole dish moderately lit) and the default scene (the spotlight: hard light), fidelity on against the neutral control, seeds
3 and 7; the GPU was shared with other workers' batches (x0.1 to x0.45 at MAX), so the colonies' "on" runs were stopped at 20 minutes and
every pair is compared at 1200 s (`experiments/summaries/g1-fidelity/summary.md`). In plain words:

- **The gene moves, upward, in every pair, but no more than the controls wander.** At 20 min the mean F with fidelity on is above its
  neutral control in 4 of 4 pairs: colonies +0.69 against +0.21 (seed 3) and +0.40 against -0.85 (seed 7); spotlight +1.36 against +0.96
  and +1.09 against +0.86. Carriers above the founders: 62 .. 90 % on, 19 .. 75 % in the controls. But the controls themselves end
  anywhere from -0.85 to +0.96 (each dish ends as one or two lineages, so the winners' F is a coin toss), and the spread inside a dish is
  about ±1. With two seeds this is a HINT that copying carefully pays, not a result.
- **It costs.** At F about 1 to 1.4 proofreading takes 0.3 .. 0.45 energy units a birth and 4 .. 9 energy units per s from the dish's
  batteries (as heat); no parent was ever short. The populations are not visibly smaller for it (spotlight 1 169 and 823 cells on, 907 and
  1 272 in the controls).
- **Hard light limits what care can do.** In both scenes almost every cell carries a hard light dose, and the mutation per birth at the
  founders' care is about x4 (hard light's extra x2 to x5 on top of the copying). Half of that lies beyond proofreading (`beyond` 0.5), so
  even at F 1.4 a birth still mutates at about x2.5: the per-birth mutation on and in the controls stays within the same band (2 .. 4).
- **Where: no clear place.** Light against shade, tissue interior against the few loners, all within 0.1 of each other in the on runs
  (spotlight: light 1.45 / shade 1.30 and 1.14 / 1.06, a little higher in the light both times, but the controls show such gaps too).
  Nearly every cell is inside a tissue (2 700 of 2 900 in the colonies, loners 0 .. 30), so tissue against loner cannot be read here.
- **Kinship: the mechanism shows, the dish-wide effect not yet.** Within a dish, touching relatives that both copy carefully match their
  self markers better than sloppy pairs in all four "on" runs at 20 min (0.66 / 0.59, 0.53 / 0.41, 0.89 / 0.75, 0.70 / 0.61), while in the
  controls careful pairs are no better (0.59 / 0.64, 0.57 / 0.51, 0.63 / 0.82, 0.67 / 0.82): the slower clock works. The dish-wide marker
  match within lineages and the TISSUES line's contact kinship do not differ consistently in 20 minutes (match 0.58 / 0.55, 0.44 / 0.45,
  0.87 / 0.62, 0.56 / 0.65; kinship 0.05 / 0.03, 0.16 / 0.11, 0.25 / 0.35, 0.16 / 0.14).

### Checked

- **Books** (`experiments/conditions/g1/check.json`, seed 5, the whole dish lit, 420 s at MAX): springs; the gene set to 1.5 for all (the
  costs paid), N, F 2.5 for all, a wash; the neutral control, off, on, the cost x5 (0.5), `beyond` 0 and 1, all at runtime; a resize at
  150 s with G (wild founders), F -2 for all, key M off and on, F 3 for all, turnover mode (births by turnover pay too) and back, the
  defaults, a snapshot saved and loaded at 300 s (exact: energy, atoms, charge), the null and on again: atoms and charge rounding exactly 0
  in every sample but the paused resize instant (230 s, as before every step), energy within -0.011 and +0.057. (F 3 at cost 0.5, 9.5
  energy units a birth, starved the dish: 495 cells to 14 when the starving cells' timers ran out together after the switch back to
  division mode; it regrew to 85 by the end. A harsh setting, not a leak: the books stayed exact.)
- **Old snapshots**: P1's Colonies snapshot (seed 3, 20 min) loads with every cell at F 0 (the founders' value) and runs 60 s, atoms and
  charge 0; with whole-dish hard light F spreads to ±0.36 within those 60 s.
- **Consoles**: headless Chrome (every run), headed Firefox (the default scene, F 1.5 for all: the FIDELITY line and overlay, no console
  messages), phone size (`tools/shot.py --mobile`, a finger tap opening the rules panel; the short FIDELITY line fits). Founders at 0
  reproduce today exactly (the gene's factor is exactly 1 at F 0, and every scale reduces to the old `(key M) + hard light's extra`).
- **Speed**: not measured on a free GPU (other workers' batches ran the whole time). The step adds no words to any record (the gene uses a
  spare genome word) and a few operations at births only (an exp, a nudge, three counter adds) and one read of the parent's genome word
  in the split pass; I expect no measurable change from P1's x6.60 (2000 cells, neon) and x1.39 (10 000).

### Known issues

- A parent with too little battery still gets her copy proofread (paying what she has; "short" in the overlay). Never seen in the runs.
- The gene's own drift is fast where hard light falls (0.08 x the birth's mutation size, about 0.3 a birth under the spotlight), so short
  runs are dominated by drift and founder effects; the neutral control is essential, and two seeds are not enough.
- Sloppiness saves nothing (F below 0 costs as F = 0); a mutator lineage gains only by its variety.
- `beyond` is a knob, not derived from anything deeper; the census's "light" is the current light sense, while the hard light dose fades
  over 20 s (nearly every cell under the spotlight counts as hard-lit).

## App: zoom, zoos, tools, new culture, presets

The user, 2026-11-16: "on the app side of things, if we could zoom, and have panels with zoos of cells and molecules and tools to
add cells. And to create new cultures with more spread and some preset interesting dish environments". Nothing here changes a rule
of the simulation; it is the page around it. Code: `src/camera.js`, `src/app.js`, `src/zoo.js`, `src/culture.js`.

### Zoom and pan

- **Mouse:** the wheel zooms toward the pointer, always (user 2026-11-16: "the zoom should be by mouse wheel targeted on the
  mouse location"; Ctrl+wheel and a trackpad's pinch too). With the spotlight on, Alt+wheel tilts the light and Shift+wheel
  turns it. Pan: drag with the middle button, or hold Space and drag with the left. Space pressed and let go without a drag still
  pauses (it now acts on the key's release). Left-drag still stirs, right-drag still moves the light.
- **Touch:** two fingers pinch-zoom and pan the view (the page itself no longer pinch-zooms on the dish). The second finger
  cancels whatever the first one was doing; the remaining finger does nothing until both are lifted, so a pinch never drops a
  spring or a cell by accident. One finger is the active tool, as before.
- **Buttons** at the right edge: + and − (by 1.5), and "the whole dish"; the zoom shows under them (×2.4). From the whole dish
  (×1) to ×8. The view never leaves the dish.
- **Scale bar** (bottom right): a round length in micrometres at the toy's scale (a cell is 12 µm across, R = 6 µm, the CPU
  version's scale; 10 µm until the merge with step H1), its length following the zoom. One bar for every look: under the
  harmonic look it sits on the black without the panel behind it. The View panel's "scale bar" (`?scalebar=0`) hides it.
- Every tool, the stir, the spotlight, the springs and the pipette work in dish coordinates, so they land under the pointer at
  any zoom. Zooming magnifies everything (the tubes too, as a lens would), and details that are too small to draw at ×1 (wall
  bricks, notches, dipole marks) appear when zoomed. The neon trails start afresh when the view moves (a pan would smear them).
- How: the drawing maps each screen pixel to the dish through the camera (`cam` in every draw shader's uniform: the pan, and the
  zoom folded into its device-pixels-per-dish-pixel); the simulation never sees it. `moire.camera.set(zoom, x, y)`, `.fit()`.

### The zoos (two new toolbar panels)

- **Molecules** (three linked circles): the periodic table, six atoms by row and group plus trace, each with its ladder of levels
  (the electrons' table: shells as lines, the bonding valence level bright, the empty shell light can lift an electron into
  dashed, and its grip: "holds 1.25", "pulls 5.5"). Then every substance by kind (free atoms, minerals, fuels, crust, oil and soap,
  trace), each a small picture of its atoms in chain order in its dish colour (+ and − on givers and takers), what it is in plain
  words, its energy (counted from all atoms free = 0: lower is more settled) and spark, its charge, the light it absorbs and the
  colour it glows ("absorbs hard → glows sky blue"), and how much is in the dish and inside cells now (updated each second). A tap
  on an atom or a "pipette" button picks the pipette with it. With `?electrons=0` the panel shows that table (no ladders; which
  light makes each fuel; the excited atoms of step C12c).
- **Cells** (a hexagon): every live cell grouped by what its genes make it do: the engines it runs (only slots with a rate above
  0.1; uphill ones with their pigment band) and its skin (crust wall, oily bilayer). The ten largest groups, each with a
  PORTRAIT (the group's middle cell by battery, read back from the GPU and drawn on a small canvas in the dish's style: its real
  honeycomb outline, the neon tube in its fate's colour, the battery's green core, its engines as parts, a crust wall as bricks),
  a count and share, and its genes in two plain lines ("visible 2 pigment drives gt + T → gT + t · breathes g + t → gt" /
  "oily bilayer (stiff) · minus heads · pumps T out · tolerates heat 13 · loose"). The group's name is its habit as the census
  counts it (eaters, light + burn, light harvesters, others). "add" picks the add-cell tool with that cell's genome. Below:
  four founder habits (eater, light + burn, photosynthesiser, chain maker / breather), fresh genomes as a new culture's founders
  get them. Refreshed every 3 s while the panel is open, from two staging buffers in turn (mapAsync: the frame never waits; a
  read is skipped while both are in flight).

### Add tools (two new tools in the toolbar)

- **Add cells** (a hexagon with +): a tap places one cell, a drag places a line of them (about one cell apart), each a copy of
  the genome picked in the cells zoo (with nothing picked: the largest group living, else a founder eater). **Books:** a placed cell
  starts as a new culture's founder does: an EMPTY stock (no atoms, so the atoms ledger is untouched) and the starter charge in
  its battery, booked as "starter charges in" (energy in), as at a new culture. It goes into a free slot (dead, its stock already
  handed back; the tool checks the stock is empty); with every slot taken (the capacity, `?cap=`) the tool says so and places
  nothing. Placing pauses for a moment (the same settle as the genome edits of `src/lab.js`), so no division can claim the slot
  meanwhile. From the console: `await moire.app.place([[x, y], ...], genome)` (dish coordinates; a genome is 76 floats, e.g.
  `moire.genome.founders[0]`).
- **Pipette** (a dropper): a tap drops the substance picked in the molecules zoo (default gT), as a short spring: 1.5 s at 40
  atoms per s (60 atoms: 30 units of a two-atom molecule), booked as added like every spring (`drop:<name>` spring kinds, one per
  substance). A drag drops more. A drop never pushes a real spring out (only an older drop, and none at all when 16 springs
  drip). Springs have their own rate now (`addSpring(x, y, kind, life, { rate })`), which the presets use for a slow vent.

### New culture and presets

The dish panel's first row, **new culture…**, opens a dialog: the DISH (this dish as it is, or a preset), the number of founder
CELLS, the SPREAD (one clump, scattered over the dish, colonies, a ring; and how many colonies), the DIVERSITY (one clone, a few
types: one founder of each habit, mixed founders: the usual 12, all random: every cell its own genome) and a new random seed
or this page's. It shows the link it will open; "open" goes there, "copy link" copies it (the presets are meant to be shared).
With "this dish as it is" and the same number of cells it starts the culture in place instead ("start here": no reload; the
springs, the light and the atoms stay). N and G work as before (the same layout as the page's).

With any spread but the clump, the pull to the dish centre is nearly off (squeeze 0.02 instead of 0.25), or the culture would
gather into the middle again within a few minutes; colonies spread by division instead. With colonies, colony k is founder k's
(so "a few types" + colonies gives one habit per colony). The clump draws its random numbers in the same order as before, so
`?seed=N` starts as it did.

URL options: `?preset=name`, `?spread=clump|scatter|colonies|ring`, `?colonies=N` (2..12, default 5),
`?diversity=clone|few|mixed|random`, and `?zoom=z` or `?zoom=z,x,y` (the view zoomed, centred at shares x, y of the dish;
the tissue lab preset zooms ×3). A preset's options fill in only what the URL does not say, so `?preset=vent&cells=3000`
works. `?springs=0` leaves a preset's springs out. Every other URL option still applies.

| preset | `?preset=` | what it is (the dialog's line) | options it sets | springs and light |
|---|---|---|---|---|
| Deep vents | `vent` | (Since step C12f.) Deep water in total darkness. Three hot vents pour out free givers (metal-like G, hydrogen-like g) and heat; the sea brings a faint, steady supply of the free taker T everywhere; a mineral seep beside each vent brings linkers for membranes. Three colonies of random genomes start on the vents. (With &light=full: a faint glow from above.) | `light=off`, no days, no clouds, 600 cells, 3 colonies on the vents, `hotvent=1`, `sea=1`, `diversity=random`, `starter=0.55`; `&light=full` gives the old dim variant (0.3 of the power) | 3 never-drying HOT vents at 40 atoms per s, each with a mineral seep (12 atoms per s) |
| Sunlit shallows | `shallows` | The whole dish lit, with days and nights. Mineral springs scattered over it, cells scattered too: light-catchers have it easy. | light full, scattered | 5 never-drying mineral springs |
| Oxygen world | `oxygen` | The oxygen story: a spotlight, a never-drying mineral spring and a slow vent beside the culture, and light cannot free atoms in the open (photolysis off), so any free oxygen (t) is made by life. | spotlight, `photolysis=0` | the default scene's places: a never-drying mineral spring, a vent at a tenth of the rate (as the C12d oxygen runs' 2 s of every 20 s) |
| Oil slick | `slick` | Oil and soap springs make droplets with iridescent rims and soapy films; a vent and a mineral spring feed the cells, which can take oil and soap into their skins. Lit from the side. | spotlight tilted 35°, wide (0.42), 1000 cells, 4 colonies | 2 oil + soap, 1 soap, 1 oil, a vent, a mineral spring |
| Crust desert | `desert` | Springs of single linkers (light l and heavy L) chain into fields of crust that grow on themselves; a vent at the edge and three mineral springs feed a ring of cells, which graze the crust to build their skins and walls. | light full, 1200 cells in a ring | 8 linker springs (`drop:l`, `drop:L` at 14 atoms per s), a vent, 3 mineral springs |
| Oases | `oases` | (Step N1.) Shallow water in a soft half light, with a moving net of brighter light on the floor. Light is not free: pigments are built from trace, which comes only from four oases that wander, pulse, dry up and rise elsewhere; slow eddies carry it downstream in silver plumes. Mineral springs and a vent feed the cells, scattered over the dish. | light full at half power, scattered, `oases=4 roam=1 scarce=1` | 3 never-drying mineral springs at a third of the rate, a vent at half rate, 4 roaming oases (the first two placed) |
| Plumes | `plumes` | (Step N1.) A strong slow current turns the whole dish like a lake: two fixed oases and a vent upstream pour trace and fuel into plumes that sweep round the basin. Five colonies; a soft dappled light. | light full, 5 colonies, `roam=0 oases=2 curspeed=0.5 gyre=0.9 focus=0.9` | a vent, 2 mineral springs, 2 fixed oases |
| Tissue lab | `lab` | Sixty cells of one cloned genome, no evolution (no mutation, no births or deaths) and no springs: watch how they link into tissue, as the tissue experiments did. | 60 cells, `mut=0 life=0 clone=1 springs=0`, zoomed to x3 | none (the default spotlight) |

Pictures at 3 min of simulation (seed 3, 1280 x 800, headless Chrome; `experiments/keep/app/preset-<name>-3min.jpg`; the runs'
numbers in `experiments/runs/app-preset-*`, condition `experiments/conditions/app/presets.json`):
- **Deep vents**: three glowing clouds of fluorescence (gold and sky-blue specks) round the vents and their seeps; the colonies
  crashed (596 cells to about 30 by 80 s) and the survivors drift between the clouds. In the TRULY dark dish (`light=off`, the
  first version of this preset) everything died by 100 s: no engine earns anything from the vent's fuel and metal alone
  (fermenting G + gT → GT + g ran at about 0.001 energy per s for the whole culture). That is a finding about the chemistry, not
  about the app.
- **Sunlit shallows**: the scattered cells gathered round the five mineral springs into five loose colonies (1972 cells, then
  about 1040 from 2 min on), each spring a brown crust halo.
- **Oxygen world**: the crash of step C12d (1979 to 44 cells by 3 min); a few dozen survivors at the spot's rim, the spot full
  of the minerals' blue lights and the gold of the slow vent. (The C12d runs recovered over 20 min.)
- **Oil slick**: four oil droplets with iridescent rims and a soap ring, the cells (992 to about 190) crowded on the mineral spring
  and in loose strings, the side-lit spot as a long ellipse.
- **Crust desert**: eight crust discs (light amber and heavy brown) growing round their linker springs; the ring of cells (1150)
  fell to about 760 and grew back to 1210 by 3 min, piling onto the mineral springs and the crust.
- **Tissue lab**: sixty cloned cells packed into one honeycomb disc of neon tubes (zoomed ×3).

### Checked

- **The books** (`experiments/conditions/app/check.json`, seed 5, the whole dish lit, 240 s, headless Chrome; numbers in
  `experiments/runs/app-check/`): 50 cells placed at 10 s, a pipette drop of every substance at 20 s, zoom and pan at 40 s, the new
  culture dialog started in place (colonies, a few types) at 60 s, N at 90 s, 200 cells placed at 120 s, G at 150 s, a snapshot
  saved and loaded at 200 s (exact). Atoms and charge rounding 0 in all 49 samples; energy rounding between −0.034 and +0.050
  while 10.0 M came in. The starter charges in rose by exactly 1.6 per placed cell (`tools-quick`: 4 cells 3200 → 3206.4, 30 cells
  → 3254.4). Every preset run (3 min each): atoms and charge 0 in every sample.
- **Tools by hand** (headless Chrome, `tools/shot.py`): taps with the add-cell tool place cells exactly under the taps; the zoom
  (wheel without a spotlight, ×3.8; `moire.camera.set(8, ...)`), the machinery and the charge contours drawn zoomed, the molecules
  and cells panels, the dialog.
- **Phone** (`tools/shot.py --mobile`, 390 x 844, touch): the cells panel, the dialog (full width, scrolls), the lab preset zoomed
  with the zoom row above the toolbar; consoles clean. Pinch itself could not be tested: the tools send one finger at a time,
  and headed Firefox has no touch screen here. The two-finger code path is untested on a device.
- **Headed Firefox** (the user's browser, GTX 1650 shared with other workers): the oil slick preset with the molecules panel open,
  the shallows zoomed ×3.8 by the wheel, the add-cell tool; console clean.
- **Speed** at MAX, default view (2000 cells, seed 3, 90 s, headless Chrome), the commit before the app step (2c937b9) against the
  app branch, alternating: base ×1.27, ×1.02, ×1.07; app ×0.98, ×0.97, ×1.6. The GPU was shared with two other workers' runs
  the whole time, so these numbers are noise (the same run varied ×0.9 to ×3 during the day); no slowdown can be seen. The app adds
  per frame only one small uniform write per draw layer; the cells zoo reads the cells back every 3 s only while its panel is open.

### Known issues

- Zoom magnifies everything, as a lens would: the neon tubes get thicker, the background ripples (the one soft layer, a 5 CSS px
  grid) get blurrier, and the dust specks bigger. The spot's outline and marker keep their size on screen.
- Space now pauses on its release (so Space + a drag can pan); a held Space does nothing until let go.
- The page no longer pinch-zooms on the dish (the canvas takes two fingers); the panels still scroll normally.
- Placing cells pauses the dish for a moment and reads back the whole cell and stock buffers (about 4 MB at 6000 slots); a long
  drag places up to 400 cells in one go.
- The cells zoo groups by engine set and skin: mutation makes many small groups, only the ten largest are shown; a group's name is
  the census's habit, so "light + burn" covers both the gt-splitters and the photosynthesisers (their genes line tells them apart).
  Portraits are coloured by fate, as the dish's default view (by job since step F0, with the middle cell's job named in the row).
- The presets' springs never dry up (C clears them). Oxygen world and Deep vents crash hard in their first minutes (see the
  pictures); the other presets keep hundreds to thousands of cells at 3 min.
- New culture with another number of cells or a preset reloads the page (a few seconds of shader compiling); only "this dish as it
  is" with the same number starts in place.
- In one headed Firefox screenshot a thin horizontal seam crossed the zoomed picture; not seen in Chrome or in other Firefox shots
  (possibly a frame caught mid-update by the screenshot).
- The scale bar's micrometres are a toy scale (a cell 12 µm across).

### Files

- `src/camera.js`: the view camera (zoom, pan, limits, `toDish` / `toScreen`, `moved` for the trails; `fit`: canvas px per dish px)
- `src/dish.js`: the dish's own size, R and medium, chosen at a new culture; the per-area amounts (README "Dish size and densities");
  `src/squeeze.js`: squeeze / stretch the sample (`moire.dish.scale(f)`); `src/perfusion.js`: the chip's inlet, through-flow and outlet
- `src/app.js`: the zoom buttons, the scale bar, the add-cell tool and its placing (the books), the pipette, the dish panel's
  new culture row; `createApp` hands the toolbar its extra panels and tool icons (`src/ui.js` takes `extraPanels`, `toolIcons`,
  `dishExtra`)
- `src/zoo.js`: the molecules and cells panels, the substance pictures and level ladders, the genes in words (`summary`), the
  portraits (`drawPortrait`), the cells' read-back ring
- `src/culture.js`: the presets (`PRESETS`), `?preset= ?spread= ?colonies= ?diversity=`, the layouts (`cultureLayout`, used by
  `cells.seed`), the diversity (`applyDiversity`), the new culture dialog
- changed: every draw shader and its writer (the `cam` uniform: `background_draw`, `cell_draw`, `charge_draw`, `landscape_draw`,
  `light_common` / `light_draw`, `matter_draw`), `src/main.js` (pointer through the camera, pinch, pan, wheel, Space, presets),
  `src/neon.js` (trails restart on a camera move), `src/matter.js` (`drop:` spring kinds, a spring's own rate, drops never evict
  springs), `src/genome.js` (`founderGenome`, `HABITS`, `fill` with a founder per cell), `src/actions.js` (the two tools),
  `index.html` (the styles; the canvas's `touch-action: none`)
- `experiments/conditions/app/`: the books checks; `experiments/keep/app/`: the presets at 3 min

## Step H1: harmonic view

The user, 2026-11-16: "one of my original inspirations are these higher harmonic microscopy images" (a multiphoton image of
tissue: thin green rims round dark insides, packed like a honeycomb, orange-yellow fibrous swirls between them, blue-violet wisps
on surfaces, black ground), and then "they don't need to be strictly like that, just the general look". An ALTERNATIVE way to draw
the dish, beside the neon look, which stays the default. Drawing only: the simulation and the books are untouched.

**What it looks like.** Black ground, no ripples. Every cell is a thin bright green rim round a dark inside, so a packed
colony reads as a green honeycomb of dark cells, much like the reference's cross-sectioned muscle fibres; a neuron has a second,
fainter rim just inside the first. Inside the dark cells: a small soft violet glow where the battery is, faint violet granules where
the engines sit, and in stretched cells fine orange streaks along the stretch (muscle cells show orange striations across their long
axis instead). Where crust lies, between and under the cells, it is a dim orange-brown fibrous mat that turns yellow where dense
and red where its chains are heavy; the green rims of the cells sitting on it go yellow where they cross it, as overlapping
detector channels do. Oil droplets are hollow green rings, soap films thin concentric green lines (the reference's loose rings),
fuel near a light spring a soft violet haze, minerals near a heavy spring sparse orange dust, the fluorescence glow tiny gold and
blue lights. The picture is very slightly soft and carries a fine live grain; a scale bar ("50 µm" on the whole dish) sits in
the corner. It follows the zoom and pan (App, above) in every layer: zoomed in, the crust's fibres, the haze and the cells grow
as through a lens, while the green rim widens only with the square root of the zoom (x 2 at x 4), so it stays a thin line. Pictures:
`experiments/keep/h1/` (lit colony, whole and close up; crust under the colony, whole and close up, in the step C4 chemistry,
`?electrons=0`, which makes crust fields; the oil and soap springs; the tissue lab; after the merge with the App, `zoom-*.jpg`: the crust desert preset
(`?look=harmonic&preset=desert`, 60 s) whole and at x 4 on its middle spring, cells sitting on their crust, and the default
colony at x 7.4 in headed Firefox, reached with the backquote key and Ctrl+wheel).

What shows depends on the scene, because colour keeps its meaning: in today's default chemistry (C12d) the dish holds little
crust or fuel (a few hundredths of an atom per R² at 20 minutes), so the default scene is mostly the green honeycomb with orange
streaked and striated cells, a violet haze at the light spring and orange mineral dust at the heavy one. The reference's big orange
masses appear where crust piles up (`?electrons=0`, or a crust-rich scene).

**The channels and what they mean** (a guide, not a contract; colour still means something):
- **Green, like third-harmonic signal** (it lights up where the material changes: INTERFACES): every cell's membrane as a thin
  rim (0.9 CSS px), brighter the more lipid each side holds (its integrity; a side with no membrane at all still shows at 0.6 of a
  whole one, as the cell's edge is still an interface), up to a third brighter with oil in the bilayer; a neuron's rim doubled
  (myelin). Neighbours' rims touch (no gap as the neon tubes have), so packed tissue reads as one green honeycomb wall. Oil
  droplets' rims (one thin line, a faint inside) and soap films in the dish.
- **Orange, like second-harmonic signal** (it lights up in ORDERED fibres, collagen and myosin): the crust (sediment chains) as a
  dense fibrous texture, a dim orange fill as thick as the crust with brighter strands over it, yellow where it is dense, deeper
  red where its chains are heavy; the strands follow the crust's own outlines and, where it is even, the iso-lines of the moire
  beat of the medium's lattice against a copy turned by 2.2 degrees (the hidden machinery, shown as slow collagen-like swirls).
  Crust WALLS round cells (step C12b) as a fibrous orange band outside the rim. Inside cells: streaks along a strongly
  stretched cell's long axis, muscle's striations across it (myosin), cartilage's fibrous matrix (collagen). The minerals (step
  C12d, crystals) as faint orange to red dust.
- **Violet, like autofluorescence** (NADH, FAD: METABOLISM): fuel in the dish as a soft wispy haze (bluer for the light fuels),
  a cell's battery as a soft glow at its centre, its engines as faint granules, and the whole inside a little brighter the busier
  the cell (its battery changing fast either way, the same measure as the neon hum).
- The channels ADD (every light is drawn with no cover), so green rims over orange crust go yellow and three channels white,
  as overlapping detector channels do; a cell's inside is dark and nearly opaque, so what lies under a cell is hidden.
- Not drawn: free atoms, trace, the excited haze (no channel for them), the ripple background, the light's flat tint, neon
  halos, trails, hum and flicker, the flashes. The fluorescence glow (C12d) keeps its band colours (it is fluorescence). Springs
  and the spot's outline are quiet grey lines. The colour-by views (V) and the machinery's marks do not apply in this look.
- **A scanned image:** a slight softness at the pixel scale (the picture mixed with a 3 x 3 tent), photon grain per channel (it
  grows with the square root of the signal, plus a faint dark noise on the black; a new pattern 24 times a second, so it reads
  as a live scan), and a soft shoulder so bright overlaps roll off toward white. The grain and the blur are per screen pixel
  (the detector's), at any zoom. The **scale bar** is the app's (App, above: bottom right, following the zoom, at the CPU
  version's scale, a cell 12 µm across), drawn on the black without its panel while this look is on.

**Switches.** View panel, Look group: **harmonic look**, and under it **slight blur**, **photon grain**, **scale bar** (in every look). Key **`**
(backquote: the key left of 1, by its place on the keyboard, so it works on any layout; on a German keyboard that key is a dead
key, ^, and still works). E from the harmonic look goes back to neon. URL: `?look=harmonic` (also `?look=neon`, `?look=flat`),
`?blur=0`, `?grain=0`, `?scalebar=0`. Knobs live in `moire.neon.harmonic.params` (rim, rimBase, rimW, oilRim, inside, insideTint,
bat, busy, parts, stretchFib, striations, matrix (step F0: muscle and cartilage until then), wall, gap, crust, crustHalf, fibreLen, fibreW, swirl, swirlAngle, fuel, fuelHalf,
oil, oilFill, minerals, springs; blurMix, grainAmt, dark, rate, gain, shoulder).

**How it is drawn.** `src/neon.js` still runs the frame; while the harmonic look is on it skips the ripple background, the
trails, the hum and the halo, and passes `frame.look.harmonic` to the layers: the cells draw with `fs_harm` (`cell_draw.wgsl`,
its own pipeline and bind groups in `src/cells.js`; the cells' activity pass of the hum runs for the violet), the substances with
`fs_harm` (`matter_draw.wgsl`, with its own small uniform `HarmP` at binding 8), the light draws no tint. The last pass
(`src/shaders/harmonic.wgsl`) puts the light buffer onto the canvas with the blur, the grain and the shoulder. The crust's fibres
are value noise stretched along the local direction, laid in tiles about a strand and a half wide, each with its own offset and
blended bilinearly, so a curving direction does not shear the strands.

**Speed** (this machine, GTX 1650, headless Chrome, 1280 x 800; the F overlay's "drawing per frame (gpu, probe)": all of the
drawing timed on its own; the GPU was shared with two other workers' runs throughout, so every number is noisy):
- 2000 cells: neon 2.8 ms, harmonic 2.0 ms per frame.
- 10 000 cells: neon 5.6 ms, harmonic 4.0 ms.
- Phone size (Chrome, 390 x 844 at 3 device px per CSS px, 800 cells): harmonic 1.35 ms.
- Firefox (headed, 1600 x 1000, default scene): harmonic 2.45 ms; no console messages at all.
The harmonic look is cheaper than neon (no halo passes, no trail fade; one full-screen last pass with five reads per pixel). MAX
reached could not be compared: with the GPU shared it swung between x0.6 and x7 from run to run for the same look.

**Known issues.**
- The scale bar is a page element: it is not in recordings (Shift+V records the canvas only).
- The cells zoo's portraits (App) stay in the neon style under the harmonic look.
- In the default scene there is little orange (see above); the orange texture is only as strong as the crust it shows.
- The fuel haze can show the grid's coarse shape (soft blocks a few grid pixels wide) where fuel is drifting.
- Under a dense colony the crust is mostly hidden by the cells' dark insides (as in a real section, a cell hides what lies in
  it); `moire.neon.harmonic.params.inside` (0.9) lowers that.
- The colour-by views (V), the machinery marks, the membrane damage dashes, bursts and division flashes are not drawn in this look.
- The user's reference image (`experiments/ref/harmonic-reference.webp`) is theirs and stays untracked (the repo is public).

## Speed after the C12e/H1/APP merge

Measured 2026-11-16 on main at 5ca47c0 (the merge of C12e, H1 and the App), with the GPU free for the first time that day (the
earlier steps' numbers were taken while other workers shared it, and swung from ×0.6 to ×7). GTX 1650, headless Chrome 157, 1280 x
800, the default scene, seed 3, MAX; the mean speed reached over the run (`speed_reached` in each run's meta.json). 2000 cells for
150 s, 10 000 cells for 60 s of simulated time; three runs each, alternating the looks. Conditions
`experiments/conditions/c12f/speed-base.json`, table by `experiments/conditions/c12f/speed.py`, runs `experiments/runs/c12f-speed-*`.

| cells | neon look (default) | harmonic look (`?look=harmonic`) |
|---|---|---|
| 2000 | ×7.54, ×7.30, ×7.34 (mean ×7.39) | ×7.56, ×7.87, ×7.81 (mean ×7.75) |
| 10 000 | ×1.73, ×1.77, ×1.75 (mean ×1.75) | ×1.91, ×1.94, ×1.90 (mean ×1.92) |

The three runs of each agree within 3 %, so these are the numbers to compare against from now on. The harmonic look is 5 to 10 %
faster (no halo passes, no trail fade), as its drawing times said. At 2000 cells the speed also follows how many cells are alive
(the default scene's colony crashes and recovers), not only the drawing.

## The look of the landscape

Since step C6n the landscape's dots are part of the machinery (Shift+4; off in the clean default view), and the
substances are drawn as dust by default (see "The neon look and the clean view" above).
The landscape is drawn as crisp halftone dots, like print: a dot screen lies over the dish, each dot reads what it
shows at its own centre, and its area grows with the amount (flat colour, no glow; too little draws no dot).
- The cells' fields (steps 4 to 8): field A in pale dots on a triangular screen turned 15°, field B as blue rings on
  one turned 45°, the partner A' in yellow dots at 75° (the separate colour screens of print). Knobs in
  `moire.landscape.params`: `pitch` (6 CSS px), `hex`, `angle`, `threshold` (0.12), `maxDot` (0.9), `cellGain`,
  `cellLevel`, the `b...` and `p...` knobs for B and A' (the inks: `field` in `src/palette.js`).
- The substances (step C3): on the medium's own lattice instead, see "Matter" above.
- Until step C3 the nutrient and threat sources' beat landscape was drawn here too (green and red rosettes with ring
  markers); it went with the sources.
Key L hides or shows all of it. The background ripples stay soft on purpose.

## Dish size and densities

The user, 2026-11-17: they let a dish evolve full screen, then made the window about 5x smaller, and afterwards "amazing waves of
cells are forming and going across the dish, reaching criticality and starting again"; "we need to calculate the density of energy
we want to have based on the grid size". Until now THE DISH WAS THE WINDOW: every resize quietly made a different world. Now the dish
has its own size, chosen at a new culture, and the window is only a view of it. Code: `src/dish.js`, `src/squeeze.js` (and the
resize in `src/main.js`, the camera's `fit`). What caused the waves, and how to get them on purpose: EXPERIMENTS.md "Waves after a
resize" and "The fronts preset" below.

### What a resize did before (the audit)

Every amount the dish runs on, and what it was measured against. "Per R²" means per cell area (R = the cells' radius), which is what a
cell feels; "per px" means per screen pixel, which a cell does not care about; "per dish" means one of it whatever the size. The last
column is the user's case in numbers: a 1920 x 1080 window made 5x smaller (1152 x 360, wide and short), with 2000 starting cells.

| amount | before (window = dish) | measured against | 1920x1080 -> 1152x360 |
|---|---|---|---|
| cells' radius R | min(medium R, 0.4 x shorter side x sqrt(0.82 / start)) | the window's shorter side | 8.75 -> 2.92 px |
| medium lattice R (sets every moire beat) | sqrt(window area / 4750), clamped 5..9 px | **px** | 9 -> 9 px: **1.03 -> 3.09 R** (every beat 3x longer in cell units) |
| dish area | the window | px | 27 100 -> 48 800 R² (the small window is a BIGGER dish in cells) |
| grid pixel | max(0.5 R, sqrt(area / 300 000)) | R (px only above 1.2 M R²) | 0.5 R both |
| capacity (cell slots) | 3 x the starting number | **per dish** | 6000 both: 0.22 -> 0.12 per R² |
| light | 33 per 100 px² (full field and spot) | **px** | **25 -> 2.8 per R²** (a cell catches 9x less) |
| spot radius | 0.25 x shorter side | dish | 31 R both |
| clouds | 380 px, drifting 6 px/s | px | 43 -> 130 R |
| springs | 6 atoms/s each (presets their own), placed as shares of the dish | per dish | the same drip into 1.8x the area |
| oases | 3 per dish, 1 atom/s each, wandering in R/s | per dish | the same |
| sea, warmth, heat leak and spread, sparks, reactions, trace burying | per R² or per s | R | unchanged |
| water: swell | in R | R | unchanged |
| water: eddies | from the medium's beat (16 x medium R) | px | 17 -> 50 R |
| field reaches | cut x R | R | unchanged (the lattices inside them follow the medium) |
| ripples (background), dust, line widths | px | px | drawing only (the ripples also bend the caustic light a little) |
| the resize itself | a NEW substrate grid; the old one DRAINED: every atom and all heat counted "gone" / "out" | | a famine and a cold, empty floor at once |
| cells' positions | kept in px | | most of the culture now OUTSIDE the dish; the soft walls shove it in |
| starting number | per culture (phones fewer) | | unchanged |

### What the dish is now

- `dish = { W, H, R, mR }`: its size in dish px (the simulation's CSS px, as every layer always used), the cells' radius R and the
  medium lattice's R, all fixed with the dish. Chosen at the page's start, which is every new culture with another number of cells or
  another dish: from the window as before (dish = the window, R from it and the starting number: exactly the old R), or from
  `?dish=WxH` in cell radii (`?dish=1200x360um` in micrometres; R in px is then picked so the dish fills the window), a preset's
  `dish`, the New culture dialog's size (this window, small 140 x 88 R, reference 198 x 123 R, strip 396 x 124 R, large 280 x 175 R),
  or a snapshot's own.
- A window resize changes only the drawing: the canvas is fitted inside the window with the dish's shape (dark bands at the sides when
  the shapes differ), `view.dpr` = device px per dish px, the camera's `fit` = canvas CSS px per dish px for the pointer and the scale
  bar. Zoom 1 is still the whole dish. Nothing is drained, nothing moves, R and the grid stay.
- PER AREA, in cell units (`dish.supply` = the dish's area / the reference dish's): the reference dish is what the experiments' default
  window (1280 x 800 px) gives the SAME STARTING NUMBER (2000 cells: R 6.48 px, 24 390 R²; a preset's 600 or 1200 cells: R 9 px, the
  cap, 12 640 R²), so at that window every number is EXACTLY as before, for the default scene and for every preset.

| amount | now |
|---|---|
| medium lattice R | 9 px over the reference R: 1.389 R for 2000 cells (1 R for 1150 or fewer): the moire beats keep their size in cell units on any screen (`?medium=x`) |
| light | per R²: `power` 33 still reads "per 100 px² at the reference R" = 13.9 per R² for 2000 cells (`?power=x`) |
| clouds | 380 px at the reference R: 59 R for 2000 cells |
| capacity | 3 x the starting number x A / A_ref (0.246 per R² for 2000 cells: 85 % of the dish packed with hexagons; `?cap=N` as before) |
| springs a scene places (presets, the default scene, vents) | each drips x `dish.supply` (pipette drops and tapped springs are the hand's: not scaled) |
| oases | count x `dish.supply` (each drips as before) |
| everything already per R² or per s | unchanged |
| eddies | follow the medium: 16 x 1.389 = 22 R for 2000 cells, on any screen |

- Switches for comparison: `?dishfollow=1` the window IS the dish again, exactly as before (a resize sets a new R, a new medium, a new
  grid, drains the old one; supplies per px and per dish). `?perarea=0` a fixed dish with the old amounts (light per px², capacity 3 x
  the starting number, springs and oases per dish; the medium stays 1.389 R unless `?medium=`).
- Snapshots save the dish. One saved before loads with its window as its dish, its R, its medium and the old amounts, so it runs on as
  it was saved, in any window (before, a different window only gave a best effort).
- Phones: the dish is chosen from the phone's screen at the start, as before (390 x 844 px with 800 cells: 78 x 169 R, R 4.99 px);
  turning the phone now letterboxes the same dish instead of making a new one. The capacity follows the area: 3246 slots (2400
  before), 2 oases (3 before).
- The F overlay has a `dish` line: its size in R and px, R, the medium in R, the area against the reference, fixed or following.
- Found on the way: a resize while the timing probe (overlay) was in flight destroyed the neighbour grid's buffers it was about to
  use ("GPU error: Buffer grid starts used in submit while destroyed"); replaced buffers are now destroyed a frame later.

### The press (the fronts, on purpose)

EXPERIMENTS.md "Waves after a resize" found what made the user's waves: the window's walls closing in on the culture (and, with the
old rules, the cells shrinking in place and a famine). A clean way to get the fronts without breaking anything: `dish.press`, the right
(or bottom) wall moving in and out for the CELLS only, like a coverslip's edge pushed and let go (the substrate and the water pass under
it). The wall goes in to `depth` x the dish's width over half a `period` and back over the other half (a cosine), again and again:
the cells it meets are held inside it (`Sim.W`, the cells' wall, is the dish's width minus the press: no new shader word), and its soft
wall pushes the crowd into a dense front; when it lets go, the front spreads. `?press=depth,period[,bottom]` (e.g. `?press=0.45,240`),
saved in snapshots; the F overlay's dish line shows it. The **Fronts** preset (`?preset=fronts`): a strip dish 396 x 124 R, the right
wall pressing to 0.45 and back every 240 s, cells scattered, the whole dish lit, five mineral springs and a slow vent.

### Extended sources and perfusion (the microfluidic chip)

The user, 2026-11-17: "I am not happy with point like vents. Maybe the microfluidics chip analogy is better".
- **Lines and patches.** A spring can have a SHAPE: a LINE (a fissure or crack: `matter.addLine(x, y, kind, len, angle, perR, life)`,
  length in R, angle in degrees, `perR` atoms per s for every R of its length) or a PATCH (a seep field: `matter.addPatch(x, y, kind,
  r, perR2, life)`, radius in R, `perR2` atoms per s per R²). Rates per length and per area, so a longer fissure gives more. Both drip
  over every pixel within the spring's radius of its segment (a capsule; a patch is a disc of its own radius), shared evenly and
  booked as every spring's; they age, dry up, are saved and squeezed as springs (`struct Spring` + `seg`: the line's direction and half
  length, a patch's radius). Drawn as springs: a line's marker is a stadium round the fissure with a bright core along it, a patch's a
  ring at its edge. The pipette and the tap tools still drop points.
- **The Deep vents preset** now has FISSURES: each vent a line 14 R long, across the dish's radius, dripping 40 / 14 atoms per s per R
  (the old point's 40 in total), each mineral seep a patch 3 R across (12 per s in total). `&pointvents=1` the old points.
- **Perfusion** (`src/perfusion.js`, `?perfusion=1`): one side is an INLET, a line source along the whole wall dripping a RECIPE of
  fresh medium (default: gt 0.35, l 0.2, L 0.15, gT 0.15, GT 0.1, trace 0.05 of the atoms) at `?inlet=0.6` atoms per s per R; the water
  flows through the dish to the opposite side at a mean `?flow=0.4` R per s (`?flowdir=right|left|down|up`), with a channel's profile:
  fastest down the middle, still along the side walls (a stream-function term psi = U H (3 s² - 2 s³), s across the channel, added to
  the currents in `water.wgsl`: divergence-free, carried by the same flux-form advection, exact counts; the cells drift with it as with
  the eddies); the OUTLET, the opposite side's rim, lets out `?outlet=3` of its mobile matter per s (instead of the rim's usual 1),
  booked as lost. In = out + kept, to the atom. `?recipe=gt:0.4,l:0.2,...` sets the medium.
- **The Chip preset** (`?preset=chip`): a strip dish 396 x 124 R, perfusion from the left, the whole dish lit, cells scattered, trace
  from the inlet only (no oases).
- For the later water solver (G0): the through-flow is PRESCRIBED (it does not feel cells, matter or walls); G0 should replace
  `through()` by a pressure-driven flow round obstacles, keep the inlet as a source line and the outlet as a sink line (the rim edges at
  the inlet and outlet would then carry flux instead of piling matter against the outlet wall for the sink to take).

### Squeeze and stretch the sample

The user, same day: "we can add a tool to scale the dish as if we are compressing the sample, to also play with that later". The dish
panel has **squeeze** (the dish x 0.8 across) and **stretch** (x 1.25) buttons; `moire.dish.scale(f)` does any f from 0.2 to 5.

- Kept: every cell moves toward (away from) the dish's centre in proportion; sizes do not change, so a squeeze crowds them and a
  stretch opens gaps. Every pixel's atoms and heat move with the sample into the new grid (same pixel size, fewer or more pixels),
  split by overlap in whole counts, so not one atom is made or lost: a squeeze piles them up (atoms and temperature per R² x 1/f²), a
  stretch thins them. Springs move with the sample; oases roam on from their new places. The charge field starts again from 0 (it is
  worked out from the atoms).
- Follows at once: everything per area (light per R² stays, so a squeezed dish catches less light in total; a scene's springs drip x
  the new area's share). Stays: R, the medium lattice, the capacity (the buffers) and the number of oases.
- How: a snapshot of the whole state, transformed (positions, the grid resampled, springs, the dish), loaded back; the books are
  exact across it (atoms and charge rounding 0). The energy line's rounding shows a one-sample blip at the squeeze (the read-back of
  the new grid arrives a frame after the books are set) and is back at ~0.01 at the next sample.
- Not with `?dishfollow=1`, and not across the grid's pixel cap (a dish above 1.2 M R²).

### Known issues

- The dish is chosen once, at the page's start: a window that is resized right after loading (a browser restoring its size, headed
  Firefox in the tools) keeps the first size's dish, drawn larger or smaller. A new culture with another number of cells or dish picks
  again (the New culture dialog: "this window").
- When the window's shape differs from the dish's, dark bands fill the rest of the window (the dish is never stretched).
- Phones get more slots than before (capacity per area: 3246 instead of 2400 at 390 x 844) and 2 oases instead of 3.
- `?dishfollow=1` keeps the old behaviour on purpose, with its faults: a sudden shrink shoves the culture in hard enough to overflow
  a pixel's heat count (2^31) and wrap it negative, which breaks the energy books for good (EXPERIMENTS.md "Waves after a resize").
- The press moves the cells' wall only: matter and water pass under it. The perfusion's through-flow is prescribed (see above).
- Squeeze and stretch keep the capacity and the number of oases; the energy rounding blips for one sample at each squeeze.

## Step F0: fates removed, colour by job

User, 2026-11-17: "I dont want the fates anymore". The hand-written contact fates of Part B (stem, epithelium, muscle, neuron,
cartilage) still ran by default beside the gene network (step T1b) and still coloured the cells. They are gone, with no switch.
A cell's colour now says what it DOES, read from its genes as expressed.

### What was removed

- The fate choice (`cell_step.wgsl`): the four leaky counters, the contact and relay signals, commitment and release, the
  "inherit fate" rule. `Cell.kind` stays in the record (always 0; the step writes 0, a snapshot from before has it cleared).
- The fate body effects: the fate-typical size and motility factors, muscle's built-in stretch along its heading.
- The fates in the loop: field A's per-fate sign table (EMW: like fates 0.5, stem 0.15, unlike -0.15, neurons -0.1). Every pair
  now feels with the stem cells' weight 0.15 (`EMW_ALL`); which neighbours a cell feels and with which sign is genetic already
  (receptor tuning by how alike the two lattices are, and the C13 sensing gain and sign genes). The fates' own lattice periods
  (epithelium 0.86, muscle 1.16, cartilage 0.74) are gone: every cell at the medium's period times its key.
- The per-fate charges of fields A and B (`cells.fields.chargeA`, `chargeB` are now one number each, 1; field B's sign has come
  from each cell's own genes since step C12g, so only `?qgenes=0` with the stock off used the fixed charge).
- The same-fate glue (`fateAdh` 0.5): glue is genetic since C10/C11 (a0, the wall pattern, as expressed) and stays as it was,
  times the keys' likeness. The glue torque (C11) lost the same term.
- Keys **D** (differentiation) and **I** (inherit fate) and their rules-panel switches, `genome.rules.diff` and `inherit`
  (bits 1 and 16 of `Sim.rules` unused), the knobs `tau`, `release`, `fateAdh`. The genes `threshold`, `output`, `response` and
  `relay` are no longer drawn into the genome (the random numbers are still drawn and dropped, so a seed's founders keep every
  other gene) nor mutated (a big jump that lands on them changes nothing, so the other genes jump as often as before).
- The fate census (now the job census), the `fate` view (now `job`; `?view=fate` still works), the harmonic look's neuron double
  rim, muscle striations and cartilage matrix (reassigned below).

### What replaced "same type"

- **Step 7 exclusion** (off by default, on with `?bio=0`): cells of the same TYPE in the same state keep a gap. The type is now the
  **founder line** (`Bio.rec.w`, the founder id each cell inherits: its lineage), so a lineage spreads its states as before and two
  lineages meet as different types. Its census counts same-line pairs.
- Field tuning by type and charges by fate: dropped (see above); nothing else used "same type".

### Colour by job (`src/jobs.js`)

Six JOB SCORES per cell, worked out by the step every tick from the cell's genes as expressed (each gene times its gene-network
output, step T1b; std and blank founders have factor 1):

| job | neon ink | what counts toward it |
|---|---|---|
| undecided | warm white (the old stem colour) | no job clearly ahead of the others, or little expressed |
| light eater | lime | uphill engines with a pigment band (the slot's rate x the pigment output), x 2.5 (every harvester must also burn, so its burners would otherwise outvote its pigment) |
| breather | hot pink | engines in which a free light taker (oxygen-like t) takes an electron: burning g + t, breathing t + gT, ... (C12d kind 2) |
| fermenter | violet | the other downhill engines, without oxygen (C12d kind 1: fermenting bonds, swaps, the trade), except the gradient ones |
| gradient eater | cyan | downhill engines that bond two free atoms other than oxygen (g + T, G + T: the vents' redox gradient) |
| builder | amber | chain-making engines (form) + 3 x the crust wall gene x its output |
| predator | red | 6 x the engulf gene x its output, + 4 while the cell wraps or digests a meal |

A battery-paid uphill engine without a pigment (a storer) counts for no job. The engine table is read from `src/matter.js`
(`ENGINES` kinds) and written into the shaders as constants (`JOB_ENG0..3`), so another chemistry only has to keep its kinds.

The scores are LOW-PASSED in the cell (time constant 6 s, in the state words `Bio.acc` and `Bio.resp.xy` that held the fates'
counters and response genes), and a daughter inherits her mother's, so colours change smoothly and never flicker; a new culture
starts undecided and its colours come up over about ten seconds. The JOB is the highest score; how strongly it shows (0 = the
undecided ink, 1 = the job's own) = smoothstep(0.1, 0.5, lead) x smoothstep(0.2, 0.8, size), the lead being (top - second) / top.
The tube is that mix of inks; the inside's flat fill grows with the strength (undecided cells stay dark inside, as stem cells did).
The census counts a cell for its job once the strength is at least 0.5, else as undecided (panel line `jobs:`, samples
`census.job.0..6`).

- **Legend**: bottom right above the scale bar, each job's colour named, with how many cells show it clearly; only while the cells
  are coloured by job in the neon or flat look; View panel "job legend", `?legend=0`. On a phone it is smaller, without counts,
  and hides while a panel is open; on very short screens it is hidden.
- **Zoo**: portraits in their job's colour; each row names its middle cell's job.
- **Harmonic look**: the orange striations are now a PREDATOR's (engulfing is contractile actomyosin work, as muscle's were), the
  fibrous matrix a BUILDER's (collagen-like), each as strongly as the job shows; no neuron double rim (`harmonic.params.striations`,
  `matrix`).
- **Flat look** (E): the same meanings in faded inks.

### Old snapshots and presets

A snapshot saved before F0 (no `jobs` field) loads with every cell's kind cleared and the fates' genome words zeroed (the notes say
so), so its cells start undecided and colour up within seconds. Settings with `genome.rules.diff`, `inherit`, `fateAdh` or per-fate
charges are ignored (the snapshot loader only copies keys the page has).

### What it looks like (pictures: `experiments/keep/f0/`, before = main at 58d1963, after = F0; seed 3)

Each scene at the same moment before and after, whole dish and a x4 zoom, neon and harmonic:
`default-s3-*` (300 s), `shallows-s3-*` (the Sunlit shallows, 300 s), `colonies-s3-*` (the Colonies preset, five wild founders,
480 s); `-dish-neon`, `-zoom-neon`, `-dish-harm`, `-zoom-harm`, each `-before` and `-after`.

- **Default scene**: before, an almost all warm-white (stem) colony with a few amber cartilage cells (census 507 stem, 20
  cartilage); after, the same colony (490 cells against 529) in lime and pink patches: the lineages with pigments as light eaters,
  the burners as breathers, a third still undecided (generalists with a pigment and a burner of about the same weight), a few
  amber builders and red predators.
- **Shallows**: before, warm white with cyan epithelium sheets and amber/violet patches; after, light eaters (lime), breathers (pink),
  fermenters (violet) and builders (amber) round the crust springs, each lineage's patch in one colour (2783 cells against 3648 at
  300 s, one seed; at 120 s and 180 s 660 / 738 against 788 / 972).
- **Colonies** (wild founders with gene networks): the same numbers (2819 against 2807 at 480 s, within 6 % at every minute), now
  lime, pink and many red predator patches (312 cells clearly predators) where before were cyan, violet and amber fate patches.
- **Harmonic look**: unchanged apart from the orange striations (predators) and matrix (builders); no legend there.
- Without the same-fate glue and the fate sign table the tissues hold together as before in these scenes (counts and spread alike);
  nothing visibly looser at this scale.
- **Busy**: a colony of seven inks is livelier than one of mostly warm white; undecided cells (warm white, dark insides) keep it
  from being a confetti, and patches follow lineages.

### Speed (headless Chrome, 1280 x 800, default scene, seed 3, MAX, three runs each, as P1's)

Before (main 58d1963, GPU free): 2000 cells neon x6.45, x6.50, x6.43 (mean x6.46), harmonic x6.73, x6.83, x6.93 (x6.83); 10 000
neon x1.40, x1.32, x1.38 (x1.37), harmonic x1.58, x1.68, x1.52 (x1.59). After: NOT YET MEASURED (the GPU was shared with another
worker's batches when F0 was done; `experiments/conditions/f0/speed-after.json` is ready). Expected about the same: the step loses
the fate counters and gains six multiply-adds and a few output factors per cell; the drawing reads two more vec4 of the genome.


### Checked

- Books (`experiments/conditions/f0/check.json`, 330 s at MAX, seed 5, whole dish lit, springs; resizes to 1000 x 700 at 60 s and back
  at 120 s, 20 predators at 90 s, the three designed tissues at 100 s, wild genomes at 150 s, key M off and on, turnover mode and
  back, a snapshot saved and loaded at 280 s): atoms and charge rounding 0 at every sample, the reload exact (energy rounding
  0.004); console clean.
- Old snapshots (`reload.json`): a C11 tissue-lab snapshot (fates in its genomes and rules) loads, its 40 cells start undecided and
  show as fermenters by 40 s; a P1 colonies snapshot at 20 min (2904 cells with fates) loads, all undecided at once, then 1007 light
  eaters, 454 breathers, 398 predators a minute on. The Tissue lab preset (60 cloned cells, no evolution) and the three designed
  tissues (plant, filament, biofilm, 40 cells each in the default scene) place and run (26 of 180 alive at 120 s, against 31 on main).
- Firefox (headed, `--browser firefox`): default scene 60 s, the colour view cycled through all eight views, a snapshot saved and
  loaded (atoms and charge 0), the legend shown; console clean.
- Phone size (Chrome 390 x 844, dpr 3): the legend small, without counts, above the scale bar; nothing overlaps the zoom buttons.


### Known issues

- The job is read from the genes as expressed, not from what the engines actually ran this tick (the eat pass keeps no per-cell
  count): a harvester in the dark still shows lime, a breather without oxygen still pink. Founders without a gene network (std,
  blank) keep their founder's job until mutation moves it; with a network the colour follows regulation.
- The weights (pigment x 2.5, wall x 3, engulf x 6 and + 4 while eating) and the thresholds are a judgement, not derived: they
  decide which of two jobs a generalist shows. Many founders run a pigment and a burner of about equal weight and stay undecided.
- Gradient eaters are rare outside the Deep vents preset; fermenters rare in the default scene (their engines rank below the
  founders' burners).
- `experiments/tissue/make_conditions.py` still names the old fate genes (`resp0`, `threshold`) for its historic conditions; those
  names are gone from `moire.genome` (rerunning those conditions needs editing).

## Step C15a: carbon in the open dish

The user (2026-11-17): "our chemistry should have a carbon like element"; after the design (`design/C15_carbon_proposal.md`, checked by
`design/carbon_check.py`) they chose the REBUILD in stages: carbon will in the end make the oils, soaps, walls and pigments and the linkers
l, L retire. This first stage is a SIDECAR: carbon lives and reacts in the OPEN DISH only. The cells are blind to it (C15b feeds them),
nothing of the C12d table changes or retires, and `?carbon=0` gives the chemistry exactly as before. Code: `src/carbon.js` (the table,
switches, books, panel), `src/shaders/carbon.wgsl` (appended to `matter.wgsl`: spreading, reactions, count, paint), the hooks in
`src/matter.js`, the look in `matter_draw.wgsl`.

### The atom: the builder c

Derived in the electrons' way (C12d), from row and group only, with the old table untouched (a general bond rule is checked against
every old pair when the page loads):

| | group | levels (shell 1, empty) | grip | hands |
|---|---|---|---|---|
| g | giver | -1.25, -0.625 | -1.25 | 1 |
| **c** | **builder** | **-2, -1** | **-2** | **4** |
| l | linker | -2.5, -1.25 | -2.5 | 2 |
| t | taker | -5.5, -2.75 | -5.5 | 1 |

- Core pull Zc = 2: carbon's grip sits between the giver and the light linker, close to the giver (as real carbon sits close to
  hydrogen). Row 1 only (no heavy builder). Four HANDS, always full: carbon is never free.
- BONDS: a giver or taker on a hand bonds as every bond does (the electron falls: released = the donor's level - the acceptor's, + 1/4 in
  one row); two SHARERS (linkers, builders) share: (share a + share b) / 2 x (row + row), 1/4 per row for a linker (so l-l 0.5, L-L 1,
  l-L 0.75 exactly as before) and 1/2 for a builder:

  | bond | released | gap | light it catches |
  |---|---|---|---|
  | c-g | 1 | 1.625 | visible 1 |
  | c-t | 3.75 | 4.75 | hard |
  | c-c | 1 | 1 | warm (dark: it warms) |

- SPARK: 1/8 x (row + row), doubled on a bond to a four-handed atom (crowding): every carbon spark is 0.5. A carbon reaction runs at
  exp(-0.5 / (theta x T)) = exp(-16 / T) (T in heat per R^2): frozen in the cool open dish (T about 0.1), quick where it is warm.
- CHARGE: booked by group as before (g +1, t -1), so every reaction keeps it; a ladder molecule carries 2k - 4 (methane-like +4,
  CO2-like -4). Only free atoms act as charges (the charge field is off by default anyway); the carbon molecules' booked charge is in the
  charge books, not in the field.
- POLARITY (for later stages): a bond is polar when its electron falls by 1 or more. c-g is water-shy, c-t water-loving, c-c water-shy.
  Not used yet (the ladder does not drift into oil).

### The molecules (new grid channels)

- The LADDER: five mobile one-carbon molecules, k givers and 4 - k takers on the hands. Each step down is one OXIDIZE (2.75):

  | channel | like | energy | burnt fully with oxygen releases |
  |---|---|---|---|
  | cg4 | methane | -4 | 29 |
  | cg3t | methanol | -6.75 | 21.75 |
  | cg2t2 | a sugar unit | -9.5 | 14.5 |
  | cgt3 | formic acid | -12.25 | 7.25 |
  | ct4 | CO2 | -15 | (the bottom) |

  They spread at row 1 x 0.7^4 (five atoms): 0.29 R^2 per s, and leave at the dish's rim and a chip's outlet as every mobile substance;
  the currents carry them.
- TAR: dead, amorphous carbon as three IMMOBILE hand counts per pixel: backbone bonds c-c, fuel hands c-g, burnt hands c-t. No molecule
  identity: energy -(cc + cg + 3.75 ct), carbons (2 cc + cg + ct) / 4. Mud, coal, crust.
- CHANNELS: 8 new (5 + 3; 26 in all with the 18 of the main grid). The ladder is stored in two copies (ping-pong, as every mobile
  substance), the tar in one: 13 blocks of the heat buffer, 52 bytes per pixel (the heat buffer: 52 -> 65 blocks of 4 bytes per pixel,
  208 -> 260 bytes per pixel; at the 300 000-pixel cap 74.5 MiB, under the 128 MiB binding limit). With `?carbon=0` none of it exists.

### The reactions (once per tick per pixel, after the main table's)

Every one both ways; the uphill ways are driven by light, as in the open dish since C12d:

- OXIDIZE: t + [c-g] -> [c-t] + g, by heat (spark 0.5), releases 2.75. Any carrier: the ladder steps down one rung, tar's fuel hand
  becomes a burnt hand.
- REDUCE (its reverse): g + [c-t] -> [c-g] + t, by HARD light caught by the c-t hand (photon 5 >= 2.75 + half the spark); the rest of
  the photon is heat. Needs free g there. `?photolysis=0` blocks it (it frees a t).
- CONDENSE: [c-g] + [c-t] -> [c-c] + gt, by heat, releases 0.75: two carbons join and leave a water. The two carbons go into TAR: two
  ladder molecules (a fuel hand of one with a burnt hand of the other), a molecule and tar, or tar with itself (cross-linking).
- HYDROLYZE (its reverse): gt + [c-c] -> [c-g] + [c-t], by HARD light caught by the water (the photon pays 0.75, the rest is heat).
- DISSOLVE / SETTLE (zero energy, no spark): a tar carbon with no backbone bond (c (1 - p)^4 of them, p the backbone's share of tar's
  hands) leaves as a ladder molecule (how many givers it takes: binomial in tar's fuel share); a ladder molecule sticks where tar is
  (rate x the tar's carbons per R^2).
- LIGHT: the hands catch what their gaps match (C12d) from the light the main table's absorbers LEFT (so the dish never catches more
  than arrives): c-g hands visible 1 (no reaction is open to them: they fluoresce warm light or warm the dish), c-t hands hard (REDUCE
  where g is, otherwise they fluoresce VISIBLE 2, sky blue, or warm), c-c bonds warm (heat: dark tar warms in light), the water next to
  backbones hard (HYDROLYZE). The electrons' shares apply (react 1/2, fluoresce 2/5 of the rest).
- Every event is checked when the page loads (48 kinds): carbon, g atoms, t atoms and charge conserved; light in = heat + change of
  bonds + light out; the closed cycles (oxidize then reduce, condense then hydrolyze) lose battery energy (no free energy).

Making fuel back from CO2-like carbon costs 7.25 per hand (split a water 4.5, then REDUCE 2.75): no photon holds that much, so it takes
TWO photons per hand, like the real two-photosystem "Z-scheme"; in the open dish only hard light can do the second step.

### Sources

Springs drip carbon too, as molecules per atom of the spring's rate (so per length and per area for D1's fissures and seeps, and x the
dish's supply factor for a scene's springs):

- the MINERAL spring (tap mode 2): 0.08 CO2-like molecules per atom;
- the VENT (tap mode 3, D1's fissures, the Deep vents' hot vents): a little FUEL SEEP, 0.025 methane-like and 0.025 CO2-like per atom;
- the pipette: any ladder molecule (molecules zoo). Booked as added (their chemical energy is energy in, as every spring's molecules).

### Books

- CARBON: added = in the dish + lost at the edge + gone (washed, a resize). Counted per channel, exact (64-bit counts), rounding 0.
- ATOMS: the carbon molecules' atoms (c, and the g and t on their hands) join the atoms ledger; carbon reactions move g and t atoms between
  the hands and the free atoms (and make or use water), so the atoms rounding stays 0 only with both counted together: it does.
- ENERGY: the carbon's chemical energy joins "stored", what leaves with matter "out", the light it catches "light in". Its own book
  (in + light = held + out + heat it put down + the water it made x -4.5) is exact: `moire.carbon.ledger.eRounding`, 0.
- CHARGE: the molecules' booked charge joins the charge books (rounding 0).
- Snapshots carry a `carbon` flag, the carbon's blocks (ladder and tar) and its totals; one saved without carbon (all before C15a) reloads
  the page with `?carbon=0` by itself, as `?electrons=` does.

### Switches and knobs (rules panel "Carbon (step C15a)"; URL)

- `?carbon=0`: no carbon (fixed for the page; the panel's switch reloads it). `?electrons=0` implies it.
- `?cbox=0` no oxidizing, `?cbcond=0` no condensing (no tar forms), `?cblight=0` no reducing / hydrolyzing by hard light, `?cbdis=0` no
  dissolving or settling, `?cbspring=0` springs drip no carbon, `?cblook=0` carbon not drawn.
- Knobs: `?cbkox=` (5 R^2/s), `?cbkcond=` (5 R^2/s), `?cbkdis=` (0.02 /s), `?cbkset=` (0.05 R^2/s), all before the spark's factor.
- Shift+S shows each ladder molecule and tar alone too (after the 18 substances).

### Panel and tools

CARBON line: the ladder (methane-like -> CO2-like amounts), tar's carbons and hands, per s oxidize / condense / reduce / hydrolyze /
dissolve / settle, the light given off as glow, carbon in and out per s, the carbon book (in = held + out) and its rounding. The F overlay
adds the table, the switches, the energy book and a 10-s series. `moire.carbon.census` and `moire.sample()`'s `carbon.*`;
`moire.carbon.probeLine(y, x0, x1, step)` prints the ladder, tar, temperature and free g, t, water along a row. The molecules zoo has the
builder in its own column of the periodic table (its two levels), a LADDER STRIP from methane-like to CO2-like (each a small picture of
the carbon and its four hands, + givers and - takers, its energy, what burning it fully gives, its light, a pipette) and a TAR card.

### What it looks like (EXPERIMENTS.md "Carbon in the open dish"; pictures in `experiments/keep/c15a/`)

- Neon: the ladder as dust like the fuel's, shaded by how burnt it is (fuel green, methane-like, to a dim slate, CO2-like: most free
  carbon is slate); TAR as flat hard-edged patches like the crust, amber where fresh, dull brown where burnt, with a faint waxy green sheen
  where it still holds fuel hands; where hard light falls on burnt hands they glow sky blue (the minerals' fluorescence colour).
- Harmonic: tar joins the crust's orange fibres (brighter where its backbone share is high), the ladder's fuel the violet haze; CO2-like
  carbon is clear.
- Where: a brown rim along each hot fissure in the dark, a fat amber blob there under a dim light, a tar mound 40 R across round the
  default scene's mineral spring (amber core, brown fringe, blue specks), a small amber button where a vent's methane seep was. Under a
  colony the tar is hidden by the cells (the colony's warmth makes carbon react there).

### Known issues

- Tar forms FAST wherever it is warm (hot vents, under colonies): nearly all the carbon that comes in ends as tar within minutes. The
  knobs are `?cbkcond=` and the derived spark; C15b must decide (cells grazing tar, or slower condensing).
- The ladder does not drift into oil yet (its polarity is derived but unused) and its booked charge does not act (only free atoms do).
- HYDROLYZE takes its photons as an extra absorber next to the main table's water split (the water's hard-light depth grows a little where
  tar is); the light the dish catches still never exceeds what arrives (the carbon takes what the main absorbers left).
- Showing one carbon substance alone (Shift+S) still draws the main table's fluorescence glow, as the main substances' solo views do.

## Step C15b: cells eat carbon

Stage 2 of the carbon rebuild (`design/C15_carbon_proposal.md`; option S, the "sidecar", ends here): the cells now take part in carbon.
Nothing of the C12d chemistry changes or retires yet (linkers, oil, soap and crust stay as they are; C15c will make them from carbon).
`?carbon=0` is still the chemistry before C15a exactly, and `?cbcells=0` gives C15a (carbon in the dish, the cells blind to it). Code:
`src/carboncells.js` (switches, books, panel), `src/shaders/cell_carbon.wgsl` (put in front of `cell_eat.wgsl`), the four engines in
`src/carbon.js` (`carbonEngines`).

Words: the LADDER = the five one-carbon molecules from methane-like (all four hands hold a giver g: fuel) to CO2-like (all four hold a
taker t: exhaust). TAR = dead carbon, counted as three numbers (backbone bonds c-c, fuel hands c-g, burnt hands c-t). A GRANULE is tar
inside a cell: a storage lump, like a starch or glycogen granule.

### What a cell holds and how carbon gets in and out

- A cell holds its own ladder molecules, its tar granules and its body (11 numbers, in their own buffer beside the stock, 24 words a cell
  with this tick's requests and spares for later parts; whole counts, exact).
- THROUGH THE MEMBRANE: the ladder molecules carry no free charge, so the ion block of C12g does not hold them: they cross by
  concentration at a neutral molecule's rate (the permeability gene x their spreading speed over the light atoms': 0.24, a five-atom
  molecule passes slower), faster through a damaged membrane, only through the sides not pressed against a neighbour (T1a's inside), an
  inflow only into the room left. So CO2-like carbon made inside LEAVES by itself, down its gradient, and what piles up inside first slows
  the engine that makes it (C12e's saturation). No rule says "expel CO2".
- GRAZING: a cell with an engine that can use tar (OXIDIZE or HYDROLYZE) takes in the tar lying under it, at kGraze (0.05) x those
  engines' expressed rate per s, of the tar there: mud eaters (as M1's crust grazing; no energy changes, the hands only move).
- GRANULES DISSOLVE: a granule carbon with no backbone bond (loose: the dish's DISSOLVE rule) leaves the granule as a ladder molecule in
  the stock, 0.2 per s (inside a cell, enzymes: ten times the dish's), so digested granules become fuel again and burnt granule carbon can
  leave as CO2-like carbon.
- A death, a burst, the end of a meal and a new culture put the cell's carbon back into the dish where it is; a birth splits it (half the
  ladder, the granules by the newborn's share, as the membrane); a predator digests a meal's carbon with the rest of it (P1).

### The four carbon engines

Engine slots in the genome, as every engine since C6: their index sits behind the table's 22 (so every old genome keeps its meaning),
mutation jumps a slot onto them as onto any other (4 of 26), and each NAMES A REACTION TYPE, not a molecule: it works on whatever carbon the
cell holds, the ladder molecules and the granules, picked by the hands they offer.

| engine | reaction | energy | kind | job colour |
|---|---|---|---|---|
| OXIDIZE (breathing on carbon) | t + [c-g] -> [c-t] + g | releases 2.75 into the battery | breathe | hot pink, breather |
| CONDENSE (storing) | [c-g] + [c-t] -> [c-c] + gt | releases 0.75 | form (chains) | amber, builder |
| REDUCE (fixing carbon) | g + [c-t] -> [c-g] + t | takes 2.75 | uphill | lime, light eater (with a pigment) |
| HYDROLYZE (digesting granules) | gt + [c-c] -> [c-g] + [c-t] | takes 0.75 | uphill | none of its own (a storer) |

- The downhill two work as every downhill engine: the spark (0.5) from the battery first (an empty battery starts nothing), the release
  into the battery less the ineff share (heat), nothing more into a full battery. OXIDIZE then hands its freed giver g to the cell's g + t
  bond if it has one (4.5 more): breathing a fuel hand fully gives 7.25, ten times what condensing it gives (fermenting carbon).
- The uphill two take a PIGMENT's photon per event when their slot has a light band (N1's pigment matter, saturation and bleaching apply,
  and the pigment shades the dish under the cell, as for any harvest slot), or, without one, the battery pays it all (a STORER). The
  spark always comes from the battery. HARVESTERS MUST BURN: light only pays the rise, the fixed carbon goes to the stock, never to the
  battery. A visible 2 photon (3) pays REDUCE's 2.75; the free g it needs comes from splitting water (another photon), from the dish or
  from OXIDIZE: TWO PHOTONS PER FIXED HAND, as the proposal's "Z-scheme".
- Saturation (C12e), the trace cofactor (C7b), the gene network's expression (T1b), the C13 engine gate and the upkeep of an expressed
  engine (T1b) act on them as on the others.
- JOBS (F0's colours): OXIDIZE counts as breathing (a free t takes the electron: hot pink), REDUCE with a pigment as light eating (lime),
  CONDENSE as building (it makes chains: amber; a separate "storer" colour was not clearly better: storing granules IS chain building in
  this toy, and the amber reads as the granules' colour), HYDROLYZE without a pigment is a storer with no job of its own (as every
  battery-paid uphill engine).

### Growth needs carbon: the body

The user (2026-11-17, while this step was built): "We should make carbon fundamental for all cells mechanisms", then "the organic chemistry
becomes carbon + element needed for specialized work". Carbon is the cells' BUILDING MATERIAL; the battery stays the energy currency.

- Every cell has a BODY of carbon (three more numbers in its carbon buffer: backbone bonds, fuel hands, burnt hands, as tar). It WANTS
  kBody = 0.05 carbon units per R^2 of its area. Short of it, it BUILDS (half the shortfall per s) from the carbon in its stock: ladder
  molecules that still hold a giver hand (sugar-unit-like first, then formic-, methanol-, methane-like) and its granules while at least a
  quarter of their hands are fuel hands. CO2-like carbon cannot be built with: it must be FIXED first (REDUCE). Each carbon built pays the
  carbon spark (0.5) from the battery (the assembly, as heat; the hands only move, no bond changes).
- A cell DIVIDES only with its body full for its size (division mode, the default): the two halves (0.71 of the radius each) share it,
  half each, and then have to build again as they grow. So carbon limits growth: a colony far from fuel carbon stalls, one at a seep or over
  tar can grow. (In the fixed-count turnover mode a birth is not gated; the daughter takes her share.)
- A HUNGRY cell (body short) grazes the tar under it as if it had one unit of a grazing engine: dead bodies are building material.
- Founders start with a body (1.35 x a radius-R cell's want: full for the biggest founder), cellulose-like (per carbon one backbone bond,
  one fuel hand, one burnt hand), booked as carbon and energy in. Cells placed by the tools (add cell, predators, designed tissues) start
  with none and must build it before they divide.
- A death, a burst, a meal's end, a new culture spill the body into the dish as TAR (exact); a birth splits it; a predator digests the
  meal's body into its own granules.
- The books count the body with the granules (both are tar hands); the CARBON IN CELLS line shows the bodies apart (held, wanted, the share
  of cells short).
- `?cbgrow=0` (carbon does not limit division), `?cbbody=` (0.05), `?cbbuild=` (0.5 per s), `?cbfound=` (1.35).

A PART'S COST AS A RECIPE (`cb_build` in `cell_carbon.wgsl`, `PART_RECIPES` in `src/carboncells.js`): n carbons + k atoms of an element per
carbon from the stock, the spark per carbon from the battery. Only the BODY is charged in this step (carbon alone). What the existing parts
would naturally be made of, reading the electron table (C12d) for the job (C15c will decide the recipes):

| part | today | carbon + the element its job needs (derived) |
|---|---|---|
| body, walls, crust, granules | (walls: linker crust) | carbon alone: c-c backbones are the strong, shared bonds (structure needs no special atom) |
| engines (enzymes) | free (upkeep only) | carbon + the HEAVY GIVER G: catalysis moves electrons, and G holds the loosest electron of the table (grip -0.625: metal-like, as iron in real enzymes); trace stays the scarce cofactor (C7b) |
| pigments | 2 l + 1 trace (N1) | carbon + a bond whose GAP matches a visible band: the c-g bond itself catches visible 1 (gap 1.625); visible 2 needs a heavier pair (GT's gap matches visible 2); + trace as the centre (as magnesium in chlorophyll) |
| membrane heads (soap) | glL, tlL (linkers + g or t) | carbon tails + a CHARGED atom for the head: g (+) or t (-) (the polarity rule: a charge on one end) |
| glue, junction molecules | linker per side (C10) | carbon + charged atoms in a pattern (sticky by charge, as X1's adhesives) |
| channels, pumps | free (upkeep) | carbon + polar (t) lining for ions to pass; a pump also moves electrons: + G |
| gene-network expression, proteins (X1) | free | carbon + a sequence of charged and uncharged atoms (X1 decides) |
| cilia, flagella (S2) | not built | carbon (structure) + G (the motor's catalysis), paid per beat from the battery |

### Founders, the default scene

- FOUNDERS (with carbon on; from their own random stream, so a seed's other genes stay as they were): with chance 1/3 each, an eater
  gets a weak OXIDIZE in its free third slot, a chain maker a CONDENSE (granules) in its third, and a photosynthesiser becomes a CARBON
  FIXER (REDUCE with a visible 2 pigment, OXIDIZE to burn what it fixed, and the g + t bond); a light + burn founder keeps its three. WILD
  founders draw, with chance 1/2, any one of the four into any slot (an uphill one with any light band). `?habit=carbon` (and the add-cell
  tool's "carbon eater"): OXIDIZE, g + t, a little CONDENSE.
- The default scene has a LASTING FUEL SEEP beside its vent (the vent itself dries after its day): 0.3 methane-like molecules per s over
  a patch 2.5 R across, per area as every scene spring (D1). `?seep=0`: none.
- SMELL: the membrane's corners smell the ladder's fuel as they smell the fuels (C12d): each molecule weighted by what a free t releases
  from it (its giver hands x 2.75). Methane-like carbon is the richest smell in the dish (4 x 2.75).

### Tar in the open dish: only a lump's surface reacts

C15a found tar soaking up 85-99 % of the carbon where it arrives. Claude's call, two parts: (1) the cells graze it (above); (2) in the open
dish, a DERIVED slowing: tar is a lump, and only its SURFACE can meet a molecule. A lump of N carbons has about N^(2/3) of them at its
surface, so where tar is thicker than `surf` carbons per R^2 (1) only (surf / tar)^(1/3) of its hands react: molecules condensing on it,
settling on it, its own cross-linking (surface with surface: the square), its fuel hands burning by heat, its loose carbons dissolving. Light
(which goes in) and two molecules meeting in the water are not slowed. Thin new tar reacts as in C15a, a thick mound slowly: "mud piles
up" stays true, but a pile stops eating everything that passes. `?cbsurf=0` is C15a.

### Look

- NEON: tar GRANULES as small dark-amber dots inside the body (up to five, bigger and more the more the cell holds, each at a place of
  its own), with a warm lit rim. The ladder in a cell is not drawn.
- HARMONIC: granules as bright orange dots (as starch granules shine in second-harmonic images).
- The seep is drawn as a spring patch in the fuel's green.

### Books

- CARBON: added = in the dish + in the cells + lost + gone (`moire.carbon.ledger.rounding`, 0). ATOMS, ENERGY (the carbon in cells is
  stored energy) and CHARGE (the molecules' booked charge) include the cells' carbon. The dish's own carbon energy book (C15a) now counts
  what crossed membranes: energy in + light + what the cells gave back = held + out + heat + water x its energy + what the cells took
  (`eRounding`, 0).
- The ledger grew 38400 -> 43776 words (the cells' carbon per channel, what they took in and gave back, 16 event counters, a census).
- Snapshots keep each cell's carbon and the carbon switches; one from before C15b loads with the cells blind to carbon and all of the tar
  reacting (as it ran).

### Switches and knobs (rules panel "Carbon in cells (step C15b)"; URL)

`?cbcells=0` (the cells blind to carbon), `?cbexch=0`, `?cbeng=0`, `?cbgraze=0`, `?cbdis2=0`, `?cbsmell=0`, `?cbgrow=0`; knobs `?cbkgraze=`
(0.05), `?cbkdis2=` (0.2), `?cbbody=` (0.05), `?cbbuild=` (0.5), `?cbfound=` (1.35); `?cbsurf=` (1; rules panel "Carbon"); `?seep=0`;
`?habit=carbon`; `?cbfounder=` (the chance a std founder gets its carbon engines, 1/3).

### Panel

CARBON IN CELLS: what the cells hold (ladder, granules and in how many cells), per s breathe / store / fix / digest, granules dissolving,
tar grazed, what the batteries got and the heat; cells with each carbon engine. The CARBON line's books add "cells". `moire.sample()`'s
`cbcells.*`; F overlay: photons used and idle, saturation, a 10-s series.

### What it looks like (EXPERIMENTS.md "Cells eat carbon"; pictures in `experiments/keep/c15b/`)

- The default scene: after the founders' crash the dish is scattered with flat amber FLECKS of tar where the dead founders lay (their
  bodies); the colony regrows SPARSE (150-340 cells in 20 minutes instead of 800-1000), over and beside the flecks, the seep glowing at its
  edge. 70-80 % of the cells are short of body carbon at any time: carbon, not energy, limits growth.
- Close up: most cells hold one to five amber granule dots beside their green battery core (hungry cells graze the flecks). Harmonic: green
  rims round dark cells with bright orange granule dots; orange fibre swirls of tar round the seep.
- With every eligible founder carrying its carbon engines (`?cbfounder=1`) the colony is lime and pink: carbon fixers (REDUCE with a
  visible 2 pigment + OXIDIZE) running a light-driven carbon loop inside each cell.

### Known issues

- Carbon engines stay rare in the default scene (the founders that carry them mostly die in the crash; 20 minutes of mutation did not bring
  them back); methane-like carbon piles up unburnt beside free oxygen in the cold dish.
- The body rule is harsh as set: the oxygen conditions and the vents emptied after the crash (the few survivors take ladder carbon in too
  slowly to divide). The body's size (`?cbbody=`) and the ladder's membrane rate are the knobs.
- The tar surface rule hardly changes how much carbon stays mobile (4 % in the default scene, 1.4 % at the vents, with or without it): tar
  forms where two molecules meet in warm water. Grazing cells are what recycles it.
- Cells placed by the tools (add cell, predators, designed tissues) start without a body and must build one before they divide; the
  fixed-count turnover mode does not gate births by carbon.
- Speed not measured on a free GPU (the shared GPU's noise, +-15 %, hid carbon's cost).

## Step C15c: carbon makes the cell

Stage 3 of the carbon rebuild (`design/C15_carbon_proposal.md`, option R). The user (2026-11-17): "We should make carbon fundamental for all
cells mechanisms", then "the organic chemistry becomes carbon + element needed for specialized work". Carbon is the cells' BUILDING
MATERIAL (the battery stays the energy currency): the membranes, walls, pigments, glue and the engines' enzymes are now built from carbon,
each with the element its job needs, read from the electron table (C12d), and the linkers l and L RETIRE. `?cblip=0` gives step C15b (carbon
beside the linkers, with this step's fixes); `?carbon=0` the chemistry before C15a, exactly. Code: the C15c section of
`src/shaders/cell_carbon.wgsl` (the recipes, oxygen's bites, enzymes, the books), its hooks in `cell_eat.wgsl` (the plan's bites, the
builder, the glue, the pigments, the enzymes before the engines, deaths, digestion, the ledger), `src/carboncells.js` (switches, the panel's
PARTS line, the census).

Words: a HAND is one of carbon's four bonds; a FUEL HAND holds a giver g (energy still in it: c-g), a BURNT HAND a taker t (c-t, settled), a
BACKBONE bond joins two carbons (c-c). The LADDER = the five one-carbon molecules, methane-like (four fuel hands) .. CO2-like (four burnt
hands). TAR = dead carbon counted as hands (mud). A GRANULE = tar inside a cell. OXIDISE = a free t takes a fuel hand's place (2.75 released:
burning); REDUCE = the reverse (2.75 paid: fixing); CONDENSE = a fuel hand and a burnt hand of two carbons join into a backbone and leave a
water gt (0.75 released).

### First, C15b's harshness (it emptied the oxygen dishes and made the default colony 3x smaller)

- A carbon TRANSPORTER gene (Bio.relay.x, a spare word since F0; a log level, founders 1, drifting in small steps like C12g's ion channels;
  the gene network's channel output sets how much is expressed): the ladder crosses the membrane at a neutral molecule's rate x (0.24, the
  bilayer alone, as C15b + 1 x the level). It costs upkeep, 0.002 energy per s per level, from the battery. So at the founders' level carbon
  gets in about five times faster than in C15b, and evolution can open or close the door. `?cbtrans=0` (C15b's rate), `?cbktrans=`, `?cbtransup=`.
- A little SUGAR-UNIT-LIKE carbon at the mineral spring (0.06 molecules per atom of its rate, beside its 0.08 CO2-like): a lit dish can build
  before it can fix (the proposal's question 3). `?cbsugar=0` (CO2-like only). The chip's medium brings sugar-unit- and CO2-like carbon too.
- Cells placed by the tools (add cell, predators, designed tissues) start with a BODY and ENZYMES as a founder does, booked as carbon (and G)
  in. `?cbtool=0`: none, as C15b.
- A HUNGRY cell (its body short) grazes the mud under it as 5 units of a grazing engine (C15b: 1), with its whole UNDERSIDE: the mud lies on
  the floor, and T1a's inside shields the sides from the water, not the floor. `?cbhungry=`.
- The BODY's want is halved, 0.05 -> 0.025 carbon per R^2 of the cell: the membranes, walls, pigments, glue and enzymes are carbon now too, the
  body is the rest of the cell. Checked against uptake on the default scene (EXPERIMENTS.md "Carbon makes the cell", section 1): a cell
  takes in about 0.002 carbon per s (grazing and the transporter), a division at the old want needed ~0.16 for the body alone. `?cbbody=`.

### The recipes: every part is carbon + the element its job needs

| part | made of (per count) | the job's element, and why (derived from the electron table) | how it is built (the table's own reactions) |
|---|---|---|---|
| body (C15b) | carbon, cellulose-like hands | none: c-c backbones are the strong shared bonds | the body's builder (C15b) |
| SOAP1, the bilayer | 2 carbons: c2 g5 t | a burnt hand t on one carbon: a polar HEAD on an oily TAIL carbon (the polarity rule: a bond is polar when its electron falls >= 1; c-t falls 3.5, c-g 0.75) | two ladder carbons condensed (+ a water) |
| SOAP2, the bilayer | 2 carbons: c2 g4 t2 | two burnt hands on the head carbon (more polar; one oxidation from spoiling) | the same |
| OIL, between the soap's tails | 2 carbons: c2 g6 | none: all fuel hands, water-shy (it stiffens the bilayer, as cholesterol) | the same |
| WALL, a chain carbon | 1 carbon: one backbone bond, one fuel and one burnt hand (cellulose-like) | none: structure is carbon alone | granules as they are (starch into cellulose), or a sugar-unit-like molecule condensed, or a pair whose hands even out (formic- + methanol-like, methane- + CO2-like) |
| WALL, a cross-linked pair | 2 carbons: three backbone bonds, one fuel, one burnt hand (stiffer) | none | two chain carbons condensed once more |
| PIGMENT | 2 carbons: c2 g6 + 1 trace | its c-g bonds' gap (1.625) matches visible 1; TRACE at its heart, as magnesium in chlorophyll | an oil-like pair + a trace atom |
| GLUE (the C10 walls' adhesion, G0's strong glue) | 1 sugar-unit-like molecule (cg2t2) per unit | its charged hands (two g, two t): sticky by charge, as a biofilm's sugars | taken from the stock as it is (the old weave's linker want, now carbon) |
| ENZYMES (the engines) | 4 chain carbons + 1 G per unit | the HEAVY GIVER G: catalysis moves electrons, and G holds the loosest one in the table (metal-like, as iron in real enzymes); trace stays the cofactor (C7b) | chain carbons as for the wall + a free G from the stock |

How a two-carbon part is made (`cb_make2`): two ladder carbons CONDENSE into it (the spark 0.5 from the battery, 0.75 released as heat, a
water to the stock); a pair with j1 + j2 burnt hands gives j1 + j2 - 1, so the builder looks for the exact pair first (oil from methane- +
methanol-like, soap1 from methane- + sugar-unit-like or two methanol-like, soap2 from ...); then a pair too rich in fuel hands, whose extra
fuel hands it OXIDISES with free t from the stock (2.75 each as heat); then (`?cbred=0` off) a pair too burnt, whose extra burnt hands it
REDUCES with free g from the stock, the battery paying 2.75 + the spark each: making fat from sugar is dear, as in real cells (it needs
NADPH). CO2-like carbon is used only on that dear way (it is then being fixed by the battery). Every build that falls short notes WHY (no
carbon of the right kind, no G, no trace, no free g or t, no battery): the LIEBIG census below.

- The C12b membrane keeps its words and rules (6 sides x 5 kinds, what a side wants from the thickness gene, the oil share gene, the wall
  gene, the stiffness from the make-up, the heat making it fluid, the wall cracking when jolted, shedding), with the kinds now carbon:
  soap (glL, tlL) -> soap1, soap2 (the head gene's share now picks soap1 over soap2); oil (lL) -> carbon oil; crust walls (ll, LL) -> chain
  carbons and cross-linked pairs (the old wall-row gene lip.z is now the CROSS-LINK share). The stiffness reads the carbon lipids per carbon
  (the proposal's rule: a soap is a head carbon on a tail carbon, the oil two tail carbons): pure soap 1, each oil per soap adds 2.
- The soap heads' booked charge does not act (only free ions act since C12g), so the heads charge nothing.
- C12 FUSION (oil and soap from the dish) and C12b's CRUST GRAZING stop: the dish holds no carbon oil or soap (spilled lipids are mud), and
  the cells graze tar into granules instead (C15b), which the wall builder uses as they are.
- A side that sheds extra lipids keeps them as granules; a jolted wall's cracked pieces, a dead or burst cell's whole membrane, pigment and
  enzymes go into the dish's TAR (mud) where it lay; the glue back into the dish as sugar-unit-like molecules.
- PIGMENTS wear and bleach into the cell's granules (their trace into the dish, as N1); built from an oil-like pair + a trace atom + the old
  assembly cost.
- ENZYMES: a cell wants 0.01 carbon per unit of its engines' expressed rates per R^2 of its area (a typical founder, rates summing to 4: about
  0.13 carbon, near its body's 0.16), in units of 4 chain carbons + 1 G. They wear (a mean life of 60 s) back into the granules and the
  stock's G, and are rebuilt (half the shortfall per s) from chain carbons and a free G: T1b's upkeep of an expressed engine becomes this
  TURNOVER (the old upkeep is off while enzymes are on). Every engine slot runs at the share of its enzymes the cell holds. Founders start
  with a typical founder's enzymes; placed cells with their own; a birth splits them as the granules; a predator digests its meal's into its
  own. `?cbenz=0` (engines need no enzymes: the T1b upkeep again), `?cbenzk=`, `?cbenzlife=`.

### Oxygen damages membranes (replaces "light atoms bite light membranes")

The same OXIDISE as breathing, uncontrolled: a FREE t outside a side takes a fuel hand of a lipid there (lipid peroxidation). Oil becomes
soap1, soap1 becomes soap2 (they stay in the bilayer: FAT -> SOAP), and a bitten soap2 or wall piece SPOILS: it leaves into the dish's tar
(-> MUD). The freed g goes into the dish, the 2.75 is heat at the cell. Only t bites (g, G, T cannot oxidise carbon: c-T would release 0.75,
less than the c-g it breaks). The rate is the C12b bites' (x the concentration of t outside the side, x exp(-the carbon spark 0.5 /
(theta x the temperature)), the wall covering the bilayer, a fluid bilayer more exposed than a packed one), and M1's BITE BLOCK still holds:
t is a free ION, and an intact bilayer keeps ions away from its oily core, so it bites mostly where the side is already damaged. `?cbbite=0`
(nothing bites).

### The linkers retire

- No spring drips l or L any more: the mineral spring drips water-like gt only (+ its carbon: CO2-like and sugar-unit-like); the Crust desert
  preset's linker springs drip sugar-unit- and methanol-like carbon instead (it condenses into tar fields where it is warm); the chip's medium
  brings sugar-unit- and CO2-like carbon instead of linkers. The pipette can still drop l, L and the oil tool the old linker oil and soap (the
  Oil slick preset), which the cells no longer use (left as they are, see Known issues).
- The 18-channel arrays stay as they are (channels 2 l, 5 L, 10 ll, 11 LL, 13 lL, 14 glL, 15 tlL simply stay empty in a carbon dish; the
  table's linker reactions and the four linker engines find nothing to work on); `?carbon=0` and `?cblip=0` keep their old meaning exactly.
- The gene network's "linkers" sense reads the cell's ladder fuel instead.
- The C6c linker membrane (`?lipids=0`) needs the retired linkers: with carbon making the cell the lipid membrane is always on.

### Look

The drawing reads the same per-side numbers as in C12b (Cell.lip: stiffness, the wall's cross-linked share, the oil share, the wall's
cover), so the membranes look as before, now made of carbon: the soap bilayer as a pearly drifting tube, oil as a deeper glossier one, the
wall as amber bricks (chain carbons) turning brown where it is cross-linked, granules as amber dots (C15b). Harmonic: green rims (stronger
the more lipid), orange wall and mud fibres, orange granule dots. In the dish the spilled membranes, walls and dead bodies are mud: flat
amber-to-brown tar flecks (C15a's look). The molecules zoo has a card per part under the carbon ladder ("Carbon makes the cell"). Pictures:
`experiments/keep/c15c/`.

### Books

- Every part's carbon is counted as TAR HANDS in the cells' carbon (the glue as sugar-unit-like molecules), by the hands it is made of:
  soap1 (1 backbone, 5 fuel, 1 burnt), soap2 (1, 4, 2), oil (1, 6, 0), a wall chain carbon (1, 1, 1), a cross-linked pair (3, 1, 1), a
  pigment (1, 6, 0), an enzyme unit (4, 4, 4). So the carbon, the atoms (c, g, t on the hands), the energy (minus the bonds) and the booked
  charge come out of the tar's own accounting: every rounding stays 0. The enzymes' G atoms count with the cells' G.
- What the builder does is the table's own reactions, booked as they happen: a condensation's 0.75 and every spark as heat at the cell, a
  water into the stock; an oxidation's 2.75 as heat; a reduction's 2.75 from the battery into the bond; a water split's 4.5 from the battery.
- A bite by oxygen takes the t from the dish and puts the g back into it; a spoiled molecule, a cracked wall piece, a dead cell's parts go
  into the dish's tar and are booked as carbon given back (C15b's books); placed cells' bodies and enzymes as carbon (and G) in.
- The ledger grew 43776 -> 45056 words (a second census and 8 event counters). Snapshots carry `cbLip`; one saved before C15c (with carbon)
  reloads the page with `?cblip=0` by itself.

### Switches and knobs (URL; rules panel "Carbon in cells")

`?cblip=0` (step C15b's linker parts; fixed for the page), `?cbsugar=` (0.06), `?cbtrans=0`, `?cbktrans=` (1), `?cbtransup=` (0.0005),
`?cbred=0`, `?cbredfloor=` (the battery share above which the builder may reduce), `?cbbite=0`, `?cbenz=0`, `?cbenzk=` (0.01),
`?cbenzlife=` (60 s), `?cbhungry=` (5), `?cbtool=0`. Live: `moire.carbonCells.params`.

### Panel

The CARBON IN CELLS line gets a PARTS line: the carbon in membranes, walls, pigments, glue and enzymes (of what the enzymes want, the share
of cells short), LIMITED BY: the share of cells that could not build a part this frame for want of carbon of the right kind, of G, of
trace, of a free g or t, of battery (the LIEBIG census: which element stops which job), the parts made per s, the hands reduced and
oxidised by the builder, OXYGEN BITES per s and how many of them spoiled a molecule into the mud, the mean transporter level.
`moire.sample()`'s `cbcells.p_*` and `cbcells.r2_*`.

### What it does (EXPERIMENTS.md "Carbon makes the cell"; seed 3, the GPU shared)

Cells alive at 5 / 10 / 15 / 20 minutes, carbon making the cell against `?carbon=0` (and C15b's numbers where it had them):

| scene | carbon makes the cell (C15c) | `?carbon=0` | C15b (body rule) |
|---|---|---|---|
| default | 153 / 153 / 246 / 289 | 412 / 827 / 753 / 1224 | 154 / 189 / 318 / 339 |
| Sunlit shallows | 924 / 955 / 815 / 1069 | 3110 / 5873 at 9 min | - |
| oxygen, spotlight | 157 / 122 | 94 / 400 | 21 / 2 |
| oxygen, whole dish | 222 / 284 | 381 / 933 | 28 / 8 |
| colonies (wild founders) | 144 / 0 | 1832 / 1841 at 7 min | - |
| Deep vents, dim light | 0 by 5 min | (C15b: 18 / 0) | 2 / 0 |

- The fixes did their job where C15b emptied the dish: the OXYGEN dishes now live (120-280 cells instead of 2-8), and the shallows hold
  a thousand cells. But carbon still costs a colony a factor of 3-5 against `?carbon=0` almost everywhere, the default scene stays at C15b's
  size, and two scenes die: the vents (they die with `?carbon=0` too) and the wild COLONIES (see Known issues).
- LIEBIG, which element stops which job (the share of cells that could not build a part this frame): CARBON of the right kind 78-96 % in
  every scene (mostly the membranes: fat needs reduced carbon, and the cells hold sugar-unit-like carbon); G 2-12 % in the default scene,
  35-62 % in the shallows (no vent there: the ENZYMES run short, 90-96 % of the cells below half their want by 10 minutes; breathers take
  over the dish); TRACE 40 % at the start (the pigments: as N1, light needs matter) then near 0 (no pigments left); free g or t 0-21 %;
  BATTERY 2-22 %.
- MEMBRANES: integrity 0.2-0.35 in the default scene (0.73 with `?carbon=0`), 0.38-0.63 in the shallows, 0.2-0.47 under oxygen: thinner,
  holier membranes than M1 gave with linkers, because fat is scarce (above).
- OXYGEN BITES: 0.001-0.4 oxidations per s in a dish, half or more of them spoiling a soap into the mud; in the wild colonies the bites
  rose as membranes became whole (with 800 units of free t in the dish) and bursts followed (6 per s at 4 minutes).
- MUD and GRAZING: the dead founders' bodies lie as flat amber flecks where the founders were (the default scene's left half), a brown tar
  mound round the mineral spring, the seep's yellow blob; hungry cells graze the mud (1-1.5 hands per s), granules up to 35 carbons in
  130 cells.
- JOBS: breathers (hot pink) grow to the largest group in the shallows, the oxygen dish and late in the default scene; light eaters
  (lime) shrink; a few builders (amber); predators (red) appear in the shallows' wild genes.
- BOOKS: carbon, the dish's carbon energy, atoms and charge rounding 0 at every probe of every run; the dish's whole energy rounding at its
  usual noise (at most 0.07 of millions in).

### Known issues and what remains

- THE WILD COLONIES DIE with carbon making the cell (1800+ cells with `?carbon=0`): they grow to 600 by 3.5 minutes, then crash (0 by 10
  minutes). Not one cause: without oxygen's bites they decline more slowly (50 at 10 minutes), without enzymes they die alike (1 at 10
  minutes); their enzymes run short of G and carbon (most cells below half their want), their membranes become whole and are then bitten
  open under 800 units of free t. Not found yet; the wild genes (thick membranes, full walls, high oil) may ask for more carbon than any
  cell can get. The Deep vents die as before.
- HARSH IN THE DEFAULT SCENE: see the results above. Fat needs REDUCED carbon (methane- or methanol-like, or light's fixing); a dish whose
  cells hold mostly sugar-unit-like carbon builds thin, holey membranes, which hold half the stock and leak, so the cells earn less, which
  slows everything else. Ninety per cent of the carbon is mud.
- Channels and pumps (C7, C12g) are not charged in carbon yet (the recipe would be carbon + a polar t lining, + G for a pump); the gene
  network's expression is not charged (it would be cheap); cilia and flagella do not exist yet (S2).
- The dish holds no carbon oil or soap: spilled lipids become mud at once, so the C12 oil slick, droplets and soap films happen in a carbon
  dish only from the oil tool's old linker oil (the tool and the Oil slick preset still drop it; the cells no longer use it). Carbon lipids
  as grid molecules (the proposal's tier 3 in the open dish, with C12's phase separation) are the next piece.
- The four linker engines (l + l, L + L and their cracks) and the table's linker reactions are still in the genome's and the dish's tables:
  they find nothing to work on in a carbon dish (a slot mutating onto one is wasted).
- The pigment is one recipe for every band (its c-g bonds match visible 1; a visible 2 pigment would want a heavier pair).
- Oxygen's bites are spread over the sides that hold the bitten kind (from a random first one), not on the exact side the plan found
  exposed; the rate per side is right.
- Founders start with a TYPICAL founder's enzymes (the reset runs before the new genomes are written).
- Speed: measured on a shared GPU only (the first 60 s side by side: x0.59 vs x0.63 and x1.47 vs x1.11 with `?carbon=0`: noise larger than
  the cost).
## Step C15d: the carbon economy

C15c made carbon the cells' building material, but carbon life stayed 3 to 5 times smaller than with `?carbon=0`, the wild colonies boomed
and died, and the dim vents died. This step first MEASURES where carbon and energy go (a flow ledger), then adds fixes derived from the
chemistry already there, each with its own switch (all on by default), in the brief's order of preference. `?carbon=0` is unchanged.

Words: a FUEL HAND is a carbon hand holding a giver g (c-g: energy still in it; "reduced" carbon, what fat and pigments are made of); a
BURNT HAND holds a taker t (c-t: "oxidised"). MUD = dead carbon on the dish's floor (its tar); a GRANULE = carbon stored inside a cell. The
PARTS = body, membrane (soap and oil), wall, pigment, glue, enzymes. LIEBIG = the law of the minimum: growth stops at the scarcest
ingredient, and when that one is supplied, the next scarcest takes over.

### The flow ledger

Panel: a FLOW line under CARBON IN CELLS (per minute, over the last minute). Console: `moire.carbonCells.flow`. Samples: `cbcells.f_*`.
Everything is a difference of running totals the books already kept exactly, plus one new block of eight 64-bit counters (what the
batteries spend on each part, the shuttle's hands, the pieces cut from granules: ledger 45056 -> 46080 words).

| quantity | what it counts |
|---|---|
| `inSprings` (`inSpringsFuel`) | carbon dripped by springs and seeps (its fuel hands) |
| `inBodies` | bodies, enzymes and pigments of founders and placed cells, booked in |
| `openFix`, `openBurn`, `openCond`, `openHyd`, `openDis`, `openSettle` | the open dish's reactions (hands or molecules) |
| `mudFormedOpen` | mud made in the open dish, net (the mud's change, minus what cells put in, plus what they grazed) |
| `uptake` (`uptakeKind`, `uptakeFuel`), `grazed` | ladder molecules taken in through membranes (by kind: methane- .. CO2-like); mud grazed into granules |
| `exhaled` (`exhaledKind`), `toMud` | ladder given back (mostly CO2-like); carbon put into the mud by deaths, bursts, bites, cracked walls |
| `cellFix`, `cellBurn`, `cellCond`, `cellHyd`, `cellDis` | the carbon engines in cells (hands), granules dissolving |
| `builtBody`, `builtLip`, `builtWall`, `builtPig`, `builtEnz` | carbon built into each part |
| `builderRed`, `shuttle`, `fromGran` | hands the builder reduced from the battery, hands moved by the shuttle, carbons cut out of granules |
| `eIncome`, `eCarbonEng`, `pay*` | energy into batteries (engines; carbon engines); spent on membranes, walls, reductions, pigments, enzymes, the transporter |
| `mud`, `granules`, `in_body` .. `in_enz`, `mudShare`, `cellShare` | stocks now; the mud's and the cells' share of all carbon |

### The fixes (each a switch, all on by default)

In the order they were tried (the brief's order, then what the ledger showed next). The letters are the brief's where they match.

- (a) FOUNDERS THAT PHOTOSYNTHESISE FIX CARBON (`?cbphoto=0`: off). In a dish where carbon makes the cell the light harvest IS carbon
  fixation. A photosynthesiser founder (habit `pigments`) is now always a carbon fixer (C15b's set: REDUCE with a visible 2 pigment, OXIDIZE
  to burn some of it, the g + t bond; C15c gave it only a 1 in 3 chance), and a light + burn founder (habit `both`), whose visible 2 pigment
  already splits water into g + t, uses its third slot to REDUCE carbon with that g (a second visible 2 pigment: two photons per hand, the
  proposal's Z-scheme) instead of its odd fermenter: water + CO2-like carbon + light -> sugar-like carbon + free t. `src/genome.js`
  (`founderCarbon`, `CB_PHOTO`); the founders' other genes are unchanged (the same random draws).
- (b) MUD HYDROLYSES BY HEAT (`?cbhydheat=0`). Detailed balance in the open dish: condensation ([c-g] + [c-t] -> [c-c] + water, releases
  0.75) now also runs backwards by the warmth of the water, with the same rate constant, the spark plus the rise 0.75 over theta x
  temperature, the rise taken from the pixel's heat (at most a quarter of it per tick). Cold mud stays mud (e^-12 below the forward rate at
  T 2); under a warm colony (T 8-12) its backbones open and its loose carbons dissolve again. `carbon.wgsl` `carbon_react`.
- (c) THE REDUCING SHUTTLE (`?cbshut=0`). Making fat from sugar needs burnt hands turned into fuel hands. C15c paid each from the battery
  (2.75 + a spark, and a water split for the g: 4.5 more). Now the builder first takes the g that OXIDISING another carbon of the stock frees
  (t + [c-g] -> [c-t] + g releases 2.75; g + [c-t] -> [c-g] + t takes 2.75): the release pays the rise, the free t or g that carries the
  electron comes back, and the battery pays only the two sparks, as real cells make fat from sugar with the NADPH they win by burning more
  sugar to CO2. Donors are the ladder's fuel hands left over, the most burnt first. `cell_carbon.wgsl` `cb_make2`.
- (d) A LITTLE IRON AT THE MINERAL SPRING (`?cbgspring=x`, 0.01; 0 = none). Every enzyme holds a heavy giver G (C15c) and only vents dripped
  any. A mineral spring now carries G as 0.01 of its atoms, in the retired linkers' place (per atom of its rate, so per area for D1's
  patches, booked as every spring's). `src/carbon.js` `G_SPRING`, `src/matter.js` `SPRING_KINDS`.
- (e1) FAT FROM GRANULES (`?cbgran=0`). The ledger showed the cells' carbon arriving as GRAZED MUD (granules), while the two-carbon builder
  (soaps, oil, pigments) took only ladder molecules: cells sat on carbon they could not build membranes from. The builder now also cuts its
  molecules out of the granules as they are (as the wall's chain carbons already were: starch into cellulose): a piece = one backbone bond +
  the fuel and burnt hands the target needs, regrouped with no bond made or broken (zero energy, the assembly spark), only as far as the
  granules hold the fuel hands. The burnt hands left behind lose their backbones, come loose and dissolve as CO2-like carbon that leaves.
- (e2) HUNGER FOR EVERY PART (`?cbhunger=0`). C15c's hungry cells grazed only while their BODY was short; now also while any part was short
  of carbon since the last read-back (the cell's Liebig bit): carbon makes every part.
- (f) FOUNDERS START WITH THEIR PIGMENT (`?cbpigfound=x`, 1; 0 = none). The deepest gate the ledger found: with carbon a pigment is an
  oil-like carbon pair (6 fuel hands) + trace, REDUCED carbon, which a cell can only make with light, which needs a pigment. So no cell ever
  had one (0.1 carbons of pigment in the whole default colony, against about 10 pigment units with `?carbon=0`) and the light, 92-100 % of
  the income in a lit dish since N1, was unusable. As a founder starts with its body and its enzymes, it now starts with the pigment a harvest
  rate of 1 wants (booked as carbon and trace in); a founder that does not harvest lets it wear into its granules. Cells placed by the tools
  get the pigment their own harvest slots want. `cell_carbon.wgsl` `cb_found_pig`, `src/app.js`.
- (g) WALL RECYCLING (`?cbwallrec=0`). The ledger showed walls rebuilt several times their own size every minute (C12b's rule: a jolted wall
  cracks), each crack sending carbon to the mud; the cracked pieces now stay in the cell as granules, as shed lipids already did (real cells
  recycle most of their wall as they remodel it). The rebuilding still costs sparks.

Not changed: the body's want, the transporter, the membrane and enzyme recipes (the brief's last resort (e) was used only for (e1) and (e2),
which change where the builders take carbon from, not what the parts are made of).

### What it does

THE LEDGER on C15c as it stood (default scene, seed 3, at 5 and 10 minutes; EXPERIMENTS.md "The carbon economy", section 1): the springs
drip 68 carbons a minute (115 fuel hands); the open dish turns 57-76 of them into MUD before any cell takes them (the cells take 4-5 a
minute out of the water); the cells live by grazing mud (20-22 a minute) and give about as much back when they die (31-33): a closed loop with
no room to grow. Mud is 89 % of all carbon and it is BURNT carbon (at 10 minutes 551 fuel hands against 1064 burnt hands). And not one cell
held a pigment worth the name (0.1 carbons in the whole colony; about ten pigment units with `?carbon=0`): a carbon pigment is reduced carbon,
which only light can make in a cell, which needs a pigment. So the light, nine tenths of a lit dish's income since N1, was unusable, the
batteries took in a quarter to a fifth of `?carbon=0`'s energy per cell, and 1-8 of 156 cells were ever ready to divide (27-80 of 827).

THE FIXES, one at a time (default scene, seed 3, 10 minutes; `?carbon=0`: 145 / 412 / 827 cells at 2 / 5 / 10 minutes):

| the step with | cells at 2 / 5 / 10 min | membrane integrity | pigment (carbons) | energy in per cell per s |
|---|---|---|---|---|
| nothing (C15c) | 849 / 158 / 156 | 0.27 | 0.1 | 0.031 |
| (a), (b), (c) each alone | 840-845 / 155-167 / 130-152 | 0.27-0.36 | 0.1-0.2 | 0.028-0.037 |
| (a) + (b) + (c) | 842 / 167 / 103 | 0.42 | 0.1 | 0.022 |
| + (e1) + (e2) | 827 / 103 / 112 | 0.81 | 0.7 | 0.046 |
| + (f) | 586 / 155 / 108 | 0.84 | 3.7 | 0.076 |
| + (d) + (g): every fix (the default now) | 563 / 154 / 140 | 0.85 | 2.6 | 0.081 |
| every fix, enzymes off (`?cbenz=0`) | 96 / 155 / 232 | 0.62 | 7.2 | 0.111 |
| every part's carbon off (`?cbgrow=0&cbenz=0&cblip=0&cbpigfound=0`) | 208 / 558 / 781 | 0.63 | - | - |

- (a), (b) and (c) changed nothing that shows: they work on carbon the cells did not have (the shuttle had no ladder molecules to burn; the
  fixers had no pigment; heat hydrolysis doubles the open dish's back-and-forth without changing how much mud forms).
- (e1) and (e2) made the MEMBRANES WHOLE (integrity 0.27 -> 0.8-0.9, as whole as with `?carbon=0`), from grazed mud.
- (f) gave the LIGHT back (pigment x 25, light 80-95 % of the income again, energy per cell x 2.5) and doubled how long the wild colonies
  live; (d) and (g) added a little.
- But in the default scene THE COUNT DID NOT RISE: every fix on, 140 cells at 10 minutes against 827 with `?carbon=0`. With every part's
  carbon rule off the same carbon dish grows like `?carbon=0` (781), so what holds it down is not the open dish's chemistry but what the
  PARTS cost in REDUCED carbon: membranes, pigments, enzymes and the body all need fuel hands, and the cells' only real supply of fuel hands
  is burnt mud and the little light can fix. With the membranes and pigments now taking the granules' fuel hands, the ENZYMES stay at about
  half their want (an engine runs only as far as its enzymes), so the engines and the light harvest run at half speed: enzymes off, the count
  rises again (232 and climbing).

WATCHING THE SCENES (every fix on, against `?carbon=0` at the same seed; cells alive at 5 / 10 / 15 / 20 minutes, - = not run that long
or died out; `experiments/conditions/c15d/watch.json`, `watch2.json`, table by `watchtable.py`):

| scene | seed | carbon economy (C15d) | ?carbon=0 | C15c |
|---|---|---|---|---|
| default | 3 | 153 / 124 / 362 / 573 | 411 / 831 / 753 / 1224 | 153 / 153 / 246 / 289 |
| default | 7 | 180 / 154 / 321 / 435 | 432 / 796 / 553 / 1128 | - |
| colonies (wild) | 3 | 346 / 38 / 3 / - | 1832 / - / - / - | 144 / 0 / - / - |
| colonies (wild) | 7 | 147 / 7 / - / - | 1339 / 2722 / - / - | - |
| Sunlit shallows | 3 | 790 / 869 / - / - | 3110 / 5933 / - / - | 924 / 955 / 815 / 1069 |
| oxygen, spotlight | 3 | 104 / 120 / - / - | 94 / 400 / - / - | 157 / 122 / - / - |
| oxygen, whole dish | 3 | 236 / 243 / - / - | 381 / 933 / - / - | 222 / 284 / - / - |

Liebig at the last probe (share of living cells that could not build some part for want of carbon / G / trace / free g or t / battery),
integrity, jobs (undecided/light/breathe/ferment/gradient/build/predator), the carbon in cells, mud's share:

| scene | seed | t | alive | limited C / G / trace / g,t / battery | integrity | jobs | carbon in cells | mud |
|---|---|---|---|---|---|---|---|---|
| default | 3 | 1200 | 573 | 71% / 12% / 3% / 0% / 4% | 0.82 | 192/22/157/1/1/23/177 | 322 | 80% |
| default | 7 | 1200 | 435 | 76% / 23% / 3% / 0% / 4% | 0.80 | 76/78/261/0/1/15/4 | 258 | 84% |
| colonies (wild) | 3 | 900 | 3 | 67% / 33% / 0% / 0% / 0% | 0.93 | 1/0/1/0/0/0/1 | 1 | 98% |
| colonies (wild) | 7 | 600 | 7 | 0% / 0% / 0% / 0% / 0% | 0.95 | 0/3/0/0/0/0/4 | 1 | 99% |
| Sunlit shallows | 3 | 600 | 869 | 67% / 45% / 9% / 0% / 1% | 0.73 | 347/234/211/36/0/10/31 | 470 | 81% |
| oxygen, spotlight | 3 | 600 | 120 | 70% / 14% / 20% / 0% / 1% | 0.73 | 61/13/41/3/1/1/0 | 102 | 83% |
| oxygen, whole dish | 3 | 600 | 243 | 69% / 23% / 44% / 0% / 2% | 0.78 | 119/58/56/2/0/4/4 | 328 | 66% |

What the scenes looked like (pictures in `experiments/keep/c15d/`):

- DEFAULT SCENE: the founders' crash as always (1587 -> 153 cells by 5 minutes), a long flat stretch near 150 cells to 10 minutes, then
  the colony REGROWS from about 11 minutes and reaches 573 (seed 3) and 435 (seed 7) at 20 minutes: about 40-47 % of `?carbon=0` (1224 /
  1128) and twice C15c (289). At 10 minutes it is still only 15-19 % of `?carbon=0`. The 20-minute dish (`default-s3-20min_neon.jpg`): one
  round colony in the spotlight, a field of flat amber mud flecks (the dead founders) on its left, the seep's yellow blob inside it. Up close
  (`default_zoom_memb_*`, x4) the neon rims are now mostly SOLID (membranes 0.8-0.9 whole, C15c: dashed and broken), each cell with a green
  battery core and amber granule dots; in the harmonic view a green honeycomb of closed rims, striped (stretched) cells and orange granules
  over orange mud fibres. Seed 3 grew PREDATORS late (red, 177 of 573 at 20 minutes, their arcs closing round neighbours at the colony's
  edge); seed 7 became a dish of BREATHERS (hot pink, 261 of 435).
- WILD COLONIES (five random founders): five little colonies round their springs hold about 600 cells for four minutes
  (`colonies-s3-5min_neon.jpg`: brown mud round each spring, scattered cells between them), then the engines' income falls, G runs short in
  a third to two thirds of the cells, and they die out (3 cells at 15 minutes for seed 3, 7 at 10 for seed 7); `?carbon=0`: 1300-2700.
- SUNLIT SHALLOWS: 790 / 869 cells at 5 / 10 minutes, in small clusters of light eaters (lime) and breathers (hot pink) scattered over the
  whole dish with brown mud patches round the springs (`shallows-s3-10min_neon.jpg`); `?carbon=0`: 3110 / 5933. Here G limits nearly half
  the cells (45 %): the shallows have no vent.
- OXYGEN DISHES: alive and steady, a little smaller than C15c's (spotlight 104 / 120, whole dish 236 / 243 at 5 / 10 minutes).
- LIEBIG: in every scene about 70 % of the living cells could not build some part for want of carbon of the right kind (fuel hands), 12-45 %
  for want of G; trace limits the oxygen dishes (20-44 %). Mud holds 80-84 % of all carbon in the default scene, 98-99 % in the dying
  colonies.
- THE BOOKS: carbon, the dish's carbon energy, atoms and charge rounding 0 at every probe of every run.
- CHECKS: Firefox (headed) runs the default scene with no console error and roundings 0; the phone-size page lays out as before; a C15c
  snapshot loads with the C15d fixes off (as it ran) and runs on with its books 0 (`experiments/conditions/c15d/browsers.json`).

### Known issues and what remains

- THE GOAL IS NOT REACHED in the default scene: every fix on, the colony stays at 100-150 cells for its first 10 minutes (`?carbon=0`:
  400-830) and regrows only late (435-573 at 20 minutes against 1128-1224). The ledger
  says why: every part (membrane, pigment, enzymes, body) is paid in REDUCED carbon, fuel hands, and a cell's supply of fuel hands is burnt
  mud plus what its light fixes. Lifting one part's cost moves the limit to the next (membranes whole -> pigments -> enzymes at half their
  want). The levers not pulled (each a recipe or knob change, the brief's last resort): enzymes whose carbon scaffold may be burnt carbon
  (they need G, not fuel: the part's job), a smaller enzyme want, or more light fixing per pigment.
- The WILD COLONIES still die (20-60 cells left at 10 minutes in the tuning runs, against about 1900 with `?carbon=0`), but twice as slowly:
  they hold 600 cells for four minutes, then the engines' income falls (enzymes short; a third of the cells short of G even beside vents and
  G-dripping springs: the G is in the water, the whole membranes let ions in slowly) and bursts and starvation follow.
- (f) books the founders' pigment trace into the dish when a founder that does not harvest lets it wear: a little more trace in a fresh dish
  than before (N1's scarce nutrient), about 0.03 trace units per founder.
- (b) heat hydrolysis is real chemistry but changed nothing measurable: the open dish's condensing and hydrolysing now run near balance in
  warm places, and the mud still forms at the same net rate. The open dish's REDUCE by hard light and burning by heat also churn 300-400
  hands a minute that cancel.
- Wall recycling (g) keeps the carbon but not the energy: walls are still cracked and rebuilt several times a minute (C12b's jolt rule),
  each rebuild paying its sparks (12-19 energy a minute in the default colony).
- The deeper founders' crash with the fixes on (586 against 849 cells at 2 minutes) is not explained (it is not (f) alone).
- Speed: not measured (the GPU was shared with another worker's two runs the whole time; runs went at x0.3 to x2). What the step adds per
  tick: the shuttle and the granule cut in the builder, one heat-hydrolysis term per carbon pixel, eight 64-bit counters.
- Ledger 45056 -> 46080 words: a merge with another step that grows the ledger must renumber one of them.

## Step C15e: carbon life viable

C15d made carbon pay its way for membranes and pigments, but a carbon dish stayed far smaller than with `?carbon=0`: the default scene sat
near 150 cells for its first 10 minutes (`?carbon=0`: about 800), the wild colonies died out, the sunlit shallows held a seventh of
`?carbon=0`'s cells. The aim of this step: carbon stays the cells' body, fundamental for every part, AND the dish is worth watching: the
default scene at least half of `?carbon=0` at 10 and 20 minutes, the wild colonies alive at 20 minutes, the shallows much closer. The rules:
every fix is the chemistry already there (the electron table, its sparks, every reaction both ways, matter and energy exact), its own
switch, one at a time against C15d, and `?carbon=0` unchanged.

Words (as in C15d): a FUEL HAND is a carbon hand holding a giver g (c-g, "reduced"); a BURNT HAND holds a taker t (c-t, "oxidised"); a
BACKBONE is a carbon-carbon bond. MUD = dead carbon on the floor, GRANULES = carbon stored in a cell. G = the heavy giver (iron-like; every
enzyme holds one). A cell DIVIDES only when its battery is at least 0.6 full AND its body holds all the carbon its size wants (C15b's rule).

### What held the dish down

Three new probes (`experiments/conditions/c15e/make.py`) beside C15d's flow ledger: READY (how many cells have the battery to divide, the
body, both), DISH (every substance in the dish and in the cells) and `gran.json` (the cells' granules hand by hand).

- THE BATTERY, NOT THE BODY, is what keeps cells from dividing: in the default scene at 5-10 minutes only 3-10 % of the cells have their
  battery 0.6 full (the battery sits at 0.25-0.35 on average), while half to two thirds have their body. Switching the body rule off made it
  worse (95 cells at 10 minutes against 151), because the body's hunger is what drives grazing.
- The batteries are low because the ENGINES RUN AT HALF SPEED: an engine runs only as far as its enzymes (C15c), and the enzymes held 40-55 %
  of their want. Compared with `?carbon=0` at 10 minutes a carbon light eater earned about a third from light (pigment x 1.5 less, enzymes
  x 2 less), and light eaters, 63 % of the cells with `?carbon=0`, stayed a third or less.
- The enzymes were short for want of HANDS, not carbon: a cell's granules (grazed mud) are OVER-CONDENSED, about 1.5 backbone bonds per
  carbon and few hands (a 576-cell colony held 295 backbone bonds, 118 fuel hands and only 49 burnt hands in its granules), because the
  open dish's condensation keeps knitting the mud.
- In the wild colonies most of the dish's G sat BOUND, as rust Gt (827 units at 5 minutes) and GT (192) against 122 free G, and the cells
  held 85 units of rust against 6 of free G: the neutral compounds cross the membrane, the free G ion is held back by the bilayer (C12g). A
  third to a half of the colony's cells could not build enzymes for want of G.

### The fixes (each a switch, all on by default)

The letters go on from C15d's (a)-(g). Each one is the table's own reaction or recipe applied where the ledger showed a gap; none adds a
substance, a rate knob or a per-part number.

- (h) AN ENZYME'S SCAFFOLD FROM ANY CARBON (`?cbenzany=0`: C15d). An enzyme's job is its G (catalysis moves electrons); its carbon is only
  the frame that holds it, so the frame need not hold fuel (real proteins are not fuel either). An enzyme unit is now 4 BURNT chain carbons
  (per carbon one backbone bond and two burnt hands) + 1 G, cut from the granules' burnt carbons as they are, or condensed from formic-like
  molecules (formic-like -> a burnt chain carbon + a water: the table's condensation), instead of 4 cellulose-like carbons that each took a
  fuel hand away from the membranes and pigments. Fixed for the page (the enzymes' carbon word means other hands); snapshots carry it and
  reload the page with their own setting. `cell_carbon.wgsl` `cb_enz_h`, `cb_make_burnt`; `src/carbon.js` `CB_ENZANY`, `ENZ_H`.
- (j) THE GRANULES' BURNT HANDS REDUCED (`?cbgranred=0`). A builder short of fuel hands (membranes, pigments, chain carbons) reduces burnt
  hands on its granules by the table's REDUCE (g + [c-t] -> [c-g] + t), exactly as C15c's builder already reduces a ladder molecule's: the
  battery pays the rise 2.75 and a spark, only from above its floor (a quarter full), the g from the stock or a water split. `cb_gran_red`.
- (l) THE GRANULES DIGESTED (`?cbgranhyd=0`). A probe of the cells' granules (`gran.json`) showed why (j) barely ran: grazed mud is
  OVER-CONDENSED, about 1.5 backbone bonds per carbon and few hands (295 backbone bonds, 118 fuel hands, 49 burnt hands in a 576-cell
  colony), because the open dish's condensation keeps knitting it. So the builders ran out of HANDS, not carbon. A builder short of hands now
  opens spare backbones with a water from its stock by the table's HYDROLYZE ([c-c] + gt -> [c-g] + [c-t], the reverse of the condensation
  that made the mud; the rise 0.75 and a spark from the battery), as far as its pieces need: one fuel hand and one burnt hand per bond, as
  real cells digest starch. `cb_gran_hyd`.
- (m) AN ENZYME'S G FROM ITS COMPOUNDS (`?cbgsplit=0`). In the wild colonies most of the dish's G sat bound, as rust Gt (827 units against
  122 free G at 5 minutes) and GT (192), and the cells held 85 units of rust against 6 of free G: neutral molecules cross the membrane while
  the free G ion is held back by the bilayer. An enzyme builder short of free G now splits GT (the cheaper) and then rust in its stock by the
  table's reverse reactions (GT -> G + T, Gt -> G + t), the bond and its spark from the battery, as real cells reduce iron(III) to take it
  up. `cb_g_split`.
- (i) THE BODY FROM ANY BUILT CARBON (`?cbbodyany=1`; OFF by default). C15b let the body take granules only while a quarter of their hands
  are fuel, to keep burnt mud out; but a granule's carbons already sit on backbones (built material), and only the CO2-like ladder molecule,
  with no backbone, must be fixed first. Tried because READY showed battery-rich cells short of body carbon; with it on the dish was SMALLER
  (240 against 344 cells at 10 minutes), and a closer look at those cells showed EMPTY granules, not burnt ones (13 of 26 and 27 of 42 at
  10 minutes): they were short of carbon, not of fuel hands. Kept as a switch for comparison. `cb_build`.


### What it does

THE FIXES ONE AT A TIME (default scene, seed 3; cells alive at 2 / 5 / 10 minutes, `?carbon=0`: 145 / 412 / 827; at 10 minutes the
membranes' integrity, the enzymes' carbon of their want, the pigment's carbon, the share of cells LIMITED BY carbon / G / trace, the energy
into batteries per cell per s):

| run | what is on | cells at 2 / 5 / 10 min | integrity | enzymes (carbon) of their want | pigment (carbons) | limited C / G / trace | energy in per cell per s |
|---|---|---|---|---|---|---|---|
| `c15d-ab5-all` | C15d (every C15d fix) | 563 / 154 / 140 | 0.85 | 11.7 of 21.7 | 2.6 | 55 / 23 / 12 % | 0.079 |
| `c15e-ab1-enzany` | + (h) | 610 / 193 / 151 | 0.79 | 13.3 of 30.8 | 3.6 | 69 / 11 / 11 % | 0.067 |
| `c15e-ab2-granred` | + (h) (j) | 611 / 163 / 209 | 0.85 | 15.1 of 35.5 | 4.5 | 74 / 9 / 15 % | 0.095 |
| `c15e-ab3-granhyd` | + (h) (j) (l) | 500 / 151 / 240 | 0.92 | 26.8 of 45.1 | 6.0 | 39 / 24 / 25 % | 0.068 |
| `c15e-ab5-bodyany-off` | + (h) (j) (l) (m): the default now | 525 / 134 / 344 | 0.93 | 35.8 of 47.5 | 9.5 | 38 / 0 / 18 % | 0.087 |
| `c15e-ab5-bodyany` | + (h) (j) (l) (m) (i) | 526 / 149 / 240 | 0.88 | 31.8 of 41.9 | 7.1 | 42 / 0 / 17 % | 0.097 |
| `c15e-diag-nobody` | (h), the body rule off (`?cbgrow=0`) | 586 / 158 / 95 | 0.53 | 4.1 of 12.6 | 0.3 | 79 / 5 / 7 % | 0.048 |

THE WILD COLONIES (seed 3; cells at 2 / 5 / 10 minutes; `?carbon=0`: 1832 at 5 minutes; the share of cells short of G at 5 minutes):

| run | what is on | cells at 2 / 5 / 10 min | short of G at 5 min |
|---|---|---|---|
| `c15d-ab5-all-colonies` | C15d | 574 / 390 / 34 | 31 % |
| `c15e-ab1-enzany-colonies` | + (h) | 622 / 375 / 62 | 44 % |
| `c15e-ab2-granred-colonies` | + (h) (j) | 573 / 413 / 82 | 39 % |
| `c15e-ab3-granhyd-colonies` | + (h) (j) (l) | 539 / 316 / 40 | 36 % |
| `c15e-ab4-gsplit-colonies` | + (h) (j) (l) (m) | 518 / 382 / 143 | 1 % |
| `c15e-diag2-colonies-nobite` | + (h) (j) (l) (m), oxygen does not bite (`?cbbite=0`) | 547 / 607 / 235 | 2 % |

In words:

- Each fix moved the default scene's count at 10 minutes up a little (140 -> 151 -> 209 -> 240 -> 344), one seed each: the runs' own noise
  is large (two runs of the same build differ by a quarter or more), so read the column as a trend, not as each fix's exact worth.
- (h) alone gave the enzymes more carbon only where burnt hands were spare: the granules hold few burnt hands, so (h) needed (l).
- (j) runs only above the battery's floor, and the batteries sit near it: the builder reduced 1-3 hands a minute in the whole colony.
- (l) made the membranes whole (0.92) and doubled the enzymes' carbon; it also made the founders' crash deeper (500 against 611 cells at 2
  minutes: hydrolysis is paid from batteries that are already low in the crash).
- (m) took the share of cells short of G from a third to 0-2 % (in the default scene and in the colonies alike) and gave the largest
  single step (240 -> 344 in the default scene, 40 -> 143 in the colonies at 10 minutes).
- (i) made the dish smaller and stays off.
- The wild colonies, even with every fix and without oxygen's bites, still lose most of their cells between 5 and 10 minutes: the cells'
  carbon ends in the mud (97-99 % of all carbon by 10 minutes).

WATCHING THE SCENES (every fix on, (i) off; cells alive at 5 / 10 / 15 / 20 minutes, - = not run that long; the `?carbon=0` runs are
C15c's and C15d's, the same code path; `experiments/conditions/c15e/watch.json`, table by `watchtable.py`):

| scene | seed | carbon life viable (C15e) | C15d | `?carbon=0` |
|---|---|---|---|---|
| default | 3 | 129 / 217 / 380 / 593 | 153 / 124 / 362 / 573 | 411 / 831 / 753 / 1224 |
| default | 7 | 151 / 285 / 421 / 607 | 180 / 154 / 321 / 435 | 432 / 796 / 553 / 1128 |
| colonies (wild) | 3 | 374 / 125 / 102 / 611 | 346 / 38 / 3 / - | 1832 / - / - / - |
| colonies (wild) | 7 | 169 / 12 / 0 / 0 | 147 / 7 / - / - | 1339 / 2722 / - / - |
| Sunlit shallows | 3 | 606 / 1195 / - / - | 790 / 869 / - / - | 3110 / 5933 / - / - |
| oxygen, spotlight | 3 | 61 / 28 / - / - | 104 / 120 / - / - | 94 / 400 / - / - |
| oxygen, whole dish | 3 | 87 / 300 / - / - | 236 / 243 / - / - | 381 / 933 / - / - |

At the last probe (the share of living cells limited by carbon / G / trace / free g or t / battery; jobs undecided / light / breathe /
ferment / gradient / build / predator):

| scene | seed | t | alive | limited | integrity | jobs | carbon in cells | mud's share |
|---|---|---|---|---|---|---|---|---|
| default | 3 | 20 min | 593 | 45 / 0 / 8 / 0 / 3 % | 0.91 | 225/55/123/0/1/153/36 | 335 | 78 % |
| default | 7 | 20 min | 607 | 48 / 0 / 1 / 0 / 6 % | 0.89 | 214/7/184/0/0/129/73 | 304 | 79 % |
| colonies (wild) | 3 | 20 min | 611 | 59 / 0 / 6 / 0 / 3 % | 0.86 | 247/279/18/0/0/1/66 | 292 | 96 % |
| Sunlit shallows | 3 | 10 min | 1195 | 65 / 1 / 16 / 0 / 2 % | 0.80 | 418/361/334/55/2/9/16 | 522 | 79 % |
| oxygen, spotlight | 3 | 10 min | 28 | 14 / 0 / 32 / 0 / 0 % | 0.93 | 13/3/11/1/0/0/0 | 34 | 88 % |
| oxygen, whole dish | 3 | 10 min | 300 | 39 / 3 / 69 / 1 / 3 % | 0.92 | 112/67/120/0/0/0/1 | 262 | 72 % |

THE GOAL, plainly:

- Default scene: at 20 minutes 593 and 607 cells, 48 % and 54 % of `?carbon=0` (C15d: 47 %, 39 %): half, just. At 10 minutes 217 and
  285, 26 % and 36 % (C15d: 15 %, 19 %): NOT half. The colony still sits near 150 cells from 3 to 8 minutes after the founders' crash and
  only then regrows; `?carbon=0` regrows from 3 minutes.
- Wild colonies: seed 3 ALIVE at 20 minutes (611 cells, regrown from 102 at 15 minutes), seed 7 dead by 15 minutes. Half met.
- Sunlit shallows: 1195 cells at 10 minutes against 869 (C15d) and 5933 (`?carbon=0`): closer (20 % of `?carbon=0`), not much closer.
- Oxygen dishes (not in the goal): the whole dish lit does a little better than C15d at 10 minutes (300 against 243); the spotlit one
  does much WORSE (28 against 120). An A/B on the merged code (`oxy.json`; cells at 4 / 10 minutes) pins it on the granule fixes: every fix
  70 / 48, without (m) 57 / 14, without (j) and (l) 124 / 113, with every C15e fix off 130 / 77. Building more membrane and pigment
  from granules is paid from batteries that the founders' crash has already emptied, and in this dish trace (the pigments' centre, with no
  oasis to bring it) is the next limit (32 % of the cells).

WHAT IT LOOKS LIKE (pictures in `experiments/keep/c15e/`):

- DEFAULT SCENE at 20 minutes (`default-s7-20min_neon.jpg`): one round colony in the spotlight as before, but now with AMBER BUILDERS
  (129-153 cells: wall-building jobs, F0's colour) mixed through hot pink breathers, red predators at its edge, and the field of amber mud
  flecks (the dead founders) on its left. Close up (`default_zoom_*`) the rims are solid and many cells wear thick doubled rims (walls).
- WILD COLONIES at 20 minutes, seed 3 (`colonies-s3-20min_neon.jpg`): after the crash the dish regrows as lime LIGHT EATERS (279 of
  611) in loose rings round four of the five springs, with a red predator patch on the left and pale undecided cells between; the fifth
  spring sits in a bare brown mud patch.
- SUNLIT SHALLOWS: as in C15d, small mixed clusters all over the dish, now about 1200 cells.

### Checks

- BOOKS: carbon, the dish's carbon energy, atoms and charge rounding 0 at every probe of every run of this step (the smoke after each
  fix, the A/B runs, the watch, the merge checks); the whole energy rounding at its usual noise. One bug was caught by the books on the way:
  a WGSL `select` runs both of its arguments, so the first build of (h) ran both enzyme builders and lost carbon, atoms and charge (fixed with
  an `if` before the commit).
- `?carbon=0`: everything new sits behind the carbon switch (compiled out, CARBON_ON 0). The first 2 minutes of the default scene, seed 7,
  match C15d's `?carbon=0` run within the runs' own noise (1977 / 1795 / 1658 / 447 / 119 cells at 0 / 30 / 60 / 90 / 120 s against
  1977 / 1793 / 1648 / 454 / 120; GPU runs are not bit-for-bit repeatable). (h) is fixed for the page and kept in snapshots: a C15d
  snapshot reloads the page with `?cbenzany=0`.
- AFTER THE MERGE WITH MAIN (step S1, below): carbon on with every cell asking 3:1 (`c15e-merge-spindles`): spindles form (mean aspect
  2.3 at 60 s, 71 % long), books 0, no console error; the same with `?carbon=0` (`c15e-merge-off`): aspect 2.3, atoms and charge 0;
  FIREFOX (headed, wild founders with shape genes, carbon on, 40 s): no console error, books 0 (a first try ran out of GPU memory while
  eight other runs were open); PHONE size (390 x 844 at device px 3, Chrome, 20 s): the page lays out as before, roundings 0.
- SPEED: on the shared GPU the first 60 s of the default scene ran at the same speed with the C15e fixes on and off, side by side
  (x0.26 both, `speed.json`): the fixes add a few integer steps to builders that already ran. A measurement on a free GPU is still to do.

### Known issues and what remains

- THE GOAL IS ONLY PARTLY MET. The default scene reaches half of `?carbon=0` at 20 minutes (48 % and 54 %) but not at 10 (26 % and 36 %);
  one wild colony of two lives through 20 minutes; the shallows are at a fifth of `?carbon=0`. What the probes say holds it down now:
  - at 10 minutes the BATTERY: only 15-20 % of the cells have the 0.6 a division needs (`?carbon=0`'s cells earn more per cell from light:
    light eaters stay rare in carbon dishes);
  - at 20 minutes the BODY of the battery-rich cells: of 148-173 cells with the battery, only 8-18 also have their body; their granules
    are empty (86-95) or burnt-heavy (52-83 cells with less than a quarter of their hands fuel: what (i) would let them build with, though
    at 10 minutes (i) did not help);
  - the WALLS: jolted walls crack and are rebuilt all the time (C12b), 150-220 carbons a minute in the default colony, the largest part
    the batteries pay for (155-245 energy a minute, about a tenth of the income).
  The levers on file, none tried here: (i) again for late colonies; a wall that is not rebuilt at every jolt (C12b's crack rule); and the
  one that is not derived: the parts' recipes (a membrane or pigment with fewer fuel hands).
- THE OXYGEN SPOTLIGHT DISH IS SMALLER than in C15d (28 against 120 cells at 10 minutes): the granule fixes (j) and (l) cost it (above);
  their switches restore it. The oxygen dish lit whole does a little better.
- (l) deepens the founders' crash (about 500 against 600 cells at 2 minutes): digestion is paid from batteries that are already low.
- The runs' own noise is large: the default scene with exactly the build of the watch gave 344 cells at 10 minutes in the A/B and 217 in
  the watch (seed 3). One seed per A/B row; the trend over the rows is more trustworthy than any single step.
- The wild colonies crash in heat and oxygen near 4-9 minutes (bursts of 3-5 cells a second while the dish warms to 9-12): without
  oxygen's bites they still lose most cells (235 at 10 minutes), and most of their carbon ends in mud (96-99 %).
- The watch ran before the merge with S1; the merge checks ran after it, and the oxygen A/B and the pictures (snapshots from the watch,
  reloaded) after the merge too.

## Step C15f: carbon life, round 3

Carbon has been on by default on the live site since the carbon merge. C15e left four gaps: the default scene held a quarter to a third of
`?carbon=0`'s cells at 10 minutes (half at 20); one of two wild-colony seeds died; the sunlit shallows held a fifth; and the OXYGEN
SPOTLIGHT dish had become smaller with C15e's granule fixes (j) and (l) (48 cells against 113 without them at 10 minutes). C15e's ledger also
said: the limit at 10 minutes is the battery, walls are rebuilt after every jolt (about a tenth of the income), and the founders' crash
is deep in every scene. This step measured each of these first (the flow ledger, a spending probe, short diagnostic runs), then added
fixes that are the chemistry and rules already there, each with its own switch (`?name=0` = as before), all on by default.

Words (as in C15d/C15e): a FUEL HAND is a carbon hand holding a giver (c-g, "reduced"); a BURNT HAND holds a taker (c-t). GRANULES =
carbon stored in a cell, MUD = dead carbon on the floor. The BILAYER is soap (with oil between its tails), the WALL is chain carbons and
cross-linked pairs outside it. The battery FLOOR is a quarter of the battery (C15c's `?cbredfloor`): uphill building is paid only from
above it.

### What the measurements showed

Four probes beside C15d's flow ledger and C15e's READY and DISH (`experiments/conditions/c15f/make.py`): SPEND (the batteries' spending
by what it pays, from the eat ledger's rates) every few seconds in the first two minutes; short CRASH runs (the default scene, seed 3, 120
s, every 10 s), each with one thing taken away; the C15e oxygen A/B runs read again; and the panel's MEMBRANES and LIPIDS lines.

- THE FOUNDERS' CRASH is mostly CRAWLING, in every chemistry. A founder starts with 0.4 of a battery, above the 0.3 from which it crawls
  at full speed (C5), so the 2000 founders of the default scene pay 39 energy a second for crawling in their first 10 s (upkeep 6, the
  harvest sparks 1, income 2): the batteries hold 2995 at the start, 1245 at 30 s, 523 at 60 s, and the starving begins at 70-90 s. With
  crawling free the dish keeps 1137 cells at 2 minutes instead of 513. It is not made by carbon: `?carbon=0` crashes deeper in the same
  harness (158 cells at 2 minutes: its engines pay upkeep, 26 a second, where carbon's enzymes replace it), and the ladder's smell
  (`?cbsmell=0`) changes nothing (528). What carbon adds is the founders' MEMBRANE: a founder starts with its body, enzymes and pigment
  but no bilayer, and with the carbon lipids off (`?cblip=0`) the crash is shallower (861 at 2 minutes). Engines without enzymes pay
  upkeep instead and crash far deeper (`?cbenz=0`: 82).
- A FUTILE CYCLE IN THE FOUNDERS' MEMBRANES. In that first minute the panel showed oil made at 13.4 molecules a second and shed at 13.3
  (soap held 11 of 191 wanted): the carbon builder made oil for the soap a side WANTS, the shed rule let each side keep only the oil its
  soap HOLDS, so the oil went straight back into the granules, every molecule paying its spark (and holding six fuel hands while it
  existed). Later in a colony the soap is there and the cycle is small.
- THE OXYGEN SPOT DISH (C15e's A/B runs read again, every C15e fix against (j) and (l) off): at 60 s the batteries took in 325 a minute
  with the granule fixes against 527 without; the cells short of free g or t were 77 % against 49 %, short of battery 42 % against 16 %;
  the cells held 40 units of water at 2 minutes against 67. (j) already pays only from above the battery's floor, and the batteries sat at
  0.06-0.09 (so it barely ran: 4 hands a minute); (l), digestion, paid down to an EMPTY battery (37 backbones a minute at 2 minutes) and
  takes a water for each backbone, the water the light eaters' pigments split for their own income (C12d's loop). On main d5076f5 (G2
  merged since) the same dish, same seed, did better than in C15e's runs (228 cells at 10 minutes against 48): a single seed's noise is
  that large here.
- THE WILD COLONIES (seed 7, C15e's watch read again): they grow to 531 cells at 4 minutes and then lose most in a minute and a half of
  BURSTS (5-6.5 a second) while the dish warms (heat 24 k -> 90 k) and the colonies' own oxygen builds (free t 784): oxygen spoiled
  soap and wall pieces at 0.18 a second, which LEFT AS MUD, while the builders made only 0.09 lipids a second (63 % of the cells short of
  carbon). The spoiled carbon was lost to the cell just when it needed it most.
- THE WALLS: on main at 10 minutes the default colony held 5-7 carbons of wall and built 123-169 a minute (each wall rebuilt about 25
  times a minute), at 20 minutes 5 held and 256 built a minute (payWall 253 energy a minute of 640 for every part, 5 % of the income).
  Cracked pieces go back into the granules whole (C15d (g)), but the builder rebuilt every cross-linked pair from two chain carbons:
  opening a backbone of the pieces it had just been given, cutting two carbons and condensing them again.
- THE ECONOMY OF THE PLATEAU (main, default seed 3, 5 minutes; `?carbon=0` C15c's run at the same seed): the colony sits at 150-200 cells
  from 3 to 8 minutes. The batteries take in 0.085 a second per cell (`?carbon=0`: 0.21); the pigments catch 0.09 photons a second per
  cell (0.18), with 0.016 pigment units per cell (0.025), and the engines run at 66-76 % of their want of enzymes (an engine runs only as
  far as its enzymes; `?carbon=0` has no enzymes); a third of the cells cannot build some part for want of carbon and a third for want of
  trace. So a carbon cell earns about half as much, from less pigment and fewer enzymes, both of which need reduced carbon.

### The fixes (each a switch, all on by default)

The letters go on from C15e's (h)-(m).

- (n) DIGESTION ONLY FROM ABOVE THE FLOOR (`?cbhydfloor=0`: as C15e). C15e's (l) opens spare granule backbones with a water (the table's
  HYDROLYZE, uphill: the rise and a spark from the battery) and was the only uphill builder reaction allowed to empty the battery: the
  builder's reductions (C15c) and (j) pay only from above the floor. Now (l) obeys the same floor. Where batteries are thin (the oxygen
  dish, the founders' first two minutes) digestion waits until a cell can afford it, and stops taking the cell's water, the substrate its
  pigment splits for its own income. `cell_carbon.wgsl` `cb_gran_hyd`.
- (o) WALL PAIRS CUT WHOLE (`?cbwallcut=0`). A wall's cross-linked pair is three backbone bonds with a fuel and a burnt hand on two
  carbons; a cracked wall's pairs go into the granules as exactly that (C15d's wall recycling), and grazed mud is condensed about as far
  (1.5 bonds a carbon). The builder made every pair from two chain carbons (opening a backbone, two cuts, a condensation again, about 2.75
  energy a pair); now it first cuts pairs out of the granules as they are, with no bond made or broken (the assembly spark only, 0.5), as
  C15d (e1) already does for chain carbons, soaps and oil. A cracked wall goes back on for a spark a piece. `cb_make_cross`.
- (p) OIL ONLY FOR THE SOAP HELD (`?cboilheld=0`). Oil sits between the soap's tails, and the shed rule (C12b) lets a side keep only as
  much oil as its soap carries. The carbon builder asked oil for the soap the side WANTS, made it (six fuel hands and a spark each) and the
  shed rule put it back into the granules in the same tick: in the founders' first minute 13 oil molecules a second made and 13 shed
  (soap held 11 of 191 wanted). Now the builder makes oil only for the soap the side holds after this tick's soap. `cell_eat.wgsl`, the
  lipid builder.
- (q) SPOILED PIECES KEPT (`?cbspoilkeep=0`). Oxygen spoils soap2 and wall pieces (C15c: t burns one more fuel hand); they left as mud.
  Cracked walls (C15d (g)) and shed lipids already stay in the cell as granules; now spoiled pieces do too (burnt-heavier hands), so a
  cell under oxygen keeps its carbon and can rebuild from it. `cb_bites`.

Not changed: the recipes. Item 3 of the brief (recipe levers, e.g. walls of burnt carbon as C15e's enzyme frames) was weighed and not
built: with (o) the walls' carbon goes round the granules whole and their battery cost halved, so a wall of burnt carbon would save
little, and what holds the plateau down is the pigment and the enzymes (below), whose recipes are fixed by their jobs (a pigment's c-g
bonds catch the light, an enzyme's G moves the electrons). Not changed either: crawling (the founders' main drain, the same with
`?carbon=0`): paying the crawl by the work actually done (force times the motion it makes, so a founder pushing inside the packed clump
pays little) would be the derived fix, but it changes `?carbon=0` too and is left for a step of its own.

### What it does

EACH FIX AGAINST ITS SWITCH OFF, where its mechanism acts (one seed each: the GPU was shared the whole time with another worker's runs
and with this step's own, 0.1-0.3 x real time, so the planned 10-minute pairs in three scenes were cut to these):

| fix | where | on (every C15f fix) | its switch off | main d5076f5 |
|---|---|---|---|---|
| (n) `?cbhydfloor` | oxygen spotlight dish, seed 3, cells at 5 / 10 min | 98 / 109 | 72 / 144 | 72 / 228 |
| (o) `?cbwallcut` | default scene, seed 3, at 5 min: cells; walls built, energy paid for them per min (per carbon) | 191; 101 carbons, 46 (0.46) | 171; 68 carbons, 70 (1.03) | 169 |
| (p) `?cboilheld` | default scene, seed 3, cells at 60 / 90 / 120 s | 1574 / 1273 / 834 | 1589 / 1016 / 578 | 1591 / 949 / 513 |
| (q) `?cbspoilkeep` | wild colonies, seed 7, cells at 4 / 5 / 6 min | 529 / 370 / 213 | 458 / 149 / 57 | (C15e: 531 / 169 / 95) |

- (p) is the founders' fix: oil made 0.03-0.05 a second and none shed (13.4 and 13.3 before), the batteries hold 253 at 2 minutes
  instead of 137, and the dish keeps 834 cells at 2 minutes instead of 513, as many as with the carbon lipids switched off altogether
  (861). The crash comes later, but not less deep: the default scene still bottoms out near 180-230 cells at 3 minutes.
- (o) halves what a wall carbon costs (0.46 against 1.03 energy) and the walls build more for less; over 20 minutes the default colony
  pays 93-94 energy a minute for walls against 176-253 on main (parts in all 346-369 against 567-640).
- (q) slows the wild colonies' collapse (370 against 149 cells at 5 minutes) but does not stop it.
- (n): see the oxygen rows of the watch below. On its own it did not make the oxygen spot dish bigger at 10 minutes (109 cells with it, 144 with it off, 228 on main: three runs
  of one seed spread by a factor of two); what it does do is keep digestion out of the founders' empty batteries.

THE FOUNDERS' CRASH (default scene, seed 3; cells at 0 / 30 / 60 / 90 / 120 s, and the batteries' sum):

| run | cells | batteries |
|---|---|---|
| main d5076f5 | 1980 / 1768 / 1591 / 949 / 513 | 2995 / 1245 / 523 / 241 / 137 |
| every C15f fix | 1980 / 1762 / 1575 / 1273 / 835 | 2998 / 1404 / 760 / 417 / 253 |
| main, crawling free | 1980 / 1764 / 1599 / 1447 / 1137 | 2995 / 2040 / 1348 / 854 / 552 |
| main, membranes and walls not of carbon (`?cblip=0`) | 1980 / 1775 / 1596 / 1405 / 861 | 3002 / 1573 / 903 / 492 / 297 |
| main, no smell of the ladder (`?cbsmell=0`) | 1980 / 1764 / 1590 / 967 / 528 | 2995 / 1235 / 520 / 247 / 141 |
| main, engines without enzymes (`?cbenz=0`: upkeep instead) | 1980 / 1766 / 1474 / 281 / 82 | 2930 / 783 / 120 / 74 / 96 |
| `?carbon=0` | 1980 / 1770 / 1596 / 677 / 158 | 2943 / 1122 / 310 / 126 / 209 |

THE WATCH (every C15f fix on; cells alive at 5 / 10 / 20 minutes; main d5076f5 run on this machine from an export of that commit; C15e's
watch; `?carbon=0` are C15c's and C15d's runs, the same code path, not rerun: the GPU was too busy; `experiments/conditions/c15f/watch.json`,
table by `table.py watch`):

| scene | seed | C15f | main d5076f5 | C15e (watch) | `?carbon=0` | C15f / `?carbon=0` at 10 min |
|---|---|---|---|---|---|---|
| default | 3 | 206 / 428 / 563 | 169 / 205 / 514 | 129 / 217 / 593 | 411 / 831 / 1224 | 52 % |
| default | 7 | 183 / 243 / 465 | 157 / 272 / 677 | 151 / 285 / 607 | 432 / 796 / 1128 | 31 % |
| colonies (wild) | 3 | 802 / 312 / 182 | (C15e's watch) | 374 / 125 / 611 | 1832 / - / - | - |
| colonies (wild) | 7 | 370 / 18 / dead (1 cell at 13 min, run stopped) | (C15e's watch) | 169 / 12 / 0 | 1339 / 2722 / - | 1 % |
| Sunlit shallows | 3 | 812 / 1678 / - | 562 / 1120 / - | 606 / 1195 / - | 3110 / 5933 / - | 28 % |
| oxygen, spotlight | 3 | 98 / 109 / - | 72 / 228 / - | 61 / 28 / - (C15d 104 / 120) | 94 / 400 / - | 27 % |
| oxygen, whole dish | 3 | 189 / 186 / - | not run | 87 / 300 / - (C15d 236 / 243) | 381 / 933 / - | 20 % |

(main's wild colonies and whole-dish oxygen were not rerun: the GPU time went to the C15f runs; C15e's watch is the reference.)

At the last probe (the Liebig limits as in C15e: share of living cells short of carbon / G / trace / free g or t / battery):

| scene | seed | t | alive | limited C / G / trace / g,t / battery | integrity | jobs (undecided/light/breathe/ferment/gradient/build/predator) | ready: battery / body / both | mud's share |
|---|---|---|---|---|---|---|---|---|
| default | 3 | 20 min | 563 | 55 / 0 / 8 / 0 / 13 % | 0.91 | 169/22/361/0/1/4/6 | 139 / 206 / 21 | 84 % |
| default | 7 | 20 min | 465 | 56 / 0 / 12 / 0 / 17 % | 0.83 | 136/66/156/8/0/7/92 | 103 / 192 / 14 | 81 % |
| colonies (wild) | 3 | 20 min | 182 | 54 / 0 / 7 / 0 / 7 % | 0.82 | 49/14/117/0/0/0/2 | 25 / 66 / 2 | 99 % |
| Sunlit shallows | 3 | 10 min | 1678 | 76 / 2 / 14 / 0 / 8 % | 0.74 | 626/363/553/83/1/12/40 | 475 / 494 / 33 | 74 % |
| oxygen, spotlight | 3 | 10 min | 109 | 36 / 0 / 44 / 0 / 12 % | 0.90 | 57/17/32/0/0/0/3 | 13 / 59 / 1 | 82 % |

At 20 minutes, as in C15e, the battery-rich cells lack a full body (of 103-139 with the battery, 14-21 also have the body).

THE GOAL, plainly:

- Default scene at 10 minutes: seed 3 reaches HALF of `?carbon=0` (428 cells, 52 %; main 205), seed 7 does not (243, 31 %; main 272). At
  20 minutes 563 and 465 (46 % and 41 %; main 514 and 677). The fixes move the crash later and make the walls cheap, but the colony still
  sits near 180-250 cells from 3 to 8 minutes; whether it climbs early (seed 3) or late (seed 7) is a matter of the seed. NOT MET for
  both seeds.
- Wild colonies at 20 minutes: seed 3 ALIVE (182 cells, one colony at the top of the dish: `colonies-s3-20min_neon.jpg`), seed 7 DEAD
  (1 cell at 13 minutes; C15e: dead at 12). NOT MET. Both lose their cells in the same way: from about 4 minutes the dish fills with
  free ions (free g 1300-1900, free t 800-900: the colonies' own light splits water and they spill what they cannot use), every cell
  shrinks (osmosis, C12e: 260 of 267 shrunk), the midday heat comes in waves (24 k -> 90-130 k), oxygen spoils the soap faster than the
  cells can rebuild it for want of carbon (57-63 % short of carbon), and bursts and age deaths outrun the births.
- Oxygen spotlight dish at 10 minutes: 109 cells against C15d's 120 and C15e's 28-48 (and 228 on main, 144 with (n) off, all seed 3):
  close to C15d, a little under it; the runs of this one seed spread too widely to call it better or worse. The whole dish lit: 186
  against C15d's 243 and C15e's 300. NOT clearly met.
- Sunlit shallows: 1678 cells at 10 minutes against 1120 on main and 1195 in C15e (28 % of `?carbon=0`'s 5933): closer, still far.
- Fresh-load worlds (below): at 2 minutes the fixes keep more cells in 8 of the 9 worlds; at 4 minutes 5 of 9 are higher, 4 lower,
  all within the runs' own noise: at least as lively, a little gentler in the crash.

THE FRESH-LOAD WORLDS (a link `?terrain=<kind>&seed=3`, as a bare link opens; cells at 30 s / 2 / 4 min; desktop 1280 x 800, phone
390 x 844; `fl-main.json` from the export of main, `fl-fix.json`):

Desktop (1280 x 800):
| world | seed | main d5076f5 | C15f |
|---|---|---|---|
| delta | 3 | 355 / 379 / 919 | 354 / 379 / 816 |
| islands | 3 | 862 / 459 / 758 | 860 / 530 / 924 |
| sieve | 3 | 912 / 555 / 740 | 914 / 624 / 664 |
| thicket | 3 | 796 / 351 / 446 | 795 / 413 / 482 |
| forest | 3 | 782 / 389 / 500 | 784 / 449 / 519 |

Phone (390 x 844):
| world | seed | main d5076f5 | C15f |
|---|---|---|---|
| delta | 3 | 219 / 248 / 431 | 223 / 239 / 399 |
| islands | 3 | 438 / 352 / 363 | 435 / 366 / 447 |
| thicket | 3 | 401 / 251 / 298 | 399 / 278 / 293 |
| forest | 3 | 430 / 248 / 302 | 419 / 308 / 291 |

What it looks like (`experiments/keep/c15f/`):

- DEFAULT SCENE at 20 minutes (`default-s3-20min_neon.jpg`): one round colony in the spotlight, mostly hot pink BREATHERS with lime light
  eaters among them, amber mud flecks of the dead founders on its left, the seep's yellow blob inside. Close up (`default-s3-20min_zoom_memb.jpg`):
  spindles and polygons with solid or dotted neon rims, a green battery core in most, orange granules, red triangles of engines; in the
  harmonic view (`default-s7-20min_zoom_memb_harmonic.jpg`) a green honeycomb of closed rims, orange striations in the stretched cells,
  gold granules, violet battery glow, and a few cells with thick orange-red wall rims.
- At 10 minutes against main at the same seed (`default-s3-10min_neon.jpg`, `default-s3-10min_neon_main.jpg`): twice the colony.
- WILD COLONIES (`colonies-s3-5min_neon.jpg`, `colonies-s3-20min_neon.jpg`): at 5 minutes five colonies round their springs; at 20 minutes
  one colony of breathers and light eaters at the top, the four other springs in bare brown mud patches, and the whole dish speckled with
  sky-blue and gold mineral sparks: the free-ion haze that shrinks every cell.
- SUNLIT SHALLOWS (`shallows-s3-10min_neon.jpg`): small mixed clusters over the whole dish, denser than C15e's.

### Checks

- BOOKS: carbon, atoms and charge rounding 0 at every probe of every C15f run (crash, A/B, watch, fresh-load worlds, checks); the energy
  rounding at its usual noise (at most 0.11 of millions in).
- `?carbon=0`: every fix sits behind the carbon switch (the CBF bits are read only with carbon on); the crash run with `?carbon=0`
  behaves as before (deeper than with carbon).
- SWITCHES OFF = MAIN: all four off (`?cbhydfloor=0&cbwallcut=0&cboilheld=0&cbspoilkeep=0`) is main's code path; the crash run "main" used
  exactly that and matched main's own runs (513 cells at 2 minutes against 527 in the export's 20-minute run, same seed).
- SNAPSHOTS: a C15e snapshot (`c15e-w-default_s7` at 20 minutes) loads "exact" with the four fixes off as it ran (a note says so,
  `src/snapshot.js`) and runs on 30 s with carbon, atoms and charge 0 (`snapcheck.json`).
- FIREFOX (headed, the default scene, 40 s, `firefox.json`): runs, no console error, books 0 (`firefox-default-s3-t40.jpg`); a first
  try ran out of GPU memory while nine other runs were open.
- PHONE SIZE (Chrome 390 x 844 at dpr 3, the thicket world, 30 s, `checks.json`): the world builds and runs, no console error
  (`phone-thicket-s3-t30.jpg`).
- SPEED: not measurable here. The default scene's first 60 s ran at x2.12 and x0.78 with the fixes and x2.73 on main, one after
  another, while the other worker's three runs shared the GPU (`speed.json`). The fixes add a few integer steps to builders that already
  ran (a per-side cap in the oil builder, a cut before the cross-link builder, a floor in digestion, another destination for spoiled
  pieces); the fixed dish keeps more cells alive in its first two minutes, which costs more per frame there.
- THE TOOLS: `tools/experiment.py` now waits out the safety net's late-start notice ("The page did not start", shown after 15 s of slow
  module loading and cleared by the page when its modules start) until the ready timeout, instead of failing the run: with ten pages on
  the GPU four runs had failed that way.

### Known issues and what remains

- THE GOAL IS NOT MET. Default scene: half of `?carbon=0` at 10 minutes in seed 3 (52 %), not in seed 7 (31 %); wild colonies: seed 3
  alive at 20 minutes, seed 7 dead; oxygen spot: near C15d, not clearly at or above it. What the fixes did: the founders' crash is
  shallower and later (834 against 513 cells at 2 minutes), the walls cost half, membranes keep their spoiled carbon, digestion no longer
  empties batteries; the shallows grew by half (1678 against 1120 on main); the fresh-load worlds keep more cells at 2 minutes.
- THE PLATEAU (3-8 minutes at 180-250 cells) is unchanged in size: carbon cells earn about half of `?carbon=0`'s per cell, from less
  pigment and enzymes that are short, both needing reduced carbon (a third of the cells short of carbon, a third of trace, at 5 minutes).
  The levers left are not recipe fixes: more reduced carbon per photon (a light eater's idle photons, 16-38 % of those it catches, could
  pay its builders' reductions instead of the battery: the same reaction, paid by light as an uphill engine is; it needs the photon count
  carried from the engines to the builders, which run first in the tick), or founders starting with a bilayer (booked in, as body,
  enzymes and pigment are).
- THE CRASH is mostly crawling (39 energy a second in the first 10 s), the same with `?carbon=0`: the crawl pays for the motor's force as
  if the cell moved freely, also inside the packed clump of 2000 founders; paying for the work actually done would be derived, but it
  changes `?carbon=0` too and needs its own step.
- THE WILD COLONIES die of their own success: a dish full of free ions (their light splits water and they spill what they cannot use)
  shrinks every cell by osmosis, the midday heat comes in waves, oxygen spoils the soap faster than carbon-short cells rebuild it. (q)
  slows it; nothing here stops it.
- One seed per comparison, on a GPU shared at x0.1-0.3: two runs of the same build differ by a quarter or more (C15e), the oxygen spot
  dish by a factor of two. The `?carbon=0` references are C15c's and C15d's runs (same code path, not rerun). The first A/B batch
  (10 minutes, three scenes) was stopped after 4 simulated minutes for GPU time; its partial runs were deleted.

### Files

- changed: `src/shaders/cell_carbon.wgsl` (`cb_gran_hyd` (n), `cb_make_cross` (o), `cb_bites` (q), the CBF bits), `src/shaders/cell_eat.wgsl`
  (the carbon lipid builder's oil cap (p); `cb_bites` gets the cell), `src/carboncells.js` (the switches `hydFloor`, `wallCut`, `oilHeld`,
  `spoilKeep`; the panel says where spoiled pieces go), `src/main.js` (the URL options), `src/snapshot.js` (older snapshots load with the
  fixes off), `tools/experiment.py` (the late-start notice)
- new: `experiments/conditions/c15f/` (`make.py`, `table.py`, the batch files), `experiments/keep/c15f/` (pictures)

## Step C15g: carbon life, round 4

C15f left the same goal unmet: the default open dish at half of `?carbon=0`'s cells at 10 minutes on both seeds (seed 3 made it, seed 7
did not), both wild-colony seeds alive at 20 minutes (seed 7 died), the oxygen spot dish no worse, the fresh-load worlds at least as lively.
Its diagnosis named three levers, all tried here, each derived from rules already in the game and each its own switch: (r) the light a cell
catches but cannot use pays its builders' reductions, (s) crawling is paid by the work it does, (t) founders start with a bilayer. This
step also reran the references on today's code (main c2e49a1, from an export of that commit, and `?carbon=0` on it), which C15f had taken
from older runs.

Words (as in C15d-C15f): a FUEL HAND is a carbon hand holding a giver (c-g, "reduced"); a BURNT HAND holds a taker (c-t). GRANULES = carbon
stored in a cell, MUD = dead carbon on the floor. The BILAYER is the soap skin (with oil between the soap tails), the WALL is outside it. The
battery's FLOOR is a quarter of the battery: uphill building is paid only from above it. A cell DIVIDES when its battery is 0.6 full AND its
body holds the carbon its size wants.

### The three levers (each a switch; `=0` gives C15f's behaviour)

- (r) IDLE PHOTONS PAY THE BUILDERS' REDUCTIONS (`?cbidlered=0`). A pigment catches more light than its harvest engine can use (past
  saturation, or with nothing to work on): those photons went straight to heat. Now, after the engines, a cell's idle photons run the
  table's own REDUCE on the cell's burnt hands (its ladder molecules and granules): g + [c-t] -> [c-g] + t, one photon per hand, the
  photon paying the 2.75 the bond stores (a visible-1 photon holds 2 of it, the battery the rest), the spark from the battery above the
  floor, the g from the stock's free g, at most an engine's top speed a tick, slowed by C12e's saturation like the REDUCE engine. This is
  the reduction the builders otherwise pay from the battery (C15c, C15e). Light paying an uphill reaction is the symmetry rule; light still
  never charges the battery (the photon's energy goes into the bond, the rest of it is heat). `cell_carbon.wgsl` `cb_idle_red`, fed with
  the idle photons of the table's harvest slots (`cell_eat.wgsl`) and the carbon slots (`cb_cell`).
- (s) CRAWLING PAID BY THE WORK IT DOES (`?crawlwork=0`). The crawl's price was `crawlCost` x the energy of crawling at the motor's free speed,
  whether the cell moved or not (a founder pushing inside the packed clump of 2000 paid as if it ran freely). Now it is `crawlCost` x the
  motor's force . the velocity the cell actually reaches this tick (after all forces; motion against the motor costs nothing): a cell that
  crawls freely pays exactly what it paid before, a cell held by its neighbours pays little. The same factor 0.012. This one acts with
  `?carbon=0` too (it is the cells' motion, not chemistry); the swim of S2's flagella keeps its old price. `cell_step.wgsl`.
- (t) FOUNDERS START WITH THEIR BILAYER (`?cbmembfound=x`, 1; 0 = none). As a founder already starts with its body, enzymes and pigment
  (booked in), it now starts with the soap of a whole bilayer for a typical founder's thin membrane at radius R, half soap1 and half soap2
  (the head gene's mean), no oil, no wall; booked as carbon in. Cells placed with the tools get the same. `cb_found_memb`, `src/app.js`.

Three follow-ups the numbers pointed to were built, measured and left OFF (switches kept): idle photons also DIGEST over-condensed granules
(`?cbidlehyd=1`: the table's HYDROLYZE on the granules' spare backbones, one photon a bond), split a water for a missing g (`?cbidlewater=1`:
two photons a hand, photosynthesis-like; built, not measured: the runs it was in were stopped for GPU time), and HUNGRY CELLS SMELL THE MUD
(`?cbsmellmud=1`: the corners smell the tar's carbons, weighed by the share of the body the cell lacks, as T1a's trace smell is weighed by
the lack of trace).

### What the measurements showed

Probes as in C15f (the flow ledger `moire.carbonCells.flow`, the Liebig census, READY, DISH, SPEND) plus STOCKS (free g, free t, water, burnt
and fuel hands in the live cells) and the new idle-photon counters (`flow.idleRed`, `idleOffer`, `idleLeft`, `idleRise`, `idlePaid`).

- THE SAME SEED DIFFERS BY A QUARTER OR MORE BETWEEN RUNS, again: every lever on, default scene, seed 3, three runs: 446, 325 and 560 cells at
  10 minutes; seed 7: 408 and 336 (and see the repeats below). The GPU's atomic adds land in a different order every run, and a colony
  is chaotic enough to amplify it. Every single-run difference below 25 % is noise; the per-lever A/B (one run each side) can only show
  direction hints.
- THE FOUNDERS' CRASH IS THE FIRST NIGHT. The day starts at 0.35 of a 240 s day, so the first midnight falls at 156 s. Crawling paid by its
  work (s) keeps the batteries fuller (1860 against 1407 at 30 s, crawling 11.5 a second against 15.1), and 1195 cells instead of 828 are
  alive at 2 minutes (seed 7: 1261 against 570). But the night comes anyway: at 3-4 minutes the dish holds 230-290 cells with or without
  it. The crash is delayed, not shallower. `?carbon=0` is changed the same way: 273 against 161 cells at 2 minutes, about the same at 10.
- THE FOUNDERS' BILAYER (t) works as built (membrane integrity 0.83 at 10 s instead of 0.02) but changes nothing in the crash (1223 against
  1195 at 2 minutes): the crash is energy, not skin. It adds about 300 carbons to the dish (a third of what it holds at 5 minutes).
- WHERE REDUCED CARBON GOES (flow ledger, default scene at 10 minutes, every lever on, four runs; fuel hands a minute): IN by grazing mud
  (130-150), taking up the ladder (50-90), the carbon engines' fixing (20-70) and now the idle photons (40-90, against 5-14 by the
  battery-paid builders); OUT with the dead into the mud (200-240: more than the grazing brings back), exhaled (57-95) and burnt by the
  oxidisers (8-135). Mud holds 72-76 % of all carbon. The cells are short of CARBON ITSELF, not of reduced carbon: half of them flag
  "short of carbon", and the battery-rich cells hold almost no granules at all.
- THE IDLE PHOTONS ARE PLENTY, THE BURNT HANDS ARE NOT: of 1250-1430 idle photons a minute (units) only 40-60 are used. Free g is there
  (no live cell without it); what runs out is something to reduce: 40 % of the cells hold no burnt hand at all.
- WHY A CARBON CELL DIVIDES SLOWLY: at 10 minutes its income per cell is now close to `?carbon=0`'s (0.106 against 0.122 energy a second in
  seed 3), but a birth needs BOTH a battery 0.6 full and a full body: of ~440 cells 77 have the battery, 202 the body, and 7-9 both.
  Births per cell run at 0.006-0.011 a second against 0.019-0.026 with `?carbon=0`.
- THE WILD COLONIES. Seed 3 crashes at each night (156, 396, 636, 876 s) and recovers each day; with the levers it is alive at 20 minutes
  (271 cells; main: dead by 20). Seed 7 dies of a PREDATOR TAKEOVER: the wild founders' engulfers become 636 of the 697 cells by 4 minutes
  (job census: predator), eat the light eaters (118 -> 4), and starve with nothing left to eat, leaving 4400 carbons of mud. In a carbon dish
  a meal is a whole body of carbon, the scarce thing, so engulfing pays most exactly where prey regrow slowest; with `?carbon=0` the
  predators also take half the dish (880 of 1876) but the prey keep up. Main c2e49a1 dies the same way (335 of 431 predators at 5 minutes).

### Each lever against its switch (default scene, 10 minutes, one run each side; `experiments/conditions/c15g/ab1.json`, `crash.json`)

| lever | cells at 2 min, seed 3 / 7: on / off | cells at 10 min, seed 3: on / off | seed 7: on / off | what it does in the ledgers |
|---|---|---|---|---|
| (r) idle photons `?cbidlered` | 1195 / 1191 (seed 3) | 446 / 390 | 408 / 342 | 40-90 hands reduced a minute by light (the builders' battery: 5-14); 3-6 % of the idle photons used |
| (s) crawl by work `?crawlwork` | 1195 / 798; 1261 / 570 | 446 / 405 | 408 / 404 | crawling 11.5 a second against 15.1 at 30 s; the crash delayed by about 30 s |
| (t) founders' bilayer `?cbmembfound` | 1195 / 1223 (seed 3) | 446 / 357 | 408 / 463 | integrity 0.83 against 0.02 at 10 s; +300 carbons booked in |
| every lever off (main's code path) | 828; 570 | (repeats below) | | |
| `?carbon=0` with (s) / without | 273 / 161 (seed 3) | 644 / 706 (main's run) | 651 / 629 | |

Read with the spread above: (r) is up in both seeds (+14 %, +19 %), (s) is the crash's fix but leaves 10 minutes where it was, (t) is
up in one seed and down in the other. All three stay on: none hurts in both seeds, and (r) and (s) do what they were built for. The
follow-ups: `?cbidlehyd=1` 445 against 446 (seed 3; idle digestion 13 bonds a minute), `?cbsmellmud=1` 420 against 446 (seed 3): off.

REPEATS (every lever on vs every lever off, the default scene at 10 minutes; `rep.json`, plus the watch and ab1 runs of the same settings):

| seed | every lever on: runs (5 min; 10 min) | mean at 10 | every lever off = main's path (the first is main c2e49a1 itself) | mean at 10 | `?carbon=0`: main's crawl, crawl by work | half of their mean |
|---|---|---|---|---|---|---|
| 3 | 262, 263, 358, 264; 446, 325, 560, 470 | 450 | 204, 199, 186; 438, 376, 149 | 321 | 706, 644 | 338 |
| 7 | 245, 205, 240, 249; 408, 336, 435, 353 | 383 | 204, 165, 184; 261, 347, 321 | 310 | 629, 651 | 320 |

So, together, the three levers add about 40 % (seed 3) and 24 % (seed 7) at 10 minutes, and the mean of four runs is 67 % and 60 % of
`?carbon=0` (70 % and 59 % of `?carbon=0` with the same crawl rule); 7 of the 8 single runs are at or above half (the lowest, 325 in seed 3,
is 48-50 %). At 5 minutes the levers give a little more in seed 3 and nothing in seed 7: the gain comes in the climb after the plateau.

### The watch (every C15g lever on; cells alive at 5 / 10 / 20 minutes; `watch.json`, table by `table.py watch w`)

| scene | seed | C15g | main c2e49a1 | `?carbon=0` (main c2e49a1) | C15g / `?carbon=0` at 10 min | main / `?carbon=0` at 10 min |
|---|---|---|---|---|---|---|
| default | 3 | 263 / 325 / 552 | 204 / 438 / 536 | 445 / 706 / 1151 | 46 % | 62 % |
| default | 7 | 205 / 336 / 534 | 204 / 261 / 587 | 357 / 629 / 858 | 53 % | 41 % |
| colonies (wild) | 3 | 1052 / 444 / 271 | 590 / 121 / dead | 2074 / 2832 / 2961 | 16 % | 4 % |
| colonies (wild) | 7 | 485 / 30 / dead | 431 / 29 / dead | 939 / 1876 / 2341 | 2 % | 2 % |
| Sunlit shallows | 3 | 1300 / 2140 / - | 772 / 1536 / - | 3452 / 5877 / - | 36 % | 26 % |
| oxygen, spotlight | 3 | 196 / 217 / - | 106 / 102 / - | 139 / 330 / - | 66 % | 31 % |
| oxygen, whole dish | 3 | 381 / 658 / - | 169 / 91 / - | 349 / 992 / - | 66 % | 9 % |

`?carbon=0` with lever (s) (the crawl by work also acts there): 644 and 651 at 10 minutes (seeds 3, 7). The `?carbon=0` numbers here are the
first ones run on today's code; C15f's references (C15c/C15d runs) were 831 and 796.

At the last probe (share of the living cells short of carbon / G / trace / free g or t / battery; READY: battery 0.6 full / full body / both):

| scene | seed | t | alive | limited C / G / trace / g,t / battery | integrity | ready: battery / body / both |
|---|---|---|---|---|---|---|
| default | 3 | 20 min | 551 | 58 / 0 / 2 / 0 / 16 % | 0.89 | 140 / 201 / 23 |
| default | 7 | 20 min | 534 | 52 / 0 / 4 / 0 / 11 % | 0.88 | 141 / 199 / 26 |
| colonies (wild) | 3 | 20 min | 271 | 61 / 0 / 5 / 0 / 8 % | 0.81 | 60 / 53 / 2 |
| Sunlit shallows | 3 | 10 min | 2140 | 70 / 2 / 20 / 0 / 13 % | 0.78 | 359 / 815 / 32 |
| oxygen, spotlight | 3 | 10 min | 217 | 29 / 0 / 35 / 0 / 13 % | 0.91 | 22 / 135 / 2 |
| oxygen, whole dish | 3 | 10 min | 658 | 46 / 3 / 37 / 0 / 21 % | 0.86 | 88 / 325 / 14 |

THE FRESH-LOAD WORLDS (a link `?terrain=<kind>&seed=3`; cells at 30 s / 2 / 4 min; `fl-main.json` from the export of main, `fl-w.json`):

Desktop (1280 x 800):
| world | seed | main c2e49a1 | C15g |
|---|---|---|---|
| delta | 3 | 346 / 374 / 787 | 381 / 754 / 1642 |
| islands | 3 | 861 / 530 / 719 | 870 / 971 / 1495 |
| sieve | 3 | 911 / 609 / 697 | 941 / 1157 / 1283 |
| thicket | 3 | 799 / 392 / 391 | 809 / 817 / 928 |
| forest | 3 | 783 / 459 / 537 | 793 / 882 / 1117 |
| delta | 12 | 400 / 519 / 1464 | 460 / 922 / 2196 |
| islands | 12 | 901 / 788 / 1323 | 925 / 1345 / 2111 |
| sieve | 12 | 957 / 723 / 930 | 981 / 1330 / 1749 |
| thicket | 12 | 790 / 534 / 855 | 812 / 1054 / 1517 |
| forest | 12 | 785 / 508 / 665 | 805 / 1074 / 1314 |

Phone (390 x 844):
| world | seed | main c2e49a1 | C15g |
|---|---|---|---|
| delta | 3 | 220 / 238 / 413 | 228 / 323 / 740 |
| islands | 3 | 441 / 384 / 419 | 459 / 474 / 712 |
| thicket | 3 | 398 / 281 / 339 | 431 / 385 / 528 |
| forest | 3 | 421 / 307 / 376 | 449 / 387 / 534 |

Every one of the 14 worlds holds more cells at 2 and 4 minutes, most 1.5-2 times as many: the toy worlds' founders are all photosynthesisers
spread over open water, so both the crawl by work (no crash at the start) and the idle photons act there. (Delta at 4 minutes, `fl-delta-s3-4min.jpg`
against `fl-delta-s3-4min_main.jpg`: every channel packed with lime light eaters and pink breathers, where main has a few clusters.)

THE GOAL, plainly:

- Default scene at 10 minutes, half of `?carbon=0` on both seeds: MET on the mean of four runs per seed (450 = 67 % and 383 = 60 % of
  `?carbon=0`'s 675 and 640; main's path 321 and 310), and in 7 of the 8 single runs (the eighth: 325 in seed 3, 48-50 %). The one-run
  watch alone reads 46 % and 53 %, which is why the repeats were run.
- Wild colonies alive at 20 minutes on both seeds: NOT MET. Seed 3 is alive (271 cells; main c2e49a1 dead by 20, C15f 182), seed 7 dies at
  about 13 minutes of a predator takeover (main: the same, at about 15).
- Oxygen spot dish no worse than now: MET (217 cells at 10 minutes against main's 102; whole dish 658 against 91), one run each.
- Fresh-load worlds at least as lively: MET, clearly (above).
- `?carbon=0` references rerun on today's code: done (706 / 629 at 10 minutes; with the crawl by work 644 / 651); main's colonies and
  whole-dish oxygen rerun: done (colonies both dead by 20; oxygen whole dish 169 / 91 at 5 / 10 minutes).

What it looks like (`experiments/keep/c15g/`):

- DEFAULT SCENE at 10 minutes (`default-s7-10min_neon.jpg`; main at the same seed `default-s7-10min_neon_main.jpg`): one colony half in the
  spotlight and spilling out of it to the left, hot pink breathers and lime light eaters mixed, the amber mud flecks of the dead founders on
  its left, the seep's yellow blob inside the light. Close up in the harmonic view (`default-s3-20min_zoom_memb_harmonic.jpg`): a green
  honeycomb of closed rims (the founders' bilayers and their daughters'), fine green cilia hairs on the free edges, orange striations in the
  stretched cells, gold granules, violet battery glow, a few thick orange-red wall rims.
- WILD COLONIES: seed 3 at 20 minutes (`colonies-s3-20min_neon.jpg`): one colony of light eaters at the top, the four other springs in bare
  brown mud. Seed 7 at 5 minutes (`colonies-s7-5min_neon_predators.jpg`): the whole dish speckled with small red-rimmed predators, a few
  lime light eaters left at the springs; five minutes later it is empty.
- SUNLIT SHALLOWS and the WHOLE-DISH OXYGEN dish at 10 minutes (`shallows-s3-10min_neon.jpg`, `oxy-full-s3-10min_neon.jpg`).

### Checks

- BOOKS: carbon, atoms and charge rounding 0 at every probe of every C15g run (crash, ab1, ab2, ab3, rep, watch, fresh-load worlds, checks);
  the energy rounding at its usual noise (at most about 0.1 of millions in).
- SWITCHES OFF = MAIN: `?cbidlered=0&crawlwork=0&cbmembfound=0` is main's code path (the ledger only grew by one block of counters): its
  founders' crash, 828 cells at 2 minutes, matches C15f's 835.
- `?carbon=0`: (r) and (t) sit behind the carbon switch; (s) acts with `?carbon=0` too, on purpose (273 against 161 cells at 2 minutes,
  644/651 against 706/629 at 10).
- SNAPSHOTS: a snapshot made on main c2e49a1 (the export, default scene seed 7 at 180 s) loads "exact" on C15g with the three levers off as
  it ran (`crawlWork false, idleRed false, membFound 0`; `src/snapshot.js`) and runs on 30 s with carbon, atoms and charge 0
  (`checks.json`, `c15g-snap-c15f`).
- FIREFOX (headed, the default scene, 40 s, `firefox.json`): runs, no console error, books 0.
- PHONE SIZE (Chrome 390 x 844 at dpr 3, the islands world, seed 3, 30 s): the world builds and runs, no console error, books 0
  (`phone-islands-s3-t30.jpg`).
- SPEED: the default scene (2000 founders), its first 60 s, one at a time while one page of another worker ran: every lever on x2.56 and
  x2.61, every lever off on the same tree (main's path) x2.79: the levers cost about 7 % there (the idle-photon pass on every pigmented
  cell, a dot product in the crawl). Main from its export ran x1.10 and x1.09: the export (served from a temp folder) is slower for reasons
  outside the code, so it is not the reference here.

### Known issues and what remains

- THE SPREAD between runs of one seed (325-560 cells at 10 minutes for the same settings) is as large as any lever's effect; the per-lever
  A/Bs here are one run a side. The repeats are the firmest numbers.
- THE PLATEAU is now set by CARBON ITSELF: half the cells short of carbon, mud holds three quarters of it, the dead put more fuel hands into
  the mud than grazing brings back, and a birth needs a full battery and a full body together (7-26 cells of 450-550 have both). Levers not
  built: carbon passed between kin (the kin channels carry fuels and trace, not the ladder); grazing the mud by EXOENZYMES (X1); a body
  partly of the burnt carbon the dish is full of.
- THE FOUNDERS' CRASH is the first night (156 s): (s) delays it, nothing here makes it shallower; the day's start (dayStart 0.35) is a
  scene choice, not chemistry.
- THE WILD COLONIES, seed 7: a predator takeover (engulfers 636 of 697 cells at 4 minutes) that empties the dish of prey; in a carbon dish a
  meal is a whole body of the scarce element. This is ecology, not a bookkeeping gap: what would stop it is prey regrowing faster (the
  plateau above) or refuges; worth showing the user before any rule is written against it.
- Unmeasured: `?cbidlewater=1` (built, its runs stopped for GPU time).
- The GPU was not free: another worker's runs (`experiments/conditions/n2/`) shared it from the middle of the step, and this step ran 5-7
  pages at once (x0.2-0.35 each).

### Files

- changed: `src/shaders/cell_step.wgsl` (the crawl's price, (s)), `src/shaders/cell_common.wgsl` (EAT_WORK), `src/cells.js` (the bit),
  `src/eat.js` (`crawlWork`), `src/shaders/cell_carbon.wgsl` (`cb_idle_red` (r) with its follow-ups, `cb_found_memb` (t), `cb_smell_mud`, the
  CBF bits, the EV4 counters), `src/shaders/cell_eat.wgsl` (the idle photons into `cb_cell`, the reset, the mud's smell), `src/shaders/heat_common.wgsl`
  and `src/heat.js` (ledger 47104 words: LG_CBC_EV4), `src/carbon.js` (LG_CBC.EV4), `src/carboncells.js` (the switches `idleRed`, `idleHyd`,
  `idleWater`, `smellMud`, `membFound`; EV4; the flow ledger's idle lines), `src/app.js` (placed cells get the bilayer), `src/main.js` (URL
  options), `src/snapshot.js` (older snapshots load with the levers off)
- new: `experiments/conditions/c15g/` (`make.py`, `table.py`, the batch files), `experiments/keep/c15g/` (pictures)

## Step G0: strong glue and stirred water

User, 2026-11-17: "yes! do both. Also, is the cells movement stirring the liquid too? if not, they should." Three parts, each
with its own switch (rules panel groups "Strong glue (step G0)" and "Stirred water (step G0)").

### (a) The glue's ceiling (`src/glue.js`, `cell_step.wgsl` daughter_genome, `cell_eat.wgsl` walls)

- The adhesion gene (`Bio.body.x`, the walls' overall stickiness a0) now lives on a LOG SCALE from 0.05 to 4 (it was 0..1). It is
  still stored as the value itself, so founders keep exactly the glue they had and old genomes and snapshots mean what they meant;
  a founder below 0.05 is lifted to it at its first birth. A birth's small step MULTIPLIES it (x e^(0.06 n), the same 6 % the old
  linear step was at 0.5, from the same random draw); its rare jump lands anywhere on the log scale.
- The gene network's glue output can lift the expressed glue to 4 at most. The wall pattern (C10) tops at max(1, a0), so for a0 up to
  1 every side is exactly as before.
- COST, derived from the walls' cost (C10/C11: a side wants linkPer x its paid glue in linkers, and upkeep x that per s from the
  battery; the first freeGlue 0.5 free): up to a0 = 1 unchanged; above it every unit costs a0 times as much (the adhesion molecules
  stack in layers on layers, each layer as dear as the first). So the cost of a side grows as a0 x the glue it holds: a0 = 2 costs
  4 x what a0 = 1 does for twice the hold, a0 = 4 costs 16 x. `?gluecost=0`: linear, as C10.
- Each side's effective adhesion is still 8 bits, now on a log code (a = 0.5 (17^e - 1), top 8 = gene 4 x a full maturity of 2):
  steps of 0.006 at 0 and 0.011 at 0.5 (the old linear code's were 0.012), coarse near the top.
- Very strong glue is numerically stable: the glue's pull only acts between 0.85 and 1.15 x the contact distance, so even at 8 a glued
  pair settles at about 0.86 x the contact distance (0.9 at glue 1); the steepest spring it makes (about 112 per s) is far below the
  step's limit (about 1500 per s at 60 ticks per s and damping 0.85). The honeycomb's corners only see the walls between centres, not
  the glue. Checked in the tissue lab with every cell at 4 and the wall pressing (below).

### (b) Junctions that break

- A side's JUNCTION FORMS when it presses a glued neighbour (pull above the base loss every pair pays) closer than the contact distance
  R0, and stays formed while that side keeps touching one (`Cell.kind`, the fates' old word: bits 0..5 torn, 8..13 formed).
- Its BREAKING STRENGTH is the glue's peak pull: (the smaller of the two sides' glue, which already carries the junction's maturity
  factor, x the keys' likeness - the base loss) x adhesion x R x stiffness. The pull is largest at R0 and only weakens beyond (it fades
  to 0 at the reach, 1.15 R0), so a pair pulled past R0 x 1.05 is held by less than whatever pulls it apart: crawling, the water's
  drag, the press and the squeeze, a predator pulling its prey free (P1), a crowd pushing from divisions. Then the junction TEARS. Both
  cells see the same distance; only a pair moving apart tears (an approaching neighbour never does).
- A TORN side holds no glue (its neighbours read the bit from the lean copy; the eat pass asks and pays nothing for it), its junction's
  maturity is gone, and it HEALS at random, on average after 4 s (`?heal=`), then glues and matures again. No integrity cost (the
  junction tears, not the membrane). Needs the patterned walls (per side).
- Look: a torn side's neon tube frays into short hot dashes (harmonic: the green rim broken) until it heals.
- Census (`Stats.g0`): tears and heals (cumulative), the gene's geometric mean and spread, cells above 1, formed junctions, their mean
  strength and load (the pull they carry less the contact's push, as a share of their strength: negative = pressed together), torn
  sides. Panel line GLUE; samples `glue.*`.
- NEUTRAL CONTROL `?gluenull=1`: the gene drifts as on, every effect (pull, pattern, cost) at the FOUNDER's value (`Bio.rec.z`, a spare
  word: stamped when a founder is made, inherited unchanged).

### (c) Cells stir the water (`src/stir.js`, `src/shaders/stir.wgsl`)

Until now the currents were prescribed (N1: the medium's moire eddies and a gyre; D1's perfusion through-flow) and only dragged the
cells. Now:

- **The push.** Every tick each cell puts down its drag on the water: WET x (its driven velocity - the water's velocity there) x its
  footprint's share of a node's area, on a coarse STIR GRID (nodes 2 heat pixels, about one R, apart; fixed point, atomic adds into
  two blocks of the heat buffer, summed over the frame). It is the reaction of the drag the water puts on the cell (curDrift x u), so
  WET = curDrift (0.3) by default: action = reaction. MY CHOICE for crawlers: the motor's traction pushes on the floor and is not
  counted, but the body still moves through the water, so a crawling cell drags the water by the wet share of its drag; a cell that
  drifts with the water drags nothing; the heat's random kicks (incoherent) are left out. So a colony stirs where its cells move
  together, not where they jiggle.
- **The flow** (once per frame, before the water's surface pass): the curl of the frame's mean push x the GAIN (4) is the vorticity it
  makes; the vorticity relaxes toward it with VISCOSITY (reach 2 R) and DECAY (fades in 3 s), an implicit step solved by 8 Jacobi
  passes; then the stream function, (lap - kappa^2) psi = -omega (a weak screening over 12 R: the dish floor's friction on a thin film),
  16 Jacobi passes warm-started from the frame before; psi = 0 on the dish's rim (no flow through the wall; free slip along it). A
  uniform push gives a uniform flow u = G x the push, so a crowd moving together at v drags the water at about G wet v / (1 + G wet),
  half its speed.
- **Coupling.** The stirred psi is ADDED to the prescribed psi at the heat pixels' corners (`water.wgsl`), so the substances' transport
  (`matter.wgsl` spread, unchanged) stays divergence-free, flux-form and exact, and every cell drifts with the sum.
- **Energy.** The water holds no energy of its own in the books (it is slow and syrupy: no inertia worth counting). The cells' work
  against it stays drag heat, as before; what the STIRRED water's push does on a cell (its share of the forces' work) is taken from
  the heat under that cell (the work in less it, the heat less it, the same whole counts), so the stirred flow's work comes out of the
  heat the stirring cells' drag made, and braking a cell gives heat back. `?stirsplit=0` books it as work in, like the prescribed
  currents.
- **Look.** In the machinery view the stirred flow's own streamlines are drawn in pink over the prescribed currents' teal ones, spaced
  by its own range (it is much weaker); panel line WATER adds "stirred x R/s (max y)".
- **Mask-ready (for G0b).** A solid mask on the stir grid (all fluid today): psi is HELD on solid nodes (an island keeps its value, the
  rim is 0), the curl and vorticity 0 there. G0b needs: paint the mask from the substrate's solid pixels (downsampled to the stir grid),
  the cells' contact push from it, the matter's flux 0 at solid faces; and for a PRESSURE-DRIVEN perfusion, the through-flow as
  boundary values instead of the prescribed profile: psi = 0 on one side wall and psi = Q (the flux) on the other, the obstacle islands'
  psi each set by zero net pressure round it (iterated from the circulation), and the through-flow then threads round the pillars by
  itself. Today's solver relaxes vorticity and psi but has no no-slip walls (a no-slip wall needs the wall vorticity or a biharmonic
  solve; the screening and the viscous reach keep the flow near walls gentle).
- Switches and knobs: `?stir=0`, `?stirsplit=0`, `?stirgain=`, `?stirwet=`, `?stirreach=`, `?stirfade=`, `?stirscreen=`; live in
  `moire.stir.params` (also `cell`, `iters`, `psiIters`, `lines`).

### Old snapshots

A snapshot saved before G0 loads with the glue capped at 1, no tearing, no glue cost above 1 and no stirring (as it ran; the notes say
so). The stir state is not saved (a reload starts from still stirred water and refills within seconds). The junction word (torn,
formed) is saved with the cells.

### What it looks like (pictures: `experiments/keep/g0/`, seed 3, at 300 s unless said)

- **Stirred water** (machinery view: `*-dish-streamlines.jpg`): pink streamlines over the teal prescribed ones. A growing colony wraps
  itself in one or two big loops of stirred water (the default scene: a pink ring round the whole colony), with small curls along its
  ragged rim where cells crawl in and out; in Fronts each cluster sits in its own swirl and the swirls travel with the clusters
  (`fronts-glue4-t240-streamlines.jpg`); in the Chip the stirring sits at the front of the tissue regrowing from the inlet. The stirred
  flow is slower than the prescribed currents (0.35 to 0.6 R/s): mean 0.03 to 0.04 R/s in the default scene, 0.1 to 0.19 R/s in dense
  Fronts, Chip and colony dishes, the fastest 0.4 to 0.9 R/s. No "bacterial turbulence" (many small vortices inside dense tissue):
  crawling headings are uncorrelated, and inside a packed tissue the cells move with each other, so their pushes cancel.
- **Torn junctions** (`default-s3-tear-neon-x8.jpg`, `-harm-x8.jpg`, x8 on a cell with a torn side): a snapped hot-coral tube with a
  dark break in its middle (harmonic: a gap in the green rim). A few in every field of view of a dense tissue; subtle among the self
  marker's stripes at that zoom.
- **Strong glue by hand** (`lab-glue4-pressed-t180.jpg`, `fronts-glue4-t240-streamlines.jpg`): the lab's 60 clones at gene 4 stay one
  cluster through the press; nothing jumps or explodes.
- The default colony, Fronts, Chip and colonies (`*-dish-neon.jpg`, `*-dish-harm.jpg`) look as before at this scale: the tearing makes
  the default colony's rim a little more ragged at a minute, not visibly different at three.

### Results (quick runs; the user: not valid until more changes land; EXPERIMENTS.md "Strong glue and stirred water")

- **Glue on against its neutral control**, 2 seeds, default scene and Fronts 20 min, Chip and colonies 10 min: NO consistent
  difference (on above null in 3 of 8, below in 2, alike in 3). The gene now does wander far above the old ceiling (half the cells
  above 1 in some dishes, on and null alike), swinging with whichever lineage wins. The glue junctions actually hold stays small (0.15 to
  0.35 above the base loss, on and null alike): most of what a strong gene asks above the free 0.5 is not paid for, so strong genes mostly
  cost.
- **Tears**: 0.02 to 0.1 per cell per s (default 4 to 90 per s, dense Fronts and Chip 300 to 1600); 5 to 15 % of touching sides torn at
  any moment.
- **Very strong glue is stable**: every cell set to 4 (tissue lab pressed by the wall; Fronts): no runaway speeds (fastest 1.5 R/s), no
  NaN, one cluster held; in Fronts the gene fell back to 2.95 within 300 s.

### Checked

- Books (`experiments/conditions/g0/check.json`, 400 s at MAX, seed 5, whole dish lit, perfusion on; every G0 switch off and on again,
  a squeeze x0.8 and a stretch x1.25, the press, a resize and back, a snapshot saved and loaded): atoms and charge rounding 0 at every
  sample; the energy rounding within -0.04..+0.003 (as with G0 off), blips at the samples right after the squeeze and the stretch (as
  before G0), the reload exact. The Fronts preset (press) and the Chip (perfusion) runs: atoms rounding 0 throughout.
- Firefox (headed): default scene, the GLUE and WATER lines filled, console clean. Phone (Chrome 390 x 844, dpr 3): works; the compact
  GLUE line wraps to two lines.

### Speed (headless Chrome, 1280 x 800, default scene, seed 3, MAX, two runs each, as F0's; GPU free of other runs)

| | 2000 neon | 2000 harmonic | 10 000 neon | 10 000 harmonic |
|---|---|---|---|---|
| before G0 (main 23c6d9c: F0, D1, G1 in; one run each, same session) | x6.70 | - | x1.19 | x1.19 |
| after G0, all on (two runs) | x6.41, x6.34 | x6.84, x6.89 | x1.11, x1.11 | x1.34, x1.29 |
| after G0, 10 000 neon: `?stir=0` / `?breaks=0` / both off | | | x1.19 / x1.13 / x1.17 | |
| F0's "before" (main 58d1963, before F0, D1, G1) | x6.46 | x6.83 | x1.37 | x1.59 |

G0 costs about 5 % at 2000 cells and 7 % at 10 000 (neon), almost all of it the stirring (the eight atomic adds per cell per tick of
its push, and its passes); the tearing costs nothing measurable. The harmonic numbers scatter more than the change (10 000 harmonic
before G0 x1.19 in one run, after x1.29 and x1.34). Against F0's "before" the 10 000-cell runs are ~20 % slower, but most of that came
with F0, D1 and G1 (the pre-G0 build at x1.19).

### Known issues

- The glue gene shows no selection yet (it hitch-hikes with lineages); strong glue's cost (x a0 per unit above 1) and short linkers keep
  the held glue small. Whether strong glue pays will need pressures that pull tissues apart more (G0b obstacles and shear, S1 shape,
  predators) and more seeds.
- Tearing is a geometric rule (past R0 x 1.05 while separating), the quasi-static form of load > strength; the census's "load" is the
  pull a junction carries less the contact's push as a share of its strength (mostly negative: packed tissue is pressed together).
- The stirred flow is free-slip at the dish's rim (psi = 0 there; no wall vorticity), quasi-steady with a fade, and its state is not
  saved in snapshots. A cell's own stirred water drags it a little too (a small self-push, paid from heat).
- The stirred streamlines are spaced by the flow's own range (read back every 2 s), so they flicker a little when the range changes.
- Torn sides need the patterned walls (per side); with `?walls=0` nothing tears.

## Step G0b: obstacles

User, 2026-11-17: "does it make sense to add obstacles ... walls, blocks, etc"; "maybe the microfluidics chip analogy is better". Walls,
blocks and pillars that cells cannot enter, matter does not cross and water flows round; painted with a tool, by the console, or by a
preset (`src/obstacles.js`, `src/shaders/obstacles_draw.wgsl`).

### Shapes and the mask

- Obstacles are kept as a list of SHAPES, in order: STROKES (a pen line with a width: walls, channels), RECTANGLES (blocks, corners
  rounded) and CIRCLES (pillars), each SOLID (stops cells, water and matter), POROUS (stops cells only: water and atoms pass, like a
  filter insert) or an ERASER (cuts a hole in what was painted before it: an opening, a crack). The shapes are what a snapshot saves and
  what the squeeze scales; the mask is made from them again.
- From the shapes the CPU works out two SIGNED DISTANCE FIELDS at the heat pixels' centres (CSS px, negative inside, kept to +-8 R):
  sdA (what stops cells: solid and porous) and sdS (what stops water and matter: solid). A pixel's KIND follows (0 water, 1 solid, 2
  porous, 3 the round dish's rim), and for every blocked pixel a WAY OUT (a step toward the nearest free pixel, from a breadth-first
  search; one for matter, one for cells). Painting redoes only the box round the new shape (plus 8 R).
- ROUND DISH (`?dish=round`, `?dish=WxH,round`, `?round=1`, the New culture dialog's "round", the Dish panel's "round dish"): the outside
  of the dish's inscribed circle (1 R in from its shorter side) is a solid RIM. Matter beside it is lost to the rim's sink, as at the
  square dish's edge; it is never erased.
- On the GPU: three blocks behind the water's in the heat buffer (the mask word, sdA, sdS) plus two for the solved through-flow (below):
  the water's blocks went from 5 to 10. Uploaded when something changes. With nothing painted every shader skips it all.

### What the mask does

- **Matter** (`matter.wgsl` spread): no flux across a face between a pixel and a SOLID one (porous pixels let matter through): both
  pixels of the edge drop it, so the counts stay exact. Matter INSIDE a solid pixel (painted over, dripped by a spring under a wall,
  put down by a cell's corner) is PUSHED OUT: each solid pixel gives everything it holds, every substep, to the neighbour its way out
  points to, so painted-over matter walks out to the nearest water, one pixel per substep, in whole counts. MY CHOICE: painting over
  matter is allowed (not forbidden); it is pushed out exactly. A spring painted over drips into the wall and its atoms come out at
  the wall's edge. The sea never tops up a solid pixel. The rim sink, the oases' burying and the outlet act only on water pixels.
- **Cells** (`cell_step.wgsl`): a CONTACT PUSH from the edge, a spring (14 per s, the dish wall's is 2) while the centre is nearer the
  edge than the cell's radius (booked as work, as the dish's wall); a HARD LIMIT: the centre never comes nearer than 0.45 x its radius
  (only the position is put back, at most half a radius a tick: no velocity changes, nothing booked); a cell deep inside (painted over)
  walks out along the way out. The honeycomb's CORNERS FLATTEN against the edge exactly as against a neighbour's wall (the corners
  facing it stop there and slide toward the tile's corners), so a tissue packed against a wall has a straight side there. New cultures
  and the add-cell tool never place a cell inside an obstacle.
- **Water** (`water.wgsl`, `stir.wgsl`): the prescribed moire EDDIES and GYRE fade smoothly to 0 within 4 R of a solid (MY CHOICE:
  masked, not solved round them, like the dish's own window). The cells' STIRRED flow is 0 on solid nodes of its grid (G0 held them;
  every island is now a stream line of it too). PERFUSION's through-flow is SOLVED round the obstacles (next).

### The through-flow: pressure-driven

The old through-flow was a prescribed channel profile. With obstacles it is now solved (`?obsflow=0`: the old profile):

- MY CHOICE of physics: a thin chip, depth-averaged (Hele-Shaw / Darcy): the water moves down the pressure gradient, u = -K grad p, and
  does not pile up, div u = 0. With u from a stream function psi, that is div((1/K) grad psi) = 0. Low Reynolds by construction: smooth
  flow, no eddies, no vortex streets.
- Boundary values: psi = 0 along one side wall and psi = Q along the other (Q = the pump's flux: the old mean speed x the channel's
  width, so a narrowed channel runs faster, as a syringe pump at a set flow rate); the inlet and outlet edges are open (the water crosses
  them straight); each obstacle ISLAND (a connected solid region) is a stream line whose value is set by zero net pressure round it (its
  psi = the weighted mean of its neighbours, iterated with the rest). An island joined to a side wall takes that wall's value; a wall
  joining both side walls BLOCKS the channel (no through-flow; the panel says so).
- NO-SLIP, approximately: K falls smoothly to 0.04 within 3 R of every wall and side wall (the slow layer a no-slip wall makes in a
  shallow channel), so the flow is fastest in the middle of each gap, still along the walls, plug-like in the open (wide) channel. Not
  a full Stokes solve: no recirculating eddies in a side chamber, just still water.
- Solved on the CPU (red-black over-relaxation, warm-started from the last solve, at most 4 ms a frame until it settles; the first
  solve up to 0.4 s), uploaded as psi at the heat pixels' corners and scaled by Q in `water.wgsl`, so the substances, the cells and the
  streamlines read it through the same psi block as before (transport divergence-free, flux form, exact). The Chip's mask (77 islands)
  settles in about 700 sweeps.
- The streamlines in the machinery view are drawn half a step off with obstacles (no line sits exactly on a still island's value).

### The tool, the console, the presets

- TOOL (the toolbar's wall-and-pillars button; its button again cycles the shape): WALL (a drag paints a wall, 2 R wide), BLOCK (a drag
  spans a rectangle, dashed preview), PILLAR (a tap places one, a drag a row, 2.5 R in radius), ERASE (a drag cuts through). The Dish
  panel's "obstacles" row: the shapes, porous on/off, thinner / thicker, undo, clear, round dish. Touch works the same (pointer events).
- Console (dish px): `moire.obstacles.line(x1, y1, x2, y2, w, kind)`, `.path([[x, y], ...], w, kind)`, `.rect(x, y, w, h, kind, r)`,
  `.circle(x, y, r, kind)`, `.pillars(x0, y0, x1, y1, r, gap, kind)` (a staggered array), `.erase(x1, y1, x2, y2, w)`, `.undo()`,
  `.clear()`, `.setRound(on)`, `await .measure()`; knobs in `.params`.
- PRESETS (a preset's `obstacles()` paints before the culture is seeded; `?presetwalls=0` leaves them out):
  - **Chip** (upgraded): the D1 channel (396 x 124 R, perfusion) with a staggered array of round pillars over its first third, a side
    chamber below the channel whose neck (8 R) leaves its water nearly still, and two blocks downstream. The lake's eddies and gyre are
    off here (a chip has none), so the through-flow's profile shows.
  - **Crevices** (new): a rock face fills the lower 42 % of the dish, cut by narrow branching cracks (2.6 R) ending in two small caves,
    boulders in the open water; stronger eddies and gyre in the open; mineral springs in the open and a slow vent at the rock's foot.
  - **Maze** (new): a fixed labyrinth of thin walls (corridors about 20 R), springs at three corners, the culture in the middle.
- Switches: `?obstacles=0` (the mask ignored), `?obsflow=0` (the old prescribed profile); rules: `moire.obstacles.params` (`on`, `flow`,
  `push`, `hard`, `flatten`, `slip`, `kmin`, `fade`, `solveMs`, `tube`, `glow`). Light: no shadows (not built).

### The look

Neon: a dark, cool fill (glass seen from above: what is under it is hidden) with a thin ICE-BLUE TUBE along every edge (a white-hot
core; the neon halo adds its tight glow). Porous parts: a lighter fill dotted with pores and a DASHED pale-aqua edge. Harmonic: a
near-black fill with a faint grey rim (as a glass interface shows in a multiphoton image; green stays the cells' membranes). Flat look:
a pale steel edge. The block tool's preview: a thin dashed outline.
### What it looks like (pictures: `experiments/keep/g0b/`)

- **Chip** (`chip-s3-t300-*.jpg`, `chip-s3-t300-pillars-x3.5-neon.jpg` / `-harm.jpg`, `chip-s*-t600-neon.jpg`): a long dark channel
  with a lattice of glassy ice-blue rings over its first third and a thin-walled chamber hanging off its floor. The tissue regrows from
  the inlet as a packed front and arrives at the pillars at about 5 minutes (harmonic: a green honeycomb meeting a lattice of grey
  circles); by 10 minutes it has threaded through, its leading edge ahead along the TOP of the channel, where the flow deflected over
  the chamber brings the medium first. Machinery view (`chip-streamlines-x2.5-machinery.jpg`): the streamlines squeeze between the
  pillars and arch up and over the chamber; none enter its neck.
- **Crevices** (`crevices-s3-t300-*.jpg`, `crevices-s7-t600-*.jpg`): the lower part of the dish a dark slab of rock under a straight
  ice-blue edge, cut by jagged cracks ending in two round caves, boulders in the open water. At 5 minutes the cracks are empty; at 10
  minutes cells have filed into them one by one, single chains following each crack's bends to its end. Against the rock face the
  cells' sides are flat (harmonic close-up `crevices-s3-t300-cracks-x3.5-harm.jpg`: green rims with straight bottoms on a grey line).
- **Maze** (`maze-s3-t300-*.jpg`): a dish-wide labyrinth of thin glowing walls; the culture fills its own dead ends, packed flat
  against the walls; oil and soap slicks at the corner springs.
- **Round dish** (`round-s3-t300-*.jpg`): a petri dish: a thin ice-blue circle, the dark corners outside it.
- **Fronts with blocks** (`fronts-blocks-s3-t*.jpg`): the press packs the tissue round the blocks like a crowd round stones.
- **The tool** (`tool-painted-default.jpg`): a wall, a block, a row of pillars and a porous wall (dashed edge) painted over the default
  colony; the cells are pushed out, the block's inside is empty. Phone (`phone-maze.jpg`): the Maze in portrait.

### Results (quick runs, 10 min, seeds 3 and 7; the user: not final; EXPERIMENTS.md "Obstacles")

- **Dead zones do not pile up matter, they starve.** In the perfused Chip the still places (9 % of the floor: the chamber, behind the
  blocks) hold 2 to 8 % of the open water's matter and no cells at 5 and 10 minutes: in a chip matter arrives with the flow, and still
  water only gets what spreads in.
- **Colonies pack against walls and file into cracks.** Within 2 R of the Chip's pillars and walls the cells are 1.4 to 1.5 x as dense
  as in the open at 10 minutes, the fuel 1.7 x; round the Fronts blocks 1.8 to 1.9 x. In Crevices the cracks fill only once the open
  water is full (40 to 48 cells at 10 minutes, half the open's density; 1 or 2 at 5 minutes).
- **Crevices are not refuges yet.** Through the founders' crash the cracks sheltered nobody (5 or 6 cells in them at 1 minute, 1 or 2
  at 5); their water is poor (matter 9 to 49 % of the open's: nothing drips there). Shelter from predators and shear is untested: few
  engulfers, and the strong glue's tearing comes from crowding, not from the currents.
- **The flow shows the obstacles**: it threads the pillar array and arches over the side chamber, and the regrowing front follows it
  (ahead where the flow brings the medium first). A front bending round the Fronts blocks with a shadow behind did not show in the
  pictures (300, 600 s).

### Checked

- Books (`experiments/conditions/g0b/check.json`, 420 s at MAX, seed 5, whole dish lit, perfusion on): obstacles painted over the
  culture and its springs (matter under them pushed out), a porous disc, an erase, an undo, the mask off and on, the solve off and on,
  a clear, a round dish with pillars, a squeeze x0.8 and a stretch x1.25, a resize and back, a snapshot saved and loaded: atoms and
  charge rounding 0 at every sample, energy rounding as before G0b (-0.03..+0.02, the usual blips right after the squeeze and the
  stretch), the reload exact, no cell inside a solid. All six quick runs: atoms and charge 0 throughout.
- Firefox (headed, Crevices): runs, console clean. Phone (Chrome 390 x 844): the tools wrap to two rows; the Maze in portrait.
- The tool in Chrome by pointer events (mouse, and one drag as touch).

### Speed (headless Chrome, 1280 x 800, default scene, seed 3, MAX; GPU SHARED: other workers' and the user's browsers ran on it)

| | 2000 neon | 2000 harmonic | 10 000 neon | 10 000 harmonic |
|---|---|---|---|---|
| G0 (GPU free, from its README) | x6.41, x6.34 | x6.84, x6.89 | x1.11, x1.11 | x1.34, x1.29 |
| G0b, nothing painted, quieter spell (`g0b-pair-*`, `g0b-free-*`) | x5.96, x6.17 | x6.63 | x1.11 | x0.63 (busy again) |
| G0b, a field of round pillars painted (104 at 2000 cells, 485 at 10 000; same spells) | x6.09, x6.17 | | x1.06 | |
| busy spell: G0b nothing painted / G0 (commit 53a13ba), run side by side | x1.37, x1.95 / x0.81, x1.44 | x0.73, x1.98 / x1.34, x2.3 | x0.27, x0.53 / x0.23, x0.68 | x0.33, x0.73 / x0.75, x0.41 |

With nothing painted every obstacle pass is skipped (the shaders test one offset), so G0b runs as G0 within the scatter of a shared
GPU (2000 neon x6.0..6.2 against G0's x6.3..6.4; 10 000 neon x1.11 both). A field of pillars costs nothing measurable at 2000 cells
(pairs run back to back: x6.09 / x6.17 painted against x5.96 / x6.17 not) and about 5 % at 10 000 (x1.06 against x1.11: four extra reads
per cell per tick for the push, five per pixel per substep for the matter's mask). The CPU flow solver runs only while perfusion flows
round obstacles and only until it settles (the Chip: about 700 sweeps, under a second). The busy spell's numbers swing by 2 to 3 x
between runs and say nothing about either build.

### Known issues

- The through-flow is depth-averaged (Darcy with a slow layer at the walls), not Stokes: no recirculating eddy in a cavity, and a wide
  channel's profile is plug-like (the old Chip's was a full Poiseuille arch; the Chip now has no lake eddies either).
- A wall joining both side walls blocks the perfusion (no through-flow; the panel says BLOCKED); a round dish with perfusion is always
  blocked.
- The eddies and the gyre are faded near solids, not solved round them; the stirred flow is 0 on solid nodes of its coarse grid (2 heat
  pixels), so near a wall it is a little rougher than the rest.
- Walls thinner than about 1 R: a cell pushed hard can in principle cross one (the hard limit puts it back on the nearer side); the
  tool's walls are 2 R by default. Painting a whole dish solid leaves matter nowhere to go (it stays where it is).
- A spring painted over drips into the wall and its atoms come out at the wall's edge; roaming oases may wander under a wall (the same).
- Light: no shadows. Squeeze and stretch scale the obstacles with the sample (walls thinner or thicker).
- Merge note for the carbon branch: carbon's own spread (carbon.wgsl) needs the same mask (no flux at solid faces, solid pixels pushing
  out along the mask word's bits 2-4: `MatterP.obs.x`).

## Step S1: cell shape

User, 2026-11-17, after harmonic-generation images of fibroblasts: "shape could also be fundamental now"; "single cell organisms have no
reason to form a static shape ... unless they collaborate more". Parts 1 and 2 of S1: a cell may grow LONG (a spindle), and its contacts
use its real shape. The fibroblast loop (cells laying down oriented fibres and crawling along them) comes later with X1's proteins
(`src/spindle.js`; shaders `cell_common.wgsl` "step S1", `cell_step.wgsl`, `cell_grn.wgsl`, `cell_eat.wgsl`).

### The shape

- An ELONGATION gene (Bio.relay.y): the natural log of the aspect (length over width) the cell asks for, 0 = round (the founders) up to
  ln 4 = a 4:1 spindle. Mutation nudges it by small steps (0.05 per birth x the mutation size) and rarely redraws it anywhere; wild
  founders (`?founders=wild`, group `shape`) draw it anywhere.
- It becomes a stretch along the cell's FRONT (C10/C11), added to the active stretch the honeycomb's rest shape follows (C6c). So the
  same elastic corners, the glue's turning and the division along the front carry the spindle's axis: a dividing spindle splits along
  its front into two halves end to end (the daughters a quarter of her core further apart than a round mother's).
- The outline keeps its SIX corners. A hexagon stretched 4:1 already reads as a spindle: two pointed poles and long straight flanks (or,
  with the long axis through a side's middle, a blunt rod). Every per-side thing (integrity, lipids, glue, junctions, side charges, pumps,
  neighbours, the field felt) stays as it was. The largest stretch rises from 0.5 to what the cell asks for (at most 0.5 ln 4, aspect 4);
  a round-gened cell keeps the old cap.
- The gene network's 18th output, SHAPE (gain Bio.relay.z, regulator relay.w), multiplies the gene (up to x4, as every output), so the
  same DNA can be long in one place and round in another. Only while the shape is on, and only while the network's outputs act.

### Contacts on the real shape: capsules

- Each cell's extent for contact is a CAPSULE, the usual body of rod-bacteria simulations: a core segment along its long axis with round
  ends, of the same area as its disc (pi rho^2 + 4 h rho = pi r^2). Its aspect is the OUTLINE's own (exp of twice the stretch worked out
  from the honeycomb's second moment), but never longer than the elongation the cell asks for: the long body is held by the cell's own
  frame (like a real cell's cytoskeleton), while squeezing only dents its soft outline, as before. (The first try took the outline alone:
  a cell squeezed a little became a short capsule, pushed its neighbours off its ends, its corners followed into the room, and within
  30 s every round-gened cell had run away to 2:1 with gaps between them. Now a round-gened cell is the old disc exactly.)
- Two cells touch where their core segments come closest (closest points of two segments; nearly parallel ones meet in the middle of their
  overlap, so the contact does not jump from end to end). Everything a contact did now happens there: the overlap spring, the glue, the
  junctions forming and tearing, the side that faces the other (the walls' adhesion, the pumps' neighbour across each side), crowding,
  the parent pick, the predators' hold, and the honeycomb's shared wall (the power line between the two closest points, so long cells
  share straight walls with their neighbours too). The fields (A, B, A', the dipoles) still act between centres.
- LINE CONTACTS: two rods lying side by side touch along a length, not at a point, so their spring and their glue are x (1 + that length
  / the contact distance) (the overlap of one core's projection on the other, x cos^2 of their angle: 1 for crossed rods and for ends).
  Without it a pressed bundle crushed its middle cells into thin slivers (one point spring per pair, half the contact distance of discs).
- TORQUES: a contact sits off a long cell's centre, so its push and its glue TURN the cell: torque = lever arm x force, turning rate =
  torque / the capsule's rotational drag (its second moment of area per area: r^2 / 2 for a disc, the same drag C11's glue turning uses;
  the motion has velocity = force, so this is the matching rotation), at most 3 rad/s. The body turns: outline, front and stretch together.
  Rods pressed side by side line up (nematic order). The obstacles (G0b) and the dish's soft wall push at the capsule's middle and both
  ends (weights 1/2, 1/4, 1/4), so a spindle pressed against a wall lies down along it; the water drags it along its whole length (two
  Gauss points at +-h/sqrt 3), so shear and eddies turn it too. Turning is not booked as energy (as C11's).
- The neighbour grid's cell grows to the longest contact two of the longest cells can make (2 (h + 1.45 rho) at 4:1 = 3.9 R; field A's
  3.6 R set it before). The grid and every pass see it automatically; `?aspmax=` lowers the top (and the grid with it).

### Payoffs (derived, no bonus)

- EXCHANGE by perimeter: what crosses the membrane per s (passive exchange, ions, fusion and grazing through the free sides) x the real
  perimeter over a regular hexagon's of the same area. A spindle at 2.4:1 trades about 25 % faster for its volume, at 2.8:1 about 40 % (the census's perimeter factor).
- ENGULFING must wrap the prey's LENGTH: a predator shorter than its prey's long axis cannot close round it, whatever its area (on top of
  P1's area ratio). Filaments are safe from small grazers.
- SENSING over the real outline: the membrane integrals (field A, the partner, the gates) already ran along the real six sides (C6c); a
  spindle feels the field's gradient along its length, and its strained lattice projects a squeezed field (a stretched cell's lattice
  squeezes the other way, the old k = F^-1 k0 rule, now up to 4:1).
- FLOW: shear turns long cells (above); the drag on the water (G0's stirring) is by the footprint, which keeps its area.

### Switches and knobs (rules panel group "Cell shape (step S1)"; `moire.spindle.params`)

`?shape=0` today's round contacts and shapes exactly (the gene never mutates, the 18th output does not exist, every pass as before);
`?shapenull=1` the elongation gene's NEUTRAL CONTROL (it drifts as on, every cell asks to be round); `?shapegene=0` (only passive shapes),
`?shapegrn=0`, `?shapetorque=0`, `?shapeexch=0`, `?shapewrap=0` one part off; `?aspmax=` the longest aspect (1.2..4, default 4);
`?shapeturn=` x the derived turning. Lab: `?genes=elongation:1.2` (every cell asks e^1.2 = 3.3:1), `moire.genome.setAll({elongation:
1.1})`; the gene network's output `shape` in `moire.tissues` designs; `grnShapeGain`, `grnShapeReg` by name. Old snapshots load with the
shape off (as they ran).

### Census (the SHAPE panel line; `moire.sample()`'s `shape.*`)

Aspect (as the outlines have it) geometric mean and spread, the share longer than 2:1, the long axis in R, the NEMATIC ORDER of touching
pairs both longer than 1.5:1 (the mean of cos 2 x the angle between their axes: 0 random, 1 all parallel), the gene (mean of its ln) and
as asked, the turning rate and the share turned, the perimeter factor, prey a predator could have wrapped but for its length.

### The look

- NEON: spindles are long thin neon tubes with pointed poles (or blunt rods), their dark insides and parts squeezed along with them (the
  battery core an elongated oval). A dish of them reads like a sparse fibroblast culture: streams and whorls of parallel spindles, small
  dark gaps where neighbours' angles disagree (rods do not tile like hexagons). Round-gened cells keep the packed honeycomb.
- HARMONIC: green rims round each spindle, an orange fibrous streak along its length (the existing "stretched cell" streaks, now strong):
  close to the user's fibroblast pictures (`experiments/keep/s1/lab-spindles-t240-x2.5-harm.jpg`, `default-wild-s3-t300-x3.5-harm.jpg`).
- No new view or tint (the SHAPE line and the outlines say enough).

### What it looks like (pictures: `experiments/keep/s1/`)

- `lab-spindles-t240-x2.5-neon.jpg` / `-harm.jpg`: the tissue lab, 150 clones asking 3.3:1: a raft whose middle became one stream of
  parallel spindles (a short palisade), whorls round it. `lab-spindles-t180-x3-neon-whorls.jpg`: the same at 180 s, patches swirling.
- `default-wild-s3-t300-*`: the default scene with the founders' elongation drawn at random: a mix of rounded hexagons and spindles of
  every length; the harmonic zoom is the fibroblast-like one.
- `default-all-3to1-s3-t300-*`: every cell asked 3:1 at the start; by 300 s mutation had spread the lengths again.
- `colonies-wild-s3-t300-*`: five wild colonies: a dish-wide mesh of spindles.
- `chip-wild-s3-t300-*`, `chip-wild-s3-t600-neon.jpg`: the Chip: spindles behind a front of rounder cells at the pillars.
- `predators-wild-s3-t600-neon.jpg` against `predators-wild-null-s3-t600-neon.jpg`: with 20 predators dropped, spindles against the
  null's round cells.
- `crevices-wild-s3-t300-*`, `default-shape-off-t30-neon.jpg` (`?shape=0`: the old honeycomb).

### Results (quick runs, 10 min, seeds 3 and 7; the user: not final; EXPERIMENTS.md "Cell shape")

- Founders with the elongation drawn at random, shape on against its neutral control: under PREDATORS (20 dropped at 2 min) the gene
  ended higher than the null in both seeds (ln aspect +0.21, +0.45; outlines 2.3-2.5:1), and the colonies' other defence (glue +
  armour, the prey's hold) stayed 2-4x lower than in the nulls, where the glued and walled survived: length may have replaced armour.
  In the CHIP higher too, less (+0.24, +0.10); in the plain dish no difference (+0.07, -0.16). The founders' crash alone moves the mean
  by about +-0.2, so: a hint under predators, not a result.
- Nematic order stays low in evolving dishes (0.17-0.32): mixtures of long and short cells at every angle. In the lab's clone raft 0.42,
  with a palisade-like stream in the middle; the torques matter little in a still raft (0.36 without), the packing aligns more.
- The first build ran away (round-gened cells long and gappy within 30 s), fixed by holding the capsule to the elongation asked for;
  the first lab raft crushed its middle cells into slivers, fixed by the line contacts.

### Checked

- Books (`experiments/conditions/s1/check.json`, 420 s at MAX, seed 5, whole dish lit): every cell asks 3:1, every S1 switch off and
  on at runtime (null, gene, network output, torques, exchange, wrap, the whole shape), the largest aspect 4 -> 2.5 -> 4, obstacles
  painted over the culture, a squeeze x0.8 and a stretch x1.25, a resize and back, a snapshot saved and loaded: atoms and charge
  rounding 0 at every sample; energy rounding -0.02..+0.03 with the usual blips at the samples right after the squeeze and the stretch
  (as in G0b's check); the reload exact; console clean. All twelve quick runs: atoms and charge 0 throughout.
- `?shape=0` is the old code path: every new term is guarded or multiplies by exactly 1 or adds exactly 0; the default scene with it
  is the old packed honeycomb (`default-shape-off-t30-neon.jpg`). With the shape on and founders round (gene 0) the contacts are the
  old discs and the stretch cap the old 0.5; what differs: the exchange x the perimeter factor (about 1.02 for an irregular honeycomb),
  the gene drifting up from 0 by mutation (a few hundredths of ln aspect in 10 minutes), the 18th output's mutation draws (the census
  at 30 s: aspect 1.15, nobody longer than 2:1).
- Firefox (headed, wild shape founders, 40 s, the shape switched off and on at runtime): runs, console clean. Phone (Chrome 390 x 844,
  dpr 3): the compact SHAPE line fits one line.

### Speed (headless Chrome, 1280 x 800, default scene, seed 3, MAX; GPU SHARED: another worker's two runs and my pictures ran on it)

The GPU was busy the whole time, so absolute numbers say nothing (2000 cells ran at x0.6-0.9 against G0b's x6.1 on a quiet GPU).
Side by side in the same spells: 2000 neon on x0.61, x0.64, x0.90 / off x0.59, x0.74, x0.93; every cell asking 3:1 x0.65; 10 000 neon on
x0.24 / off x0.22; 2000 harmonic on x0.59 / off x0.72; 10 000 harmonic on x0.21 / off x0.23. Within the scatter: S1 costs at most about
10 % here. Expected cost: the grid's cell grows from 3.6 R to 3.9 R (about 17 % more candidates in the 3 x 3 contact block, but field
B's wider block, which dominates the loop, is unchanged), and a capsule and closest-point test per candidate within reach (a cheap
distance test first). To be measured on a free GPU.

### Known issues

- Spindles leave small dark gaps between neighbours at different angles (the honeycomb's corners close a gap only up to 1.5 x their
  rest place); aligned streams pack tight.
- One contact point per pair (plus the line-contact stiffening): two long rods crossing in an X touch at one point only.
- The outline keeps 6 corners: at 4:1 the flanks are straight lines, the poles single corners (no rounded rod ends in the outline; the
  capsule is round-ended).
- Turning is not booked as energy (as C11's glue turning); a rod's drag along and across its axis is the same (no slender-body
  anisotropy), so swimmers do not glide along their axis yet (S2 flagella).
- Crawling direction is the old random heading, not the long axis: spindles do not crawl lengthwise.
- The fields still act between centres (a spindle emits from its centre; it SENSES along its real sides).
- Speed not measured on a free GPU.

## Step G2: gene duplication

BUILD QUEUE item 6c (2026-11-22): GENE DUPLICATION for engines and pumps. In real genomes most new genes start as an accidental COPY of an
old one: for a while the cell holds two of the same gene. Either both stay alike and the cell simply makes twice as much of that enzyme
("dosage"), or one copy keeps the old job while the other, freed from duty, drifts and now and then lands on a new job
("neofunctionalisation": the way whole families of related enzymes arose). Or the spare copy decays and is lost again. Here the same three
outcomes can happen to the cells' engines (step C6) and pumps (step C7); nothing says which is better: a copy costs what any engine or pump
costs, and selection decides. Code: `src/dup.js` (switches, knobs, counters, census, panel line), `dup_birth` in `cell_step.wgsl`, the
`DUP_*` / `FAM_*` helpers in `cell_common.wgsl`, the five-slot engine section in `cell_eat.wgsl`. Every piece has its switch (rules panel
group "Gene duplication (step G2)", URL options below).

### The silent slots

- ENGINES: the genome now has FIVE engine slots: the three of step C6 and two SILENT ones (genome words 156..159, `Bio.dx`: two codes and
  two rates, read like the old three). A silent slot (rate 0) does nothing, costs nothing and does not drift. Only a duplication fills one.
- PUMPS: the pump plumbing has two slots, and its requests travel to the neighbours packed two to a word, so a third pump slot would mean
  rebuilding that exchange. Instead a pump copy goes into the cell's EMPTY pump slot: most cells use one pump slot or none (founders: two
  thirds none, a third one), so most cells have a silent pump slot already. A cell whose two pump slots both work cannot copy a pump.
- FAMILIES: every working slot carries a FAMILY id (words 160..166, `Bio.df`, `Bio.dg.xyz`), like a gene's name in a gene tree. It is
  inherited, and a copy keeps its original's. A founder's slots are named after the founder (1 + 16 x founder + slot; pumps + 8); a slot
  that ordinary mutation starts from empty (the old C6 / C7 jumps still do) gets a fresh random id. So "the same family running two
  different reactions" means one ancestral gene that has branched. Word 167 counts the duplications in the cell's line since its founder.
- The genome grows from 156 to 168 floats (624 to 672 bytes a cell). Old genomes read 0 in the new words: silent slots, no family (named at
  their next birth, from their founder).

### What happens at a birth

All of it at the birth's copying (`daughter_genome` -> `dup_birth`), after the old mutation:

- DUPLICATION, with chance `rate` (0.02) x the birth's COPYING SCALE (key M x the fidelity gene's e^-F, plus hard light's extra: exactly the
  scale every copying error uses since step G1: careful lineages duplicate less, hard light makes more copies, key M off makes none). One WORKING slot
  is picked at random among all the cell's working engine and pump slots, and copied over the first silent slot of its kind: its reaction
  and pigment band (or its substance and direction), its RATE, its family (marked "copy") and, for an engine, the gene-network output it
  follows. So straight after a duplication the cell runs that reaction twice at the same rate: DOSAGE x 2, and pays UPKEEP x 2. With no
  silent slot of that kind left nothing happens (counted as "no room").
- DRIFT: from the next birth on a copy mutates like any slot: its rate by the same small steps, and now and then (at the chance one of the
  three old slots has) a jump to another reaction or another pigment band. A pump copy drifts by the pumps' ordinary jumps (another
  substance, the other direction, or empty). Meanwhile the ORIGINAL keeps the cell alive.
- DELETION, with chance `del` (0.02) x the same scale: one of the cell's copies (at random) is lost back to silence, so gene count is no
  one-way ratchet: copies that do nothing settle at a balance between copying and loss (the neutral control shows where), and selection
  shows as a difference from it.
- The old three engine slots and the pumps mutate exactly as before (the same random draws), so the old slots' story is unchanged.

### How a copy acts

- The eat pass runs five engine slots instead of three. Each copy's rate goes through the same C13 engine gate, the same T1b gene-network
  factor (the output of the slot it was copied from: a duplicated gene keeps its regulation), the same cofactor, pigment, saturation,
  battery and spark rules. Upkeep (T1b: only for what is expressed) follows the expressed rate, so a copy the network keeps silent costs
  nothing, and a copy running full speed costs as much as its original.
- A harvesting copy builds and wants pigment like its original (step N1) and shades the body from hard light like any hard pigment (C8).
- The job colour (step F0) counts the copies, so a cell whose copy has drifted into breathing can turn pink.
- Pump copies pump; their upkeep, cost and voltage as any pump's.

### The switches (rules panel "Gene duplication (step G2)"; URL)

- `?dup=0`: off. No duplications, no deletions, the silent slots stay silent. Exactly as before G2 (the extra slots are zero, every sum adds
  0, the old random draws are untouched; the families are still named but nothing reads them). Copies in a loaded genome have no effect.
- `?dupnull=1`: the NEUTRAL CONTROL. Duplications, drift and deletions happen exactly as when on, but the copies have NO effect: they run
  nothing, pump nothing, cost nothing, are not drawn and not in the job colour. The yardstick for "did selection keep the copies?".
- Knobs: `?duprate=` (0.02 a birth), `?dupdel=` (0.02 a birth), `?dupcensus=` (s between the census's read-backs, 15).
- Old snapshots (genomes of 156 words) load with duplication off, "as they ran" (the note says so).

### The census and the panel line

ENGINE COPIES (COPIES on a phone; ENGINES is step C6's strategies line): working engine slots per cell (the old ones plus filled copies; in the control also how many of them act), the share of cells
holding a COPY (engine, pump), each copy's FATE: DOSAGE (a relative of the same family in the cell runs the same reaction), NEW FUNCTION
(its family's other slot in the cell runs a different one), ALONE (its relatives are gone: the copy carries the family on its own); the
engine FAMILIES (with at least 3 working slots in the dish), how many have BRANCHED (2 or more reactions each run by at least 3 slots) and
how many run two reactions inside one cell; duplications and losses per s; the mean battery of cells with and without a copy. The overlay
adds counts, events per s, the biggest families with their reactions, and a series. `moire.dup.census`, `moire.dup.now()` (a fresh
read-back), `moire.sample()`'s `dup.*`. The cells zoo names a duplicate engine ("... (a duplicate)").

### The look

Engines are drawn as parts round the battery core (step C6: up, lower right, lower left). The two duplicate slots, while the copies act,
are two more parts in the gaps, UPPER RIGHT and UPPER LEFT, a little smaller (0.8 x): the same shape and colour code (a disc in its
pigment's band colour for a harvester, a diamond for a burner, a triangle for a swap, a square for a chain maker). A cell with dosage shows
two identical marks; one with a new function, two different ones. In the harmonic look the copies add violet granules at those places.
The zoo's portraits spread the parts evenly round the core. Pump copies show as pump notches, as any pump. In the neutral control the
copies are not drawn.

### What it looks like (pictures: `experiments/keep/g2/`, duplication x10 so copies are common, seed 3, 300 s)

- `default-dup0.2-s3-t300-x10-neon-crop.jpg`: the spotlight colony up close. Most cells carry four or five little lamps round their green
  battery core instead of two or three. Two identical red triangles side by side are dosage (the same engine twice); two different marks
  where there used to be one are a copy that found another job.
- `default-dup0.2-s3-t300-x5-neon.jpg`, `default-dup0.2-s3-t300-x5-harm.jpg` (round cells with five violet granules where they had
  three), `colonies-dup0.2-s3-t300-x5-neon.jpg` / `-harm.jpg` (the wild Colonies: pink breather spindles with three to five parts each).

### Results (quick runs; the user: not valid until more changes land; EXPERIMENTS.md "Gene duplication")

20 minutes, seeds 3 and 7, the default scene (spotlight), the Colonies preset (wild founders) and the default scene with the whole dish lit;
duplication on against its neutral control (and off for the first two). The GPU was shared throughout (x0.2 to x0.6). In plain words:

- **Working copies are kept more than inert ones: 6 of 6 pairs.** Copies per cell at 20 min ON / NULL: spotlight 1.81 / 1.21 and
  1.05 / 0.95, Colonies 0.61 / 0.32 and 0.90 / 0.44, lit 0.90 / 0.59 and 1.16 / 0.75 (the same order over the last 10 minutes). Not by
  more copying (the duplications made were equal or fewer ON): the copies that act are carried by the lineages that win. A consistent
  hint from two seeds per scene, not a result; hitch-hiking on a lineage that won for another reason cannot be told apart yet.
- **Dosage or new function? Dosage by numbers, new function by difference.** 60 .. 90 % of copies are still two of the same engine (most
  often the burner g + t -> gt and the visible-2 pigment splitting gt: the C12d self-burn loop at double strength; among pumps the trace IN
  pump). But copies that drifted into a different reaction next to their original are 2 .. 3 x as many ON as in the null in 5 of 6 pairs
  (e.g. 614 / 193, 632 / 215, 605 / 193), although drift is free in the null: some new jobs seem to pay their upkeep. They are a mixed bag
  (chain makers, fermenters, battery-paid crust crackers, other pigment bands); none takes over a dish.
- **Families branch either way.** Families running two or more reactions dish-wide: ON 3 .. 8, NULL 1 .. 7, OFF 2 .. 5: ordinary mutation
  already branches genes across cells; duplication adds two reactions of one family inside one cell. No clear difference in 20 minutes.
- **No cost, no visible gain** to the dish: cell counts on / null / off within the seeds' scatter, batteries of cells with and without
  copies alike (one pair lower with copies).
- The Oxygen preset died in the founders' crash before any copy (both seeds; known since C12e with photolysis off), so the whole-dish-lit
  scene stands in for it.

### Checked

- **Books** (`experiments/conditions/g2/check.json`, seed 5, the whole dish lit, 420 s at MAX, duplication 0.3 and loss 0.1 a birth, the
  null / off / on toggled at runtime, a resize with G (wild founders), key M off and on, turnover mode and back, a snapshot saved and loaded
  at 300 s with copies spread): atoms and charge rounding exactly 0 at every sample; the energy line's rounding within -0.002 .. +0.114
  (stepping up at the resize and new founders, flat after; G1's check -0.01 .. +0.05); the reload exact. Atoms and charge 0 in every act run.
- **Off is the old behaviour by construction**: with `?dup=0` the duplicate slots stay 0, every five-slot sum adds exactly 0.0 to the old
  three, the old slots' random draws and order are untouched (G2's draws use their own stream numbers, 230..247), and the family words are
  written but never read by the simulation. (A bit-for-bit replay is not possible: the GPU's atomics and MAX's frame pacing differ run to
  run.)
- **Old snapshots**: a snapshot saved on the branch's base commit (genomes of 156 words) loads exact, duplication off "as it ran", 60 s,
  no copies, atoms and charge 0.
- **Firefox** (headed, default scene, duplication 0.2): runs, no console messages. **Phone** (Chrome 390 x 844, dpr 3): the rules panel
  shows the group; the short line ("COPIES 5% · same 98% new 0% · fam 29 br 0 · +1.17 −0.05/s") fits one line.

### Speed

Not measurable here: the GPU was shared with another worker's three to five runs the whole time, and the same runs scattered x4
(headless Chrome, 1280 x 800, default scene, seed 3, MAX, neon; on = duplication on, off = `?dup=0`, which still runs the five-slot code
with two empty slots): 2000 cells on x0.64 / x0.88, off x0.77 / x3.16; 10 000 cells on x0.22 / x0.66, off x0.27 / x0.67
(`experiments/runs/g2-speed-*`). What G2 adds: 48 bytes more genome a cell (672 instead of 624), five instead of three passes of the eat
pass's engine loops (two exit at once while their slot is silent), and a few operations at births only. I expect a few per cent at most;
to be measured on a free GPU.

### Known issues

- Pumps have no new silent slot: a pump copy needs the cell's second pump slot empty (the pump exchange packs exactly two slots into the
  words the neighbours read). Cells running two pumps cannot copy a pump; a pump copy blocks the de novo start of a pump there, even in
  the null (where it does nothing), which the null control therefore carries too.
- Deletion only removes COPIES (the duplicate engine slots and pump copies); an original slot is lost only by the old C6 / C7 jumps. A copy
  that kept the old job while its original drifted away is still a "copy" and can be deleted.
- The census's "new function" counts a copy whose family member in the same cell runs another reaction, also when it is the ORIGINAL that
  drifted; "alone" copies have outlived their original.
- The strategies census (ENGINES line, C6) and the pumps' census (C7) count the old engine slots only / every pump slot, copies of the null
  included; the job colour, the parts, the upkeep and the eat pass count copies only while they act.
- The duplicate engine parts can touch the old ones at the largest part sizes (they sit 60 degrees apart).
- Old genomes' slots get their family at their next birth, from their founder: cells that never give birth stay unnamed (the census names
  them the same way).
- The carbon census (cells with a carbon engine) and the enzymes' census count copies only while they act, as the job colour; the C6
  strategies line still reads only the old three slots.

### Merged with carbon (2026-11-23)

`main` (carbon on by default, C15a-e; the toy front; the phone GPU fix) merged into this branch. Carbon had edited the same three-slot loops
of the eat pass that G2 widened to five, so its edits were redone on the five-slot version:
- Every slot reads its engine through `eng_at` (a carbon engine's made-up description: the table's `EatP.eng` holds only the old ones), so
  the gene network, pigment and harvest loops, the pigment build and the hard light dose see carbon engines in ANY slot, copies included.
- The carbon section (`cb_cell` in `cell_carbon.wgsl`) now takes the five slots' codes and expressed rates (`sc`, `sr`) and the photons per
  slot (`cbPh`, `cbPs`, arrays of 5) instead of the genome's three: a copy of a carbon engine (OXIDIZE, CONDENSE, REDUCE, HYDROLYZE) runs
  as its original, through the gene-network output its family follows. Tar grazing (OXIDIZE, HYDROLYZE slots) and the carbon census read
  the copies too (`cb_slot`), while the copies act.
- ENZYMES (C15c: an engine runs only as far as its enzymes): ONE enzyme pool per cell, as before, its want from the sum of all five slots'
  expressed rates. A copy is dosage, so it needs enzymes of its own (carbon + G) like any engine: the want grows by the copy's rate and the
  shared factor then scales every slot alike. With the copies off or in the neutral control their rate is 0, so they want nothing. The
  enzymes replace the T1b upkeep (`EP.upEng`) as on main: the five-slot upkeep line is skipped while enzymes are on.
- A copy's drift can land on a carbon engine (the mutation's `ENG_COUNT` already counts them); the census and panel name carbon copies
  (`src/dup.js` reads `ALL_ENGINES`).
- No word collides: G2's Bio words 156..167, Fields `g2` (word 144), EatP `g2` (word 480) and the ledger's LG_DIV rows 8..12 stay where they
  were; carbon keeps its own per-cell buffer (24 words), uniform (binding 12) and ledger blocks from 38400 (LEDGER_WORDS 46080). Old
  snapshots of 156-word genomes (main's carbon ones included) load through the `oldG2` widening with duplication off.

Checked (Chrome headless, `experiments/conditions/g2merge/`): books exact over 5 min at default seed 3 and `?terrain=delta&seed=7` (carbon,
atoms, charge rounding 0; energy rounding within ±0.04 of ~3.3 M heat in); `?carbon=0` runs (3 min, rounding 0); `?seed=3&duprate=0.2`
shows copies with carbon on (62 % of cells with an engine copy at 5 min, copies of the REDUCE engine among the families); carbon engines
moved by hand into copy slot 3 run (fix 0.29/s), stop under the neutral control (0) and run again when on (0.33/s). `?dup=0` against main
(`3e18afa`, run from an export of main; two runs each, default seed 3): cells at 2 min 510 / 521 vs main's 527 / 517, at 5 min 135 / 167
vs 153 / 169 (duplication on: 540 and 146). Headed Firefox loads it (`?seed=3&duprate=0.2`), and so does a phone-size Chrome (390x844: the
toy's one world, Open dish). The toy's habit choice holds: delta seed 7's 370 founders all carry REDUCE + OXIDIZE (photosynthesisers).

## Step S2: flagella and cilia

BUILD QUEUE item 6a4 (the user, 2026-11-17): motors as PARTS, the body-plus-parts plan: a FLAGELLUM (a swimmer's motor) and CILIA (short
beaters on free sides). Until now a cell moved only by crawling (its motor pushing on the dish's floor, its heading wandering slowly, the
smell steering it) and by drifting with the water. Code: `src/motors.js` (switches, knobs, census, the drawing), `src/shaders/motor_draw.wgsl`,
the "step S2" parts of `cell_common.wgsl` (genes, Cell words, census words, `motor_act`), `cell_step.wgsl` (forces, turning, the water,
the phase, mutation, census), `cell_eat.wgsl` + `cell_carbon.wgsl` (the motor proteins), `cell_grn.wgsl` (two more outputs).

### The flagellum

- One gene for its THRUST (Bio.mo.x, 0..1, x `swim` = 3 R/s; crawling is 0.6 R/s). It drives the cell along its FRONT (C10/S1: the
  body's own direction, inherited by daughters, the long axis of a spindle), x the battery's gate (as crawling), x the motor proteins'
  share (below).
- A SIGN gene (mo.y): > 0 the motor sits at the BACK (a PUSHER, as E. coli), < 0 in FRONT (a PULLER, as the alga Chlamydomonas). Both
  swim toward the front; the sign changes how they stir the water and how they look.
- FORCE-FREE: at low Reynolds number a swimmer pushes the water back as hard as its body drags it forward, so it stirs the water as a FORCE
  DIPOLE, not a single push. In the code: G0's stirred water already takes each cell's drag at its centre; a swimmer's motor now puts the
  opposite push on the stir grid `arm` = 1.5 R behind it (a pusher: the water is pushed OUT along its axis, drawn in at its sides) or in
  front (a puller: drawn IN along its axis). x `dipole` (1 = exactly force-free).
- IN THE WATER: a swimmer pushes on the water, not the floor, so it drifts with the water by more than a crawler: `swimDrift` = 0.7 of the
  way from curDrift (0.3) to wholly, by its thrust; and it turns with half the water's local vorticity (as a small body in a flow). Its
  drag share on the water grows the same way (action = reaction).
- TURNING from what exists, no new chemotaxis rule: the front STEERS toward the cell's crawling intention (the heading's slow random
  wander and the smell's pull up the fuel gradient: what a crawler already steers by), `steer` = 0.6 rad/s at full thrust; a motor set off
  the axis (the PLACEMENT gene mo.z, -1..1 x 90 degrees round the pole) turns the cell by the thrust's torque (r x F over the rotational
  drag, as S1's turning): curved runs and circles. The body turns (outline, front, stretch), through S1's turn.

### The cilia

- One gene for their BEAT (Bio.mo.w, 0..1). They beat on the FREE sides only: sides touching no neighbour (worked out in the neighbour
  loop each tick, written to Cell.motW for the drawing and the census).
- Each free side pushes the water along the surface, straight back along the front (the "effective stroke"), x (1 + cos phase) (the power
  stroke and the recovery); by reaction the cell goes the other way: a free cell with six beating sides swims at half of `ciliaPush` = 2
  R/s; a cell held in a tissue cannot go anywhere, so its push goes into the water: a ciliated edge PUMPS the water past the colony (the
  water carries the food: a shared good). A TILT gene (mc.y, -1..1 x 90 degrees) turns the stroke round the body: a tilted free cell
  spins.
- Each cell's beat has a PHASE (Bio.mc.z, state, inherited by daughters) running at `beatHz` = 1.5 Hz (each cell 0.9..1.1 x, from its
  seed, so without coupling they drift apart). The COUPLING gene (mc.x, -1..1) pulls it toward its touching ciliated neighbours' phases
  less a LAG: the time a beat's push takes to reach a neighbour downstream through the water, `lag` = 1 rad per R along the two cells'
  MEAN stroke (Kuramoto-like: d phase/dt = omega + K x mean sin(phase_j - phase_i - lag_ij), lag_ij = lag x (x_j - x_i) . (s_i + s_j)/2
  / R, so lag_ji = -lag_ij exactly). Its stable state is a TRAVELLING WAVE whose crests run against the stroke (as airway cilia's
  "metachronal" waves), wavelength 2 pi / lag ~ 6 R where neighbours' strokes agree; where they point different ways the mean stroke is
  short and the cells simply beat in step. Negative coupling pushes neighbours out of step. (First built with the lag along each cell's
  OWN stroke: neighbours with different fronts then each wanted the other ahead, and a lab sheet's edge stayed at the order random phases
  give; fixed during the look tests, below.)

### Genes, network, costs

- Founders: no motors (thrust and beat 0), a random sign, a placement within +-0.05, coupling and tilt 0, a random phase, so motors must
  evolve. WILD founders (`?founders=wild`, group `motors`): each gene over its whole range (thrust and beat half the time 0). Mutation
  nudges each gene at every birth (thrust and beat 0.03, sign 0.05, placement and tilt 0.03, coupling 0.04, x the copying scale of G1) and
  rarely redraws one anywhere (as one of mutate's 18 genes).
- The gene network's 19th and 20th outputs, FLAGELLUM and CILIA (gains Bio.mg.x, mg.z; regulators mg.y, mg.w), multiply the genes (up to
  x4, capped at 1 as acted), so the same DNA can grow cilia at a tissue's edge (the network senses contacts) and none inside.
- COST, from the battery (Cell.pay, as heat): the swim pays `swimCost` = 0.15 x crawlCost per unit of its work; the cilia an upkeep per
  beat, `ciliaUp` = 0.004 energy per s at beat 1 on six free sides. Why 0.15: at the crawl's own rate (1) a full flagellum, five times
  the crawl's speed and so 25 times its work, emptied every battery in a dish of swimmers within about 15 s (the smoke run,
  `experiments/runs/s2-smoke`); at 0.15 a full swimmer pays about 3.75 times a full-speed crawler, about half the upkeep of one engine at
  rate 1 (a judgement, not derived). The motors' work on the cell is booked as every force's; the stirred water's push on other cells
  comes out of the heat under them (G0), and the stirred flow fades away (into heat).
- BUILT IN CARBON: the motor proteins (flagellin's rotor, dynein in cilia) are ATPases: they turn the battery's energy into motion, which
  is catalysis. So their recipe is the ENZYME's (C15c: 4 carbons + 1 G, the heavy giver whose loose electron catalysis moves), in the same
  pool, worn and renewed the same way. A full flagellum wants `flagWant` = 2 units of expressed engine rate's enzymes (half a typical
  founder's engine set), full cilia on six free sides `ciliaWant` = 1.5 (x the share of free sides). The pool's share held (Cell.motE)
  drives the motors at the next tick: a cell short of G or carbon swims slower. The filament itself (structure, carbon alone) is not
  charged separately. Without carbon (`?carbon=0`) only the battery pays.

### Words and layout (for merges)

- Bio 168 -> 180 floats: mo (168..171: thrust, sign, placement, beat), mc (172..175: coupling, tilt, PHASE (state), spare), mg (176..179:
  the two outputs' gains and regulators). `BIO_MO` in genome.js, `BIO_S2` in motors.js.
- Cell 368 -> 376 bytes (92 -> 94 words): motE (92, the motor proteins' share, eat pass), motW (93: flagellum and cilia as acted, 8 bits
  each, the free sides in bits 16..21; the step). CellCore unchanged (the neighbours' fronts for the lag come from its wadh word, as C10's).
- Fields 592 -> 640 bytes: mo0..mo2 (words 148..159). EatP.g2.y..w (G2's spare words): the motor bits and the two wants.
- Stats 9472 -> 9600 bytes: s2 (32 words, S2S_*). GRN outputs 18 -> 20 while a motor is on (`GRN_NOUT_S2`).
- `cb_enzymes` takes the motors' want as a new argument.
- Snapshots from before S2 (cells 92 words, genomes 168) widen and load with flagella and cilia OFF.

### Switches

- `?flagella=0`, `?cilia=0` (both: exactly as before S2: the genes never mutate, nothing acts, the network keeps 18 outputs);
  `?flagellanull=1`, `?cilianull=1` the NEUTRAL controls (the genes drift as when on, nothing acts, nothing is paid).
- Parts: `?mogrn=0 ?mowater=0 ?modipole=0 ?mopump=0 ?mocouple=0 ?mosteer=0 ?motorque=0`; knobs `?swim= ?steer= ?arm= ?dipole=
  ?swimdrift= ?ciliapush= ?beathz= ?couple= ?lag= ?swimcost= ?ciliaup= ?flagwant= ?ciliawant= ?mocensus=`; `?modraw=0` not drawn.
- Rules panel group "Flagella and cilia (step S2)"; `moire.motors.params`, `moire.motors.look`.
- Lab genes (`?genes=`): flagellum, flagSign, flagPlace, cilia, ciliaCouple, ciliaTilt, ciliaPhase, grnFlagGain, grnFlagReg, grnCiliaGain,
  grnCiliaReg.

### Census

The MOTORS panel line: flagellum carriers (gene >= 0.1) and the gene's mean, swimmers and their speed, the pusher share; cilia carriers,
cells beating and on how many free sides, the local WAVE order (|mean of e^i(phi_j - phi_i - lag)| over touching beating neighbours: 1 a
perfect metachronal wave) and SYNC (the same without the lag). Mind the yardstick: with one or two neighbours even random phases score
0.6 .. 0.7 (two random phases give 2/pi); `?mocouple=0` shows the free-running value. `moire.motors.census` (every frame; also in
`moire.sample()` as `motors.*`), `moire.motors.now()` (a read-back: carriers and swimmers in open water vs within 3 R of obstacles, alone
vs in tissue; the alone/tissue split needs the cilia acting, so it is empty in the null).

### The look

- A PUSHER trails ONE long thin neon tube from its back pole, a sine wave running along it from root to tip (faster and wider the harder it
  thrusts): a sperm-like tail. A PULLER has TWO shorter ones from its front pole, swept back either side (an alga's pair), waving less.
  12 segments each (5 on the phone's cheap path). White-hot core and a tight halo in the cell's job ink, drawn under the body.
- CILIA: short fine hairs on each free side (3 per side, 1 on the cheap path), each swinging round its root by the beat's phase, so a
  ciliated edge reads as a fringe whose lean ripples along it.
- Harmonic look: thin green filaments and hairs (THG-like interfaces), no white core.
- Fixed during the look tests: the brightness was written inside a code comment, so every flagellum and hair was drawn at brightness 0.

### What it looks like (pictures: `experiments/keep/s2/`)

- `lab-pushers-few-s3-t122-x2.5-neon.jpg` / `-harm.jpg`, `pushers-400-s3-t90-x5-neon.jpg`: pushers with long sperm-like tails, swimming
  in pairs and small clusters; `strip-pushers-s3-t90-x5-12frames-0.1s.jpg`: 12 frames 0.1 s apart, a cluster swimming up, tails waving.
- `lab-pullers-s3-t122-x2.5-neon.jpg` / `-harm.jpg`: pullers with two short whips at the front, like Chlamydomonas.
- `lab-cilia-sheet-s3-t122-x2.5-neon.jpg` / `-harm.jpg`, `cilia-edge-s3-t90-x6-neon.jpg`: a ciliated sheet, the hairs only on its free edge;
  `strip-cilia-edge-s3-t90-x6-12frames-0.1s.jpg`: the fringe's lean shifting along the edge.
- `swarm-3000-pushers-s3-t60-neon.jpg`: 3000 pushers: meandering clumps, crowding at the dish's edges.
- `act-islands-on-s12-t1200-neon.jpg`, `act-colonies-on-s3-t600-neon.jpg`: evolved dishes.
- Try: `?preset=lab&cells=40&genes=flagellum:1,flagSign:1&spread=scatter&zoom=5` (pushers; `flagSign:-1` pullers),
  `?preset=lab&cells=150&genes=cilia:1,ciliaCouple:1,adhesion:1.5&zoom=6` (a ciliated sheet); the lab has no food, so its batteries
  empty in ~40 s and the motors stop: in the console `moire.eat.params.pay = false` keeps them going (as the lab runs did).
  Evolving: `?terrain=islands&seed=12`, `?terrain=delta&seed=7`.

### Results (quick runs on a heavily shared GPU; EXPERIMENTS.md "Flagella and cilia")

- Flagella and cilia work and read well: tails wave, pullers' pairs splay, fringes sit only on free edges and ripple.
- METACHRONAL WAVES: with the lag along the mean stroke a lab sheet's edge locks (wave order 0.85, sync 0.83, the whole edge 0.67 in step;
  free-running phases 0.44 / 0.40 / 0.22); in a lab sheet the fronts point every way, so it mostly beats in step with a small lead along
  the edge. A true travelling wave needs neighbours whose fronts agree.
- NO collective swirls: 3000 pushers stir the water at 0.14 R/s with the force dipole, 0.23 R/s as plain pushes: being force-free halves
  the stirring, and swimmers outrun their own flow tenfold. No bacterial turbulence (G0 found none from crawlers either).
- EVOLUTION (20 min, motors on vs their neutral control; delta and islands with two seeds, the Colonies with one): NEITHER MOTOR
  SPREADS ABOVE ITS NULL: the flagellum is above it in 1 of 4 living dishes (islands seed 2: 0.32 against 0.28), below in 2 (delta seed
  7: 0.16 against 0.40); cilia above in 1 (islands seed 12: 0.48 against 0.33), below in 2. The null itself drifts up to 0.2 .. 0.4 (a gene
  that starts at 0 can only be nudged up). The wild Colonies crashed either way. In the delta, flagella were rarer near walls than in open
  water with motors on (0.11 / 0.17; null 0.21 / 0.19); no such difference in the islands. Hints, not results.

### Checked

- Off equals main: `?flagella=0&cilia=0` against main d5076f5 (export), 180 s: open world seed 3 and delta seed 7, the same start and the
  same founders' crash (133 / 140 and 712 / 735 cells at the end).
- Books (`check.json`: 360 s at MAX, seed 5, whole dish lit, motors given to every cell, every motor switch toggled at runtime, a resize, a
  snapshot saved and loaded): atoms, charge and carbon rounding exactly 0; energy -0.003 .. +0.025; the reload exact; console clean.
  Every S2 run: atoms, charge and carbon 0, energy within +-0.11.
- Headed Firefox (the lab with motors): runs and draws, console clean. Phone size 390 x 844 (Chrome): the delta world, motors given, runs.

### Speed

Not measured: the GPU was shared by up to ten pages of two workers throughout (sim speed x0.1 .. x0.4). What S2 adds: 12 genome floats and
2 Cell words a cell, a few operations per neighbour in the step, one instanced draw (24 flagellum segments + 18 hairs a cell, collapsed
where a cell has no motor).

### Known issues

- In the tissue lab (no food) the motors stop when the batteries empty (~40 s); the lab runs switched the battery's pay off.
- Free ciliated cells do not swim off in the lab: the lab's fields pull them into a raft faster than their cilia push (half of 2 R/s x a
  motor protein share ~0.5); tilted cilia gave no visible spin (1.4 deg/s).
- The swim cost (0.15 x the crawl's per work) is a judgement, chosen so a full swimmer pays about half an engine's upkeep.
- The wave order with one or two neighbours scores 0.6 .. 0.7 even for random phases: read it against `?mocouple=0`.
- The place census's open-water / near-wall split was broken in the first act runs (fixed); alone / in tissue covers only cells whose
  cilia act, and is empty in the null.
- Not in snapshots beyond the genes and phase: the stirred flow (as G0).

## Step N2: substances that flow

BUILD QUEUE item 6a5 (the user, 2026-11-23, after S2 found no motor beating its null: "I also think that the nutrients need to flow more
to pressure for activity", then "Not only nutrients, all substances"). Until now the food sat still: fixed springs, slow prescribed
currents faded near walls, nearly all carbon parked as immobile tar, the heat never carried, so a cell parked by a spring lived and moving
did not pay. Code: `src/flow.js` (switches, knobs, the springs, census, diagnosis), the "step N2" parts of `water.wgsl` /
`water_common.wgsl` (gusts, tides), `heat.wgsl` (heat carried), `matter.wgsl` (scour, trace settling), `carbon.wgsl` (`tar_move`,
`tar_copy`), `cell_step.wgsl` (the chemotaxis gene), `terrain.js` (the Tidal currents world).

### 1. Diagnosis (as on main, `?n2=0`; `experiments/conditions/n2/diag.json`, 6 min, one seed each: hints)

- WHAT MOVES: every mobile grid channel was already carried by the water, through the same upwind flux-form edges as its spreading: free
  atoms, fuels and minerals, oil and soap, trace, the excited atoms (matter.wgsl), the carbon ladder (carbon.wgsl). Spreading speeds
  (R^2/s): light atoms 1.2, light fuel gt 0.84, heavy atoms 0.14, heavy fuels 0.10, soaps 0.07, trace 0.017, the carbon ladder 0.29.
- WHAT NEVER MOVED: crust (ll, LL; k = 0), TAR (its three hand counts, one copy, never advected), and HEAT (it only spread and leaked).
  Settled trace is booked as lost (buried in the floor, 1/150 per s), so it cannot come back.
- HOW MUCH IS PARKED: tar held 97 % of the dish's carbon in the default scene, 99 % in the delta (2 400 and 9 400 carbons against ~80
  in the mobile ladder).
- THE WATER: mean 0.41 R/s (fastest 1.4) in the default scene, 0.45 (fastest 5.3, between the delta's islands) in the delta.
- HOW LONG FOOD STAYS (atoms in the dish / atoms dripped per s): trace ~155-170 s, light fuel gt 110-320 s, heavy fuels 36-43 s (delta).
  In that time spreading alone takes it 3 R (trace) to 20-30 R (gt); the water at its mean speed 60-130 R, but the N1 eddies are
  CLOSED LOOPS ~20 R across, so most of it circles its eddy instead of travelling.
- THE CELLS: they move 0.30-0.36 R/s between two 10 s censuses, live 70-110 s (median), cover 20-26 R of path and end 11-16 R from where
  they were born. The default colony sits on its springs: the share of cells within 10 R of a running spring is 3.5-4x the share of the
  open water that is.
- CAN THEY SMELL IT: yes, everywhere: the corners' fuel gradient (step C5, plus the carbon ladder and trace) is 2-11x the smell's
  half-gradient in the median cell, so the steering is saturated: every cell is pulled 0.5 R/s up its gradient. But where they go does
  not follow it: the cosine between the smell and the next 10 s of travel is -0.03 .. +0.03 (contacts, drift and the heat's kicks win).

### 2. All substances flow: heat, gusts, tides (`?heatflow=0`, `?gusts=0`)

- HEAT is carried by the same stream function (heat.wgsl: upwind, a share of the pixel it leaves, truncated toward zero the same from both
  pixels of an edge: exact; at most 0.04 of a pixel per substep).
- GUSTS: the N1 eddies and gyre x `strength` (2); each of the moire beat's three families of eddies swells and fades on its own clock (67,
  103, 151 s; +- `gust` 0.6), so the hexagonal eddy array morphs instead of breathing; the whole pattern DRIFTS across the dish (`sweep`
  0.25 R/s, its heading on a slow random walk), so a cell under a calm eddy core finds itself in a jet a minute later.
- TIDES: two basin modes, (2, 1) and (1, 2), turn round each other once per `tidePeriod` (300 s) at `tide` 0.35 R/s: plumes swing slowly
  from one side of a spring to the other.
- Still ONE stream function, so divergence-free and exact; the matter's substeps follow the fastest water (at most 0.15 of a pixel per
  substep). Measured: the default scene's water 0.96 R/s mean (fastest 3.0) against 0.38 off; the Tidal currents world 1.45 R/s.

### 3. Scour and resettle (`?scour=0`)

- No new channels: the bed (crust ll and LL, the tar's hands) moves by the SAME upwind edge flux as the water's, switched on only above a
  lifting speed: across each edge it moves a x carry x clamp((|a| - a_c) / a_c, 0, 1) of the pixel it leaves, a the edge's share of
  flow, a_c the lifting share (`scourSpeed` 0.7 R/s x the substance's ROW: heavy crust needs twice the water; tar as row 1), `carry` 0.5.
  A Shields-like criterion: nothing moves in slow water, the bed rolls along where the water is fast, and drops where it slows: in the
  lee of rocks and pillars, in dead zones, inside bends. Exact (each edge's count is the same number from both pixels); the tar, which
  has one copy, is moved once a tick into three scratch blocks and copied back.
- TRACE settles into the floor only where the water is slow: its bury rate x (1 - local speed / the lifting speed of row 3).
- Look: the default scene's tar is no longer a scatter of flecks but swept CRESCENTS and streaks round the colony; in the Tidal currents
  world tar runs in ribbons and piles into BARS behind the rocks within two minutes (pictures below). Carbon held as tar: 84 % with scour
  (default, 10 min) against 97 % without: more of it is worked loose into the mobile ladder.

### 4. Patchy, transient supply (`?patchy=0`)

Every LASTING scene spring (not the oases, which roam already since N1; not a perfusion inlet; not a pipette drop) wanders (0.12 R/s),
pulses (+- 0.5 over 40-120 s), goes dry after `life` (240 s, each 0.5..1.5 x) and `gap` (30 s) later rises somewhere else in the open water,
gushing at first (x 2.5, settling over 25 s). While it runs its rate is x (1 + gap / life), so the dish gets as much on average. Booked as
every spring's drip, on the GPU as it drips. The default colony is then less parked: cells near a running spring 1.5x the open water's
share (3.5x off).

### 5. Can cells follow it? The chemotaxis gene (`?chemo=0`, `?chemonull=1`)

- The reading exists (above): the membrane's corners smell the fuels, the crawl steers up the gradient, and a swimmer's front turns toward
  the same crawling intention (S2's steering). What was missing was VARIATION: every cell followed its nose at the same 0.5 R/s.
- Gene Bio.mc.w (a spare word): a log factor on the smell's gain, e^gene, -3..1.5 (x 0.05 .. x 4.5); 0 = as before, so founders, old
  genomes and snapshots start at today's value. It mutates at birth (small steps 0.12 x the mutation size, rare jumps anywhere), on and in
  the null. Steering harder pushes harder, so it costs the crawl's work (no new cost).
- Hand-set test (default scene, every cell x 4.5 against x 0.05, 150 s): the strong nose does steer (path-vs-smell cosine +0.04 .. +0.11
  against -0.05 .. +0.01; cells near springs 1.2-2.4x the open water against 0.6-0.7x) but it is COSTLY: 160 cells left at 150 s against
  721 (crowding at the springs and paying the crawl).

### The Tidal currents world (`?terrain=currents`, worlds menu)

Open shallows with a few streamlined rocks (two to four round stones drawn out along a line), strong gusty currents (x 2.5, sweep 0.35
R/s, tide 0.5 R/s), three springs in the open water that wander and run dry, a dimmer sky (0.6). Worlds may now set flow knobs
(`terrain.js` returns `flow: { strength, sweep, tide, scourSpeed, life }`; `toy.js` applies them, the page's own values otherwise). Not
in the fresh-load list (a proposal: the coordinator and the user decide). Look: within two minutes the founders' tar runs off in amber
ribbons and piles into bars and tails in the lee of the rocks; small colonies sit along the plumes.

### Switches and knobs

- `?n2=0`: every part off (as on main); `?heatflow=0`, `?gusts=0`, `?scour=0`, `?patchy=0`, `?chemo=0` one part off; `?chemonull=1` the
  chemotaxis gene's NEUTRAL control (it drifts, every cell x 1).
- Knobs: `?flowx=` (strength, 2), `?gust=` (0.6), `?sweep=` (0.25 R/s), `?tide=` (0.35 R/s), `?tideperiod=` (300 s), `?scourspeed=` (0.7
  R/s), `?carry=` (0.5), `?springlife=` (240 s), `?springgap=` (30 s), `?flowcensus=` (10 s). Live: `moire.flow.params`; the rules panel's
  group "Substances that flow (step N2)".
- Old snapshots (no `flow.params` saved) load with N2 off, as they ran.

### Words and layout (for merges)

WaterP + n2a, n2b (320 bytes); MatterP + n2 (752 bytes); HeatTick `_p0` is now `adv`; the carbon's blocks 13 -> 16 (3 scratch blocks behind
the tar); Bio.mc.w = the chemotaxis gene (word 175; lab gene name `chemo`); Fields.g2.w = its bits (cells.js u[147], after dup's g2).

### Census

`moire.flow.census` (every 10 s of simulated time, a read-back of the cells): the motility genes' means (crawl motility, flagellum, cilia,
chemotaxis and its spread and factor), the smell (median gradient / half-gradient, share feeling one, cosine of velocity and of the next
10 s of path with the smell), how far cells travel (R/s between censuses; per lifetime: path, net displacement, age), and PATCH TRACKING
(share of cells within 10 R of a running spring over the share of the open water that is). `moire.flow.diagnose()`: part 1's table.
FLOW panel line; `flow.*` columns in the experiment samples.

### What it looks like (pictures: `experiments/keep/n2/`)

- Default scene: the dead founders' tar no longer lies as scattered square flecks round the colony but is swept into amber CRESCENTS and
  commas, all bent the same way by the eddies (`default-on-s3-t600-crescents-neon.jpg` against `default-off-s3-t600-flecks-neon.jpg`;
  the machinery view shows the streamlines they follow). The springs wander off, so the colony is less tied to one spot.
- Tidal currents: tar runs off in ribbons and piles into bars and tails behind the rocks within two minutes
  (`currents-s3-t120-bars-neon.jpg`, from the first version with five springs); in the harmonic look the bars are orange fibrous streaks
  (SHG-like) lying along the flow, with green-rimmed clusters strung along the plumes between them (`currents-s3-t150-x2.5-harm-bars.jpg`).
- Archipelago: with N2 the cells fill the whole sea (the food reaches every shore), without it a central clump with a dark sea round it
  (`islands-on-s7-t300-neon.jpg` against `islands-off-s7-t300-neon.jpg`). Busier: a matter of taste.

### Results (2 seeds per side, 20 min unless said; EXPERIMENTS.md "Substances that flow")

- Motion: cells travel farther with N2: 0.33-0.53 R/s against 0.32-0.38 off, 28-36 R of path per life against 20-25 R; they are less
  parked at springs (within 10 R of a running spring 2.1-2.2x the open water's share in the default scene against 5.0-5.3x off).
- MOTILITY IS STILL NOT SELECTED. Against their neutral controls (`?flagellanull=1&cilianull=1&chemonull=1`), N2 on: flagellum below or at
  its null in 6/6 dishes (default 0.32 / 0.29 vs 0.41 / 0.29, islands 0.22 / 0.22 vs 0.24 / 0.31, currents 0.24 / 0.18 vs 0.32 / 0.29);
  cilia above in 3/6 (both Tidal currents dishes: 0.27 / 0.32 vs 0.25 / 0.21); the chemotaxis gene below its null in 3/6, above in 3/6,
  both drifting down (its jumps land anywhere in -3..1.5, so a drifting gene's mean sinks toward -0.75). Crawl motility N2 on vs off: no
  difference (0.48 / 0.18 vs 0.96 / 0.17 default; 0.19 / 0.47 vs 0.31 / 0.50 islands). Where cells go still does not follow their nose:
  path-vs-smell cosine -0.02 .. +0.05 everywhere.
- Counts: the obstacle worlds GAIN (5 min, 2 seeds each: islands 2452 / 3054 vs 1541 / 2208, forest 2037 / 1883 vs 1270 / 1224, thicket
  1638 / 1564 vs 1108 / 1237, sieve 1799 / 2259 vs 1191 / 1559, delta 1460 / 1233 vs 1618 / 1341; islands at 20 min 5420 / 5350 vs 2738 /
  2018); the plain DEFAULT SCENE LOSES (20 min 344 / 269 vs 675 / 507; at 10 min 338 / 349 vs 532 / 354; one part off at a time, 10 min:
  without patchy springs 524 / 374, without gusts 327 / 561, without scour 362 / 318: patchy springs and gusts cost it, scour does not;
  runs of one seed vary by 2-3x, so a hint). All alive.

### Checked

- Off equals main: `?n2=0` against main 96f6ec0 (export), 180 s: default seed 3 232 / 229 cells, delta seed 7 775 / 817, the same
  founders' crash (GPU runs are not bitwise repeatable). Merged main a900470+ (C15g) cleanly before the final batches.
- Books (`check.json`: 360 s at MAX, seed 5, whole dish lit, the Tidal currents world, every N2 switch toggled at runtime, a resize, a
  snapshot saved and reloaded): atoms, charge and carbon rounding exactly 0; energy -0.005 .. +0.045; the reload exact. Every N2 run:
  matter and carbon 0, energy within +-0.1.
- An old snapshot (tissue lab, before N2) loads with N2 off and says so.
- Headed Firefox: the Tidal currents world runs and draws, no errors. Phone size (390 x 844, Chrome): the Tidal currents world runs.

### Speed

GPU free, 2000 cells, open dish, 150 s at MAX, twice each: N2 on x2.73 / x2.73, off x2.87 / x2.79: about 3-5 % slower (the heat's
advection, the tar's two passes, a substep more when the water is fast).

### Known issues

- The smell is saturated and noisy: the median cell's fuel gradient is 2-11x the half-gradient, so steering is always at full strength
  in a direction that barely predicts where food is; cells do not follow it (cosine ~0). A stronger nose (hand-set x4.5) does gather
  cells at springs (x1.2-2.4 against x0.6-0.7) but is costly (crowding, the crawl's work). Not built, possible lever: a nose that
  averages over a second or two (as bacteria compare concentrations over time).
- The chemotaxis gene's range (-3..1.5) is asymmetric round its founders' 0, so jumps pull a drifting gene down: read it against its null.
- Patchy springs move the default scene's lasting mineral spring away from the colony under the spot; that and the gusts lower its count.
- Scour has no rim sink and no outlet: scoured crust and tar pile at the dish's edge and a perfusion outlet.

## Step M2: mutation sweep

BUILD QUEUE item 6a5b (the user, 2026-11-23). The repeated evolutionary null ("the genes drift like the neutral control") could come from
too MUCH mutation (every birth nudges every one of ~180 genes), too LITTLE (a few hundred cells x a few dozen generations), or the
founders' crash (one lineage fills the dish). Genes change ONLY at birth (`daughter_genome` in `cell_step.wgsl`, the network's mutation
in `cell_grn.wgsl`). This step turns the copying into a knob and measures. Code: `src/mutation.js`, the "step M2" parts of
`cell_common.wgsl` (`MG_*` groups, `mut_merge`, the counters), `cell_step.wgsl` (`drift_genome`, `daughter_genome`) and `cell_grn.wgsl`;
tools `tools/m2_sweep.py`, `m2_analyse.py`, `m2_montage.py`.

### What it does

- **SCALE** (`?mut=x`, `moire.mutation.params.scale`): every copying error x x. It applies to:
  - mutate()'s small steps and every jump's chance;
  - the G0 glue's log steps, the S1 elongation, the S2 motors, the N2 chemotaxis gene;
  - the gene network's nudges, rewiring, output moves and regulator duplication;
  - G2's duplication, deletion and copy drift;
  - the fidelity gene's own drift and the self marker's clock;
  - hard light's extra mutation (C8), so x0 = exact copies everywhere.

  1 = today exactly (the same random draws). `?mut=0` also switches key M off, as before.
- **MODES**:
  - DRIFT (`?mutmode=drift`, the default, today's): every gene nudged at every birth.
  - RARE BIG STEPS (`?mutmode=rare`): a birth is an EXACT copy, except with chance `?mutp=` (0.1) it changes 1-3 of 18 gene GROUPS,
    each by `?mutbig=` (8) x today's small step and jump chance. The chance is x the scale x the parent's copying (the fidelity gene's
    e^-F, plus hard light's extra). The groups: key, body/glue, engines, membrane, pumps, walls, lipids, field A, field B, gates,
    channels, kin/engulf, shape, motors, chemotaxis, gene network, duplication, fidelity. The marker's clock still ticks at every birth
    (a neutral tag for the lineage view), x the scale. A rare mask for the network's pass travels in the newborn's Bio.resp.w.
- **GENERATION**: Bio.resp.z (a spare word). A daughter gets her parent's + 1; at a division the mother's goes + 1 too. Founders 0.
- **Words**: Fields qA.y (bits), qA.z (scale), qA.w (rare chance), qB.y (rare step); spare since step F0. Counters: rows 13-15 of the
  heat ledger's C9 block (births, mutated births, groups changed).
- **CENSUS** (every `?mutcensus=` s, 30): read back the genomes and work out:
  - the generation (mean, max);
  - founder lines alive and their effective number;
  - marker patches (the marker binned);
  - distinct genotypes and the largest clone;
  - ~30 tracked genes (mean, spread, shift from the founders' first census).
- **Where it shows**: the MUTATION panel line, overlay lines, `moire.mutation.census` / `now()`, `moire.sample()` `mut.*`, the rules
  panel's group "Mutation sweep (step M2)". Snapshots save the settings; old ones load as drift x1.

### The sweep (EXPERIMENTS.md "Mutation sweep")

- 26 runs of 20 min: drift x0, x0.3, x1, x3 and rare (p 0.1, x8).
- Scenes: default seeds 3 and 7, Islands seed 7, Colonies seed 3.
- Null twins (every neutral control at once) for x1, x3 and rare on default and islands.
- **Hard light's extra mutation was OFF in every run** (`?hardmut=0`), except one rare run with it on.
- The laptop was paused mid-sweep: 22 unfinished runs were rerun from the start (`--only`); all 26 ended ok.

Results (one run per cell: hints unless they repeat):

- **No error catastrophe at x3.** Counts are as high as at x1 or higher, and births are faster. But the FIDELITY gene rises at x3 in
  all three scenes (+0.35..+0.60 against nulls -0.15..+0.16): the cells pay battery to copy more carefully. At x1 it goes either way.
- **More mutation = more selection signal, not less.** Consistent across both default seeds and beyond both nulls:
  - x1: chemotaxis down (the nose costs crawling).
  - x3: fidelity, engine copies, the pump gate down, kin channels, cilia.
  - rare: almost nothing moves (~150 mutations in a default dish in 20 min), except one gate or shape change sweeping with its line.
- **Generations**: 16-43 (mean) in 20 min; default dishes ~2500 births in all.
- **The founders' crash and sorting** happen at every rate, x0 included: 10-12 founder lines alive at 4 min (about 6 effective), 1-3
  effective at 20 min. In the lineage view every dish is a quilt of colours at 10 min and one colour at 20.
- **Colonies at x0** (one exact clone) collapse from 2486 cells at 10 min to 477 at 20. With any mutation they stay ~2950 and grow
  breathers, predators and light eaters. Breathers appear sooner the higher the rate.
- **Verdict (hint)**: not fog; mostly too LITTLE variation x too few generations, with the founders' crash throwing away the founders'
  standing variation in the first minutes whatever the rate.

### Checked

- Defaults = main: `?mut=1&mutmode=drift` vs main 9f3e57f, 5 min. Same founders' crash: seed 3 280 / 310 cells at 3.5 min, seed 7 281 /
  261; the differences go both ways.
- Books exact (atoms, charge, carbon rounding 0) in rare, x0 and x3 (whole dish lit, 5 min) and in every sweep run.
- Firefox headed (rare): runs, no errors.

### Speed

GPU free, 2000 cells, default seed 3, 150 s at MAX:
- M2 drift x1: x2.54 / x2.66;
- M2 rare: x2.59;
- main 9f3e57f: x2.47 / x2.62.

Unchanged.

### Pictures

`experiments/keep/m2/`: `<scene>-marker.png` (lineage view) and `<scene>-neon.png`, one column per setting, rows at 10 and 20 min, for
`def3`, `def7`, `isl7` (islands) and `col3` (colonies). Best:
- `col3-neon.png`: breathers turn the dish pink sooner the higher the rate; the x0 clone thins out.
- `isl7-marker.png`: rare mode splits the islands into two big lineage territories.
- `def3-marker.png`: the colours of 10 min are gone by 20 at every rate.

### Known issues

- One run per setting and scene; the null twins switch every control at once, which also removes predation (an ecological change).
- Rare mode in the default scene with hard light on is light-dominated: the chance goes up to x10 under the spotlight.
- x0 does not mean "clean": a single clone can collapse.

## Step P3: cells that sense cells

BUILD QUEUE item 6a6 (the user, 2026-11-23: "predators are so boring still ... either give them more skills or just have a larger dial for
cells to be able to detect other cells, both to run away and to get closer. The run away/attraction should also be a dial"; then: scents
must be REAL CHEMICALS, no magic labels; and "the defensive cells should also have a reason to cluster or collaborate"). Until now nothing
sensed another cell beyond touch, so a predator only ate what it bumped into. Code: `src/senses.js` (switches, knobs, the taste's floors,
census, panel line, the lab's `ring()`), the "step P3" parts of `cell_common.wgsl` (Bio `ta`, `tb`; Cell `taste`; Fields `p3a`, `p3b`;
`P3_*` bits, `jn_formed`, `PS_TUG`, `PS_GLUED`), `cell_eat.wgsl` (the nose, the taste, its upkeep, shared armour's wall), `cell_step.wgsl`
(steering, mutation, the clump test and the tug, the exposed sides' armour), `cell_carbon.wgsl` (`cb_ladder_at`); `tools/p3_analyse.py`.

### 1. A nose that works (`?nose=0`)

N2 found the membrane corners' fuel smell saturated (the median cell's gradient 2-11x the half-gradient, so the crawl always steered at
full strength) and noisy (smell vs the next 10 s of path: cosine -0.03 .. +0.05). Now, with the nose on:
- The smell is a RELATIVE gradient: d log (c + floor) across the cell (G / (the six corners' mean + `fuelFloor` 0.5 energy per R^2), per
  R), as bacteria sense ratios, not differences: the same pull near a rich spring and in a faint plume, nothing from a flat background.
- It is AVERAGED: each tick's reading is mixed into Cell.smell with the share 1 - e^(-dt / tau) (`tau` 1.5 s): a per-cell low-pass
  (state, not a gene), so the pixels' noise and the cell's jostling average out.
- The steering is soft, x / (x + `noseHalf` 0.15 per R), not tanh: a weak smell steers a little, only a strong one fully.
- The chemotaxis gene (N2, Bio.mc.w) still multiplies it; the swimmers' fronts still turn toward the same crawling intention (S2).

### 2. Taste dials and a range (`?taste=0`, `?tastenull=1`)

Four DIALS per cell, -1..1 (Bio.ta; + approach: crawl up the gradient, - flee: down it), each on a substance ALREADY in the water that
cells give off or that marks a place. No new chemical, no label:
- OXYGEN: free t (and t*): the light eaters' waste, also a poison (it bites membranes).
- EXHAUST: the CO2-like end of the carbon ladder (ct4): breathers' and burners' waste.
- SPILL: free G (the heavy giver, "iron-like"): the metal of broken enzymes (4 C + 1 G each), set free where a cell died, burst or its
  meal's leftovers spilled. Inside-only stuff found outside: a derived danger signal.
- HEAT: the temperature: busy cells, digestion (a meal's battery mostly becomes heat), vents.

At the same 6 corners as the smell, each substance's relative gradient (d log (c + floor_k), per R), times its dial, summed, low-passed as
the nose: Cell.taste. The step steers the crawl along it, `tasteSpeed` (0.6 R/s) x |taste| / (|taste| + `tasteHalf` 0.15), x motility,
x the battery's gate; a swimmer's front turns toward it (S2's steering). The RANGE gene (Bio.tb.x, -2..2) is the sensitivity: floor_k =
the dish's mean of substance k (per R^2; the temperature for heat; from the books every frame: adaptation to the background) /
`rangeGain` x e^-range, at least `minFloor`. A long-range nose (range 2: floor / 7.4) follows a trace 7 times fainter, so it notices
cells farther off; it costs upkeep `rangeCost` (0.003 energy per s, an engine of rate 1's) per unit of |dial| x e^range, from the battery
as heat. Genes: founders 0 (std and blank), wild founders (group `taste`) anywhere in their spans; at a birth small steps (0.05 x the
mutation size for the dials, 0.1 for the range) and rare jumps anywhere (spans symmetric round 0, so a drifting gene's mean stays put);
with M2's rare mode they travel with the chemotaxis group. NEUTRAL CONTROL `?tastenull=1`: they drift, nothing steers, nothing is paid.
Hand-set in the lab: `?genes=tasteOxygen:1,tasteExhaust:1,tasteSpill:-1,tasteHeat:0,range:1`; a hand-made predator with a taste:
`moire.predators.place(n, {taste: [1, 1, 0, 1], range: 2, flagellum: 0.5})`, or on a ring round the colony `moire.senses.ring(16, 15, {...})`.

### 3. Defenders collaborate

- EAT THE CLUMP OR NOTHING (`?clump=0`): the engulf size test counts the prey's GLUED GROUP: the prey and every neighbour joined to it by a
  junction (formed and not torn, the G0 word; its junction to the predator not counted), each as big as the prey. A predator only 1.56x the
  prey's area cannot eat a cell glued to even one neighbour. It may still START a wrap (the hold test as in P1), but the wrap stops at the
  TUG (`tug` 0.5 of the way) and pulls the prey in meanwhile (P1's pull at half strength), paying the wrap's cost, until the prey's
  junctions tear (G0's own rule: a junction pulled past its length while the pair separates tears) and what is left of the group is small
  enough; or the prey's hold wins and it escapes. Counters: `pred.total.tug` (ticks spent tugging), `pred.total.glued` (junctions of the
  cells eaten, at the catch).
- SHARED ARMOUR (`?sharedarmour=0`): the crust wall is wanted (built, paid in material and battery, cracked when jolted) on the EXPOSED sides
  only; a side joined to a neighbour by a junction wants `kinShare` (0.2) of it and sheds the rest back into the dish (exact). A cell's hold
  against a predator counts the wall and stiffness of its exposed sides (all six when every side is joined). Expected: a clump's outer ring
  armours, its core stays soft and cheap. ("Kin" is read as "joined by a junction": the T1a marker's kinship fades within a lineage in
  10-20 min, so a marker-weighted share would treat nearly every neighbour as a stranger.)
- Not built (pieces 3-5): an ALARM through the gene network (the taste's SPILL dial is the chemical side of it: cells can evolve to flee
  burst and digested cells; a network sense for it is not added), BAD TASTE (the digested stock already reacts inside the predator, P1), MOBBING.

### 4. Seeing it

- The scents are ordinary substances: Shift+S (substances shown) cycles through each substance alone: `t` (oxygen), `G` (spill), and with
  carbon `ct4` (exhaust); the heat is the background's shimmer. No new view.
- Zoo and cell portraits say what a cell follows or flees ("follows oxygen 0.8, heat 0.5, long-range nose", "flees spilled metal 1.0").
- SENSES panel line: the four dials' means and the range, how well paths follow the taste and the nose, predators' closing speed on their
  nearest prey against ordinary cells', prey opening speed, glued group size, wall on exposed vs sheltered sides. `moire.senses.census`,
  `now()`; `senses.*` columns in the experiment samples.

### Switches and knobs

- `?p3=0`: every part off (exactly as before P3); `?nose=0`, `?taste=0`, `?clump=0`, `?sharedarmour=0` one part off; `?tastenull=1` the
  taste's NEUTRAL control.
- Knobs: `?nosetau=` (1.5 s), `?nosehalf=` (0.15 per R), `?fuelfloor=` (0.5 energy per R^2), `?tastespeed=` (1 R/s), `?tastehalf=` (0.04),
  `?rangegain=` (1: the global sensitivity), `?rangecost=` (0.003 energy per s), `?tug=` (0.5), `?kinshare=` (0.2), `?p3census=` (10 s),
  `?p3near=` (12 R: how far the census looks for a predator's prey). Live: `moire.senses.params`; the rules panel's group "Cells that sense
  cells (step P3)".
- Old snapshots (no `senses.params` saved) load with every part off and say so; main's last layout (94-word cells, 180-word genomes) widens.

### Words and layout (for merges)

Bio 180 -> 188 floats (`ta` 180..183, `tb` 184..187); Cell 94 -> 96 words (`taste` 94, 95; 384 bytes); Fields + `p3a`, `p3b` (words 160..167,
672 bytes); EatP + `p3[3]` (word 484, 1984 bytes); Stats.p1 words 10, 11 (`PS_TUG`, `PS_GLUED`); the taste genes travel with the chemotaxis
group (`MG_CHEMO`) in M2's rare mode; wild group `taste`; lab gene names `tasteOxygen tasteExhaust tasteSpill tasteHeat range`.

### Results (EXPERIMENTS.md "Cells that sense cells"; one or two seeds: hints unless said)

- THE NOSE: in open water both noses steer (path cosine 0.1-0.3, lab); in a packed colony neither does (cosine ~0: contacts decide).
  The averaged nose is no longer saturated and makes a strong nose cheap: default s3 with every chemotaxis gene at x4.5, 642 cells left
  at 150 s against 207 with N2's nose.
- WHICH SCENT POINTS AT CELLS (the probe: hand-made predators 15 R out, one scent each): OXYGEN does, from 10-20 R, in the default dish and
  the colonies (taste-to-prey cosine 0.4-0.9: light eaters breathe it out); HEAT does in the default dish (0.25-0.84, weaker); EXHAUST and
  SPILL do not (the springs drip CO2-like carbon and G everywhere).
- CHASES (lab): 16 oxygen-following swimmers on a ring 12 R outside the default colony are 5 R from prey after 50 s (closing 0.7 R/s);
  the same swimmers without a taste stay 15 R out. With the first knobs (0.6 R/s, half 0.15) the crawl's random wander outweighed the taste
  (8 R after 50 s), hence the defaults now.
- EVOLUTION (20 min; colonies of wild founders and the default dish, seeds 3 and 7; the Islands world at 10 min; taste on vs its null):
  - The RANGE falls when it costs: below its null in 5 of 6 dishes, level in 1 (e.g. colonies -0.98 / -0.98 vs -0.31 / 0.02, islands
    -0.51 / -0.68 vs 0.17 / -0.27). Wild founders' random dials shrink toward 0 in both colonies (oxygen 0.10 / 0.05 vs 0.36 / 0.34 in the
    null). Smelling is paid for and mostly not worth it.
  - PREDATORS' OXYGEN DIAL ends above the null in both default dishes (0.37 / 0.47 vs 0.09 / 0.23), and their closing speed on prey too
    (0.16 / 0.23 vs 0.13 / -0.03 R/s); not in the colonies or islands. A hint: the one scent that points at prey.
  - Cells follow their taste a little (path cosine 0.03-0.10 against -0.08..0.05 in the null, 6 of 6). Meals and counts: no consistent change.
- DEFENDERS: the rules act (glued cells are eaten less: the junctions of the eaten per meal 0.02-0.14 with the clump test against 0.15-0.35
  without, 4 of 4; with shared armour the walls sit on exposed sides, 0.02-0.22 cover against 0.002-0.05 on sheltered ones, 4 of 4), but they
  select nothing yet: the glue gene is not higher with them (3 of 4 lower), glued groups stay ~1.1 cells everywhere (junctions rarely form in
  these dishes), armour mixed.

### What it looks like (pictures: `experiments/keep/p3/`)

- `ring-oxygen-swimmers-t301-x2.5.jpg` and `-t350-`: hand-made swimming predators (pink-red, a sperm-like neon tail) on a ring left of the
  default colony; 50 s later the ones that follow oxygen have gone into the colony's edge. `ring-blind-swimmers-t301/t350`: the same without
  a taste; they are still out in the water. The clips (`experiments/runs/p3-clip-*/clips/`, not committed) show them steering in.
- In an evolving dish the taste is invisible: no chases stand out; predators are already inside the colonies they eat.

### Checked

- Off equals main: `?p3=0` against main 4509b8d (an export), default 300 s: seed 3 1580 / 1206 / 352 / 293 cells at 1 / 2 / 3 / 5 min against
  1583 / 1175 / 320 / 286; seed 7 1643 / 1233 / 350 / 191 against 1664 / 1238 / 344 / 344 (the same founders' crash; runs vary).
- Books: atoms, charge and carbon rounding exactly 0 in every P3 run; energy rounding at most 0.17 against 1.2e7-6.4e7 of energy in.
- Snapshots: an old one (tissue lab, 64-word cells) and one saved by main 4509b8d (94 / 180 words) load with P3 off and the note; main's
  loads exact.
- Headed Firefox (colonies preset) runs, no errors; phone size (390 x 844, Chrome) runs; no console errors in any run.

### Speed

GPU free, 2000 cells, default seed 3, 150 s at MAX: P3 on x2.55 / x2.64, `?p3=0` x2.51, main 4509b8d x2.62 / x2.62: unchanged.

### Known issues

- The nose does not help in packed tissue (contacts win); it helps only where cells are loose.
- Exhaust and spill are poor cues while springs drip CO2-like carbon and G: they mark springs more than cells.
- The taste costs upkeep and evolution mostly drops it; with no cost (`?rangecost=0`) the outcome is untested.
- The clump test counts only the prey's first ring of glued neighbours (each as big as the prey), not the whole glued group.
- "Kin" in shared armour means "joined by a junction", not the marker's kinship (which fades within a lineage in 10-20 min).
- The colonies-on dishes (both seeds) and colonies-noclump s3 ran with the first steering knobs (0.6 R/s, half 0.15), every other on-run
  with the final ones; the null does not steer, so taste-vs-null holds, but the colonies s7 clump comparison mixes knobs. The Islands world
  was compared at 10 min (budget; its runs were stopped there). One or two seeds per cell: hints.
- Not built: alarm through the gene network, bad taste, mobbing (pieces 3-5 of DEFENDERS COLLABORATE); a scent view (Shift+S shows each
  scent substance alone).

## Step G3: the moire genome (DNA folding)

BUILD QUEUE item 6a6b (the user, 2026-11-24: "apply the moire principle in essence ... different beats", inside the cell, "as our own dna
folding dynamic for large mutations and the small ones that can be caused by brownian motion and chemical oxidation"; chose "fold in life,
damage at birth"; on buffering: "I like the buffering! Add it, but make it subtle at first"; then, while it was built: "now I basically want
an over powered toy" and "I still want my principle of emergent behavior ... it is more of an artistic project inspired by science"). So
the step became a toy you can play with by hand, while what a refold DOES still comes only from each cell's own lattices and network.
Code: `src/folding.js` (switches, knobs, the JS mirror of the derivation, founders' lattices and output gains, census, the FOLDING panel
line, the genome view, the toy's hands), the "step G3" parts of `cell_grn.wgsl` (derivation, fold, dose, buffer, refold zone, stress
shock), `cell_common.wgsl` (Bio `la lk lp fh fs gs`, `GS_*`, `G3E_*`), `cell_eat.wgsl` (the buffer's upkeep, repair's cost, the event
counters), `cell_draw.wgsl` (the refold flash), `src/zoo.js` (genome view and refold buttons), `src/toy.js` and `src/app.js` (the refold tool
and the stress button); `design/g3_genome_view.html` (genome views without a GPU); `tools/g3_analyse.py`.

### 1. Regulators as lattices (`?g3=0`: step T1b's free weights)

Each of the gene network's 8 regulators carries a small hex LATTICE: an angle (a hex lattice repeats every 60 degrees), a spacing (ln of its
wavenumber) and a phase. The 16 senses sit on FIXED lattices (a 4 x 4 grid over the same address space), and so do the 20 outputs (a 5 x 4
grid set between them). A regulator's inputs are DERIVED from the moire beat between lattices, as the receptors' tuning already is:
source q feeds regulator r at

    w = wMax x exp(-d^2 / (2 sigma^2)) x cos(phase_r - phase_q + chi),   d^2 = 2 cosh(d spacing) - 2 cos(d angle)

(only near-matches beat slowly: addressing by tuning). Each regulator keeps its 3 strongest inputs (|w| >= wMin) in step T1b's words, which
are now a cache. Each OUTPUT reads the regulator whose lattice beats slowest with its own (`?g3out=0`: T1b's output wiring); the outputs'
gains, the biases and the broadcast stay genes. A birth nudges the lattices (0.006 rad and ln-spacing, 0.03 rad of phase, x the mutation
size, x2.5 by default) instead of the weights, and now and then draws one regulator's lattice afresh (T1b's rewiring). The beat amplifies
small changes (the moire lever): one birth moves the weights ~17 %. A random genome has ~12 links, 3-4 of them between regulators.

Founders: every founder gets random lattices (its own random stream: a seed's other genes stay as they were). Std and blank founders also
get random OUTPUT GAINS (each of the 16 basic outputs with chance 0.6, -1.5..1.5; `?g3founders=0`: none, as T1b's founders), so their
networks act from the first tick; wild founders keep theirs. A genome without lattices (hand-made, or older) draws them from its founder id.

### 2. The fold (`?fold=0`)

A genome-wide TWIST (every lattice turned) and STRETCH (lattices facing its axis lengthened, six-fold like the lattice) applied to all
regulator lattices at once. One change of the fold moves every beat: the LARGE MUTATION (a random fold changes ~7 of a genome's ~12 links, and
re-picks which regulator drives each output). Each genome has a HOME fold and a STRESS fold (Bio.fh, fs). Both drift a little at each birth; rarely
(0.01 x the mutation size per birth) one is drawn afresh: a BIG REFOLD at birth (the cell flashes).

### 3. Fold in life (`?foldlife=0`, `?foldnull=1`)

A living cell's STRESS = clamp(2 x heat + 0.3 x free t + the stress button, 0, 1), from the network's own senses (the heat sense is the
temperature over twice the tolerance; the free-t sense is nearly on or off). Above 0.5 it may REFOLD into its stress fold (0.05 per s at
full stress), below it fold back home (0.02 per s when calm). The fold in use is STATE, inherited by daughters (epigenetic); the lattices
themselves change only at birth. `?foldnull=1` the NEUTRAL control: the folds drift and switch, the links always come from the home fold.

### 4. Damage dose and repair (`?dose=0`, `?dosenull=1`, `?repair=0`)

In life a cell collects a DOSE (Bio.gs.x): 0.04 per s at heat 1 (Brownian: heat jitters the lattices) and 0.006 per s while it holds free t
(oxidation knocks them), fading by itself (1/60 per s). At a birth the parent's dose becomes lattice kicks of 0.05 x D in the daughter, who
starts at 0. REPAIR: the G1 fidelity gene, when above the founders' (F > 0), removes 0.02 x (e^F - 1) x D per s while the battery has charge,
paid 0.3 energy per unit repaired (the eat pass's upkeep, as heat). Copying errors (M2's scale) stay as they were. `?dosenull=1`: collected,
never written.

### 5. Buffering, a capacitor (`?buffer=0`, `?buffernull=1`)

A gene (Bio.fh.w, 0..1) like the Hsp90 chaperone: small lattice changes at a birth (copying errors, the fold's drift, damage) stay HIDDEN
(Bio.gs.y: the squared change since the links were last derived) while they are within its capacity (0.03 x the gene; one birth's drift at
x2.5 is ~0.008), so the links stay at the lineage's working state. Stress weakens it (capacity x (1 - stress)), so under heat or oxidation the
hidden variation shows at once (a RELEASE). Big changes (a fresh lattice, a duplication, a big refold) are never buffered. SUBTLE AT FIRST:
founders 0.05 (a fifth of one birth's drift: nothing hidden), a small step at births (0.01 x the mutation size), upkeep 0.003 energy per s at
gene 1 (an engine of rate 1's). `?buffernull=1`: it drifts, hides nothing, costs nothing.

### 6. Seeing and playing

- GENOME VIEW: in the cells zoo, beside each group's portrait, its middle cell's genome as a round neon picture (tap: larger). Every
  regulator's lattice is a field of faint dots in its own hue; over it, for every link the network derives, the two lattices' moire BEAT is
  drawn as glowing rosette rings in the receiving regulator's hue: a strong near-match beats into big slow rosettes, a poor one into small
  ones; brightness follows the regulator's expression. A refold turns every lattice at once, so the whole picture changes.
  `moire.folding.show()` puts the largest lineages' genomes on the page, home fold beside stress fold; `design/g3_genome_view.html` shows
  random genomes (home, stress fold, a birth later) with no GPU.
- REFOLD FLASH: a cell that refolds (by stress, by hand, or a big refold at birth) rings white-hot for about 1.5 s; one folding back home rings
  ice blue.
- The toy bar's REFOLD tool: tap or drag across cells to put them into their stress fold (tap the button again: 'unfold', back home); on
  release a GENOME CARD shows the cell under the pointer, home | stress fold, for a few seconds. The STRESS button: every cell's stress raised
  by 0.8 for 8 s with the refold rate x10, so a colony refolds in a sweep of white flashes; it folds back (blue) over the next minute when calm.
  In the cells zoo each group has a REFOLD / UNFOLD button for its whole founder line. These are a scientist's hands, like the pipette:
  they set the fold; what the cells then do comes from their lattices and networks.
- Console: `moire.folding.forceFold(state, line)` (on the GPU, race-free), `moire.folding.phenotype(true)` then `phenotype()` (how much each
  cell's genes moved), `moire.folding.shock()`, `moire.folding.card(x, y)`, `moire.folding.now()` (the census).
- FOLDING panel line: the share in the stress fold and the stress, refolds per s (in, back, big at birth), releases per s, the dose (and the
  share repairing), the buffering gene (mean, spread; hidden drift, hidden links per cell, share carrying some), lattice drift from the
  founder, what a refold would rewire, distinct wirings.

### Switches and knobs

- `?g3=0` the whole step off (T1b's network as on main); `?fold=0`, `?foldlife=0`, `?dose=0`, `?repair=0`, `?buffer=0`, `?g3out=0`,
  `?g3founders=0` one part off; `?foldnull=1`, `?dosenull=1`, `?buffernull=1` the NEUTRAL controls.
- Knobs: `?g3sigma=` (0.12), `?g3wmax=` (4), `?g3wmin=` (1), `?latstep=` (0.006), `?phstep=` (0.03), `?latjump=` (0.05), `?foldstep=`
  (0.01), `?refold=` (0.01), `?s0=` (0.5), `?kon=` (0.05), `?koff=` (0.02), `?doseheat=` (0.04), `?doseox=` (0.006), `?dosestep=` (0.05),
  `?repk=` (0.02), `?repcost=` (0.3), `?bufcap=` (0.03), `?bufcost=` (0.003), `?buffounder=` (0.05), `?bufweaken=` (1), `?foundergain=` (1.5),
  `?foundershare=` (0.6), `?g3census=` (15 s). Live: `moire.folding.params`; the rules panel's group "Moire genome (step G3)" (changing the
  tuning width or link weight re-derives every cell, which also releases every hidden variation).
- Old snapshots (no `folding.params` saved) load with the moire genome off and say so; main's last layout (96-word cells, 188-word genomes)
  widens.

### Words and layout (for merges)

Bio 188 -> 224 floats (`la` 188..195, `lk` 196..203, `lp` 204..211, `fh` 212..215, `fs` 216..219, `gs` 220..223; Bio.gs.w = bits 0..4 the
derived mark and this tick's events, 5..9 the refold flash, 10 its kind, + 2048 x the refolds in the line); GrnP 48 -> 192 bytes (words
12..39 the knobs, 40..47 the refold zone and the stress shock; word 39 kept free for step Q1's fast regulators); EatP + `g3` (word 496, 2000
bytes); Draw + `g3`, `g3Ink[2]` (words 356..367, 1472 bytes); the heat ledger's step C9 block row 7 (refolds in, back, releases, big
refolds; 4 slots each). The gene network's regulators still relax with one time constant: step Q1 can give each its own (a natural hook:
a lattice's spacing as its speed).

### Results (EXPERIMENTS.md "The moire genome"; one seed: hints unless said)

- WHAT A REFOLD DOES (lab, seed 3, every cell refolded by hand vs untouched, each cell's genes compared 30 s apart): in the default dish
  58-61 % of cells change some gene's level more than 2x (untouched: 2-4 %), mostly the wall, field emission and glue; in the wild colonies
  77 % (19-24 %), mostly marker display, membrane thickness, division and crawling. Engines and pigment barely move, so job colours change
  little: a refold changes how cells are built and behave more than what they eat. Different dishes, different refolds: it comes from the
  lattices.
- QUICK LOOK (10 min, seed 3, default and colonies, vs the neutral controls): 72-95 % of cells live in the stress fold (the spotlight's
  heat), with refolds flickering both ways at 0.2-2 per s. The BUFFERING gene rose in the colonies (0.32 against 0.10 in the null) but not in
  the default dish, and even there it hides almost nothing yet (about one birth's drift). The fidelity (repair) gene is higher where it is
  hot in both on-dishes (1.10 vs 0.85, 1.49 vs 1.08), less so in the nulls: a hint. Every cell carries a slightly different wiring (the beat
  amplifies each birth's drift). No new cell type from a single refold stood out.

### What it looks like (pictures: `experiments/keep/g3/`)

- `genome-views-random.jpg`: three random genomes, each home | stress fold | a birth later: neon rosette rings (the links' beats) over dust
  (the lattices); a refold turns the picture over.
- `colonies-hand-refold-flash.jpg`: the colonies one second after every cell was refolded by hand: most cells ring white-hot.
- `colonies-genomes-home-stress.jpg`, `default-10min-genomes-home-stress.jpg`: the largest lineages' genomes, home beside stress fold (in the
  default dish one line's stress fold has a single huge golden rosette: a slow beat that only that fold makes).
- `toy-refold-drag-card.jpg`: the refold tool dragged across the open dish's colony: a trail of white flashes and the genome card.
- `zoo-genome-view.jpg`: the cells zoo with a group's genome view enlarged; `phone-islands-stress-shock.jpg`, `phone-toy-bar.jpg`: a phone.

### Checked

- Off equals main: `?g3=0` against main 97b6005 (an export), default 300 s, seeds 3 and 7: the same founders' crash, counts within the runs'
  spread (s3 at 5 min 235 vs 191, s7 249 vs 208; at 1 min 1581 vs 1574, 1647 vs 1641).
- Books: atoms and carbon rounding 0 in every G3 run, energy rounding at most 0.07 against up to 2.6e7 in.
- Snapshots: main's (96 / 188 words) and an old tissue-lab one load with G3 off and say so; a G3 snapshot reloads exact.
- Headed Firefox and phone size (390 x 844) run with no errors; the toy bar's tools wrap onto two rows on a phone.

### Speed

GPU shared by one page, 2000 cells, default seed 3, 150 s at MAX: G3 on x2.56 / x2.57, `?g3=0` x2.60 / x2.50, main 97b6005 x2.66 / x2.61:
about 2-3 % slower (the genome record grew from 188 to 224 words).

### Known issues

- One seed per condition and 10 minutes: every evolutionary number is a hint.
- The free-t sense is nearly on or off, so oxidation adds a fixed step to stress (and dose); the heat sense does the grading.
- Most cells sit in their stress fold in lit dishes: the threshold (0.5) is near the spotlight's typical stress. `?s0=` moves it.
- Buffering at its founders' level hides nothing; it is subtle as asked and would need a wider range (`?bufcap=`) to matter.
- The wirings census counts every link difference, so it shows ~one wiring per cell; it does not tell neutral from meaningful variation.
- `moire.folding.phenotype()` compares slots: a slot reused by a birth inside the window is compared only if it is the same founder line.
- Also fixed here: a drag on the dish (the touch tool, and the lab's stir) threw "cells.stir is not a function" since step G0, because
  `cells.stir` became the water stirrer; the pointer's stir is now `cells.stirAt`.

## Step Q1: a signal substance

BUILD QUEUE item 6a6c (the user, 2026-11-24: "create a substance just for signaling, even if it is not realistic. It would still be multi
purpose and let evolution apply it as a tool, could even become like a neuro transmitter of sorts"; and, the same day, "an over powered
toy", but "I still want my principle of emergent behavior"). A toy substance whose only property is that it can be HEARD: it does nothing
unless a cell's genes and gene network are wired to it. Nothing names a relay, a wave or a hormone; the tools are a scientist's hand.
Code: `src/signals.js` (switches, knobs, the grid's passes, the books, the gene network's and the eat pass's words, census, SIGNALS panel
line, the pipette, the view's haze), `src/shaders/signal.wgsl` (the grid), `src/shaders/signal_draw.wgsl` (the haze), the "step Q1" parts
of `cell_grn.wgsl` (the `signal` dispatch: inboxes, hearing, mutation, the release's baseline; the two senses and two outputs, fast
regulators), `cell_eat.wgsl` (the release, the flash, the signal's taste), `cell_common.wgsl` (Bio `sg sh so ss`, `q1_fac`, `q1_hear`),
`cell_draw.wgsl` (the signals view, the flash), `cell_step.wgsl` and `motor_draw.wgsl` (Cell.motW bits 24..31 kept), `src/tissues.js`
(the relay), `src/toy.js`, `src/app.js`, `src/actions.js` (the pipette tool, the view, the rules panel group), `src/zoo.js` (relay buttons,
the portrait's words), `src/heat.js` and `src/snapshot.js` (blocks and books).

### 1. The substance on the grid (`?signal=0`)

One MATTER-FREE substance on the heat grid, in two copies of three channels behind the water's blocks (the last blocks of the heat buffer):
- its ENERGY A (heat counts, whole numbers): what the cells paid from their batteries, or the pipette brought in;
- its FLAVOUR as a vector X, Y (16 counts per heat count, x cos / sin of a flavour angle): no energy, only the meaning. Signals of different
  flavours ADD AS VECTORS and partly cancel (their energy still adds up: where they cancel the view shows a pale mist).
It spreads fast (`spread` 4.5 R^2/s: two substeps per tick, even, so copy 0 is current at every tick's start), rides the water (the heat's upwind rule on the
currents' stream function, exact; `?sigflow=0`), does not cross SOLID walls (step G0b's mask; porous walls let it through) and FADES with
a fixed lifetime (`life` 2 s): each tick a share of each pixel's energy becomes heat there (booked), the flavour the same share.
BOOKS: the heat ledger grows by 512 words (LG_SIG 47104: the signal's energy in the dish, a stored energy in the rounding; faded into heat;
the pipette's puffs, energy in; the cells' releases into the water and through junctions); a replaced grid's signal leaves as heat (out).

### 2. Cells: genes, release, hearing (always with the switches below)

Genes (Bio 224 -> 240 floats; words 224..239): `sg` = the FLAVOUR emitted (rad), the flavour PREFERRED (rad), the TUNING width (rad,
0.1..3), the RELEASE gene (0..1); `sh` = the JUNCTION SHARE (0..1), the signal's TASTE dial (-1..1), the FAST regulators (bits, one per
regulator); `so` = the gene network's 21st and 22nd outputs, RELEASE TO WATER and RELEASE TO JUNCTIONS (gain, regulator); `ss` = state
(heard in water, heard through junctions, the release's baseline, the last onset of firing). Founders: std and blank are SILENT (release 0,
no taste, no fast regulators, no outputs), each founder line with a flavour of its own, emitted and preferred alike (a private language per
line); founders the app makes (`founderGenome`) the same from their own stream; wild founders (group `signal`) draw everything (release
anywhere in 0..1 for half of them, the preferred flavour their own or anywhere, tuning 0.2..3, each regulator fast one time in four, each
release output four times in ten with the group `grn`). Births mutate them at M2's scale (rare mode: with the gene network's group):
flavours 0.05 rad, tuning 5 % (log), release 0.02, junction share 0.03, taste 0.05, a speed bit flips 0.005 x the size, the outputs' gains
as the network's, now and then one switched on or off.

RELEASE (the eat pass): `power` 0.004 energy per s at release gene 1 and output factor 1 (an engine of rate 1 costs 0.003), x each output's
factor (gene x exp(u x), at most 4), split by the junction share; paid from the battery (what it cannot pay is not released):
- into the WATER: the energy and the flavour vector onto the grid at the cell (a hormone or quorum signal: slow, wide, heard by any cell
  whose receptor matches, including the sender);
- through JUNCTIONS (`?junction=0`): only through formed junction sides (step G0) with a live neighbour across: the energy is heat at the cell
  at once, the flavour vector (shared among those sides) goes straight into each neighbour's INBOX (two words per cell slot in the heat
  buffer), read and cleared by the neighbour's gene network pass the next tick (a TRANSMITTER: fast, private).

HEARING (a new dispatch, `signal`, in the gene network's pass, before the network): the inbox and the water's vector at the cell
(bilinear), each through the receptor's TUNING, heard = |v| exp(-(1 - cos(angle(v) - preferred)) / width^2) (only near-matching flavours
are heard: the moire principle again), give two new SENSES of the network: HEARD IN WATER, 1 - e^-(heard / `hearW`) (2e-4 energy per R^2),
and HEARD THROUGH JUNCTIONS, 1 - e^-(heard per s / `hearJ`) (2e-4 energy per s). In the moire genome (step G3) they sit on the sense grid's
next row (lattice spacing 0.625, angles 0.13 and 0.39; codes 25, 26), and the two release outputs on the output grid's next row (0.75), each
read by the regulator whose folded lattice beats slowest with it, as every other.
TASTE (`?sigtaste=0`): the dial (Bio.sh.y) times the heard signal's relative gradient across the cell (the same six corners, d log(heard +
floor)), added to step P3's taste: cells can follow or flee a flavour (with P3's taste on).
NEUTRAL CONTROL (`?signalnull=1`): released and paid as usual, but every cell hears the water at a random pixel and a random cell's inbox
(noise with the dish's statistics), and the taste does not steer.

### 3. Fast regulators (`?fastreg=0`)

A regulator whose speed bit is set relaxes with `tauFast` (0.3 s) instead of the network's tau (5 s). With a fast regulator between hearing
and releasing, a pulse can pass from cell to cell within a fraction of a second; with a slow one switching it back off, a cell becomes
EXCITABLE (fire, then refractory): waves and spirals through tissue are possible. Never written as a rule: only wiring makes it, evolved or
by hand.

### 4. The look

- The SIGNALS view (key V cycles to it; `?view=signals`): the signal in the water as a faint haze in its flavour's hue (soft brightness; a
  pale mist where flavours cancel), each cell in the hue of the flavour it emits, as bright as the release it asks for NOW (a quarter of
  gene 1 or more: fully lit), dim when it rests, dim grey when silent. Flavour 0 (the pipette's first) is sky blue.
- In EVERY view a cell FLASHES when it fires: its tube rings white-hot toward its colour, the inside a little lit, for a moment (Cell.motW
  bits 24..31). The flash shows what rises above the cell's own BASELINE (the release it asks for, low-passed over 1 s), so a steady
  emitter does not glow, a firing one does (a neuron-firing look). Colour by job stays the default.

### 5. Tools and the relay

- The SIGNAL PIPETTE (toy bar 'signal'; the dev toolbar 'signal pipette'; the button again turns the flavour by 60 degrees): a tap or a drag
  drops a puff into the water (0.4 energy over 2.5 R, booked as energy in) and TOUCHES the cells under it for 0.6 s: they find the flavour
  in their inboxes, as if through junctions (a micro-injection; no energy). Console: `moire.signals.drop(x, y, flavour)`, `puff(x, y,
  flavour, energy, radius)`.
- The RELAY (`src/tissues.js`, design `relay`; `?tissue=relay`; the cells zoo's `relay` (tap: a few cells), `relay sheet` (a disc of 160)
  and `relay ring` (150) buttons; `moire.tissues.place('relay', { n, shape: 'disc' | 'strip' | 'ring' })`): ONE genome, hand-wired as a
  scientist would, whose moire-genome lattices (found by a search over placements near the junction sense; the cached links are the derived
  ones, so `?g3=0` runs the same) derive: r0 RELEASE (fast; both release outputs read it with gain -8, so the cell releases only when r0
  drops) = {r1 +2.6, heard through junctions -2.5, r2 -2.2}; r1 REFRACTORY (slow) = {r2 +3.2, r0 -2.7}; r2 EXCITE (fast) = {r0 -2.9, r1
  -2.3, heard +1.5}; biases 1, 0, 1. Release 1, all through junctions, glue 1.5 (junctions form in a sheet), it barely crawls; a light eater.
  Touched, a cell flips (r0 down, r2 up: each the other's off-switch), fires through its junctions, its neighbours flip; r1 climbs over a few
  seconds and switches it off, and it cannot fire again until r1 has fallen: a WAVE of firing runs across the sheet with a dark refractory
  wake.
- Census (every 5 s; `moire.signals.now()`, `sig.*` columns in the experiment samples) and the SIGNALS panel line: carriers of the release
  gene, EMITTERS (releasing more than 2 % of gene 1 now; to water / to junctions), LISTENERS (the network reads a heard sense), WIRED RELAYS
  (a carrier whose carried release output is driven by a hearing regulator, or one that reads a hearing one), cells with fast regulators,
  FIRING now, the FLAVOURS among emitters (twelfths of the wheel holding 5 %), the largest lines' flavours, what is heard, and a crude WAVE
  detector: pairs of cells within 3 R that began to fire within the last 4 s, 0.03 s or more apart: distance over onset gap (median, R/s).
  Books in the line: the signal in the water, made, through junctions, faded (energy per s).

### Switches and knobs

- `?signal=0` the whole step off (no grid, no genes acting, nothing heard; the genes are carried); `?sigflow=0`, `?junction=0`,
  `?sigtaste=0`, `?fastreg=0`, `?sigmut=0` one part off; `?signalnull=1` the NEUTRAL control.
- Knobs: `?sigspread=` (4.5 R^2/s), `?siglife=` (2 s), `?sigpower=` (0.004 energy/s), `?hearw=` (2e-4 per R^2), `?hearj=` (2e-4 per s),
  `?taufast=` (0.3 s), `?sigcensus=` (5 s). Live: `moire.signals.params` (also `puffAmount`, `puffRadius`, `puffFlavour`, `pokeTime`,
  `pokeHear`), `moire.signals.look` (haze, flash, fill, saturation); the rules panel's group "Signal substance (step Q1)".
- Old snapshots (no `signals.params` saved) load with the signal OFF and say so; main's last layout (96-word cells, 224-word genomes)
  widens; a Q1 snapshot keeps the signal's blocks (`sig.A`, `sig.X`, `sig.Y`) and books.

### Words and layout (for merges)

Bio 224 -> 240 floats (`sg` 224..227, `sh` 228..231, `so` 232..235, `ss` 236..239); Cell unchanged (motW bits 24..31: the flash); GrnP
192 -> 208 bytes (`q1`, words 48..51; word 39 still free); the gene network's bind group + binding 6 (the heat buffer) and 7 (SigQ, 80
bytes); EatP + `q1[2]` (word 500, 2032 bytes); Draw + `q1` (words 368..371, 1488 bytes); LEDGER_WORDS 47104 -> 47616 (LG_SIG); heat
buffer + 6 grid blocks + the inboxes (2 words per slot) behind the water's; sources 25 -> 27 and outputs 20 -> 22 while the step is on (the
G3 derivation's loop bound and output grid follow); the founders' signal genes come from their own random stream (`qrng`), so a seed's
other genes stay as they were.

### Results (EXPERIMENTS.md "A signal substance"; one seed: hints unless said)

- THE RELAY SHEET (lab, `?tissue=relay&cells=400&mut=0&life=0`, a touch of the signal pipette at its edge): a WAVE of firing crosses the
  400-cell disc in about 10 s, a thin white flash at its front, the cells behind it lit (firing) and then dark (refractory), all at rest
  again ~12 s later; the census's onset detector gives a median pulse speed of 4.1-5.6 R/s.
  The design came from a small model of the same equations (`tools/q1_relay_sim.py`: 1 / 0 / 1 for the biases travels and
  recovers; with the refractory regulator fast too no setting does) and a search over lattice placements (`tools/q1_relay_design.py`).
- EVOLUTION (10 min, seed 3, the default dish and the wild colonies, each against `?signalnull=1`): the signal is taken up as material but
  not (yet) as a tool. In the default dish the silent founders' release gene drifts up (292 of 408 cells carry some at 10 min; 253 of 332 in
  the null), fast regulators spread (317 vs 202 in the null: a hint), a quarter of the cells listen and a few dozen are wired as relays, no more
  than in the null; the colonies (wild: everyone releases) the same story. No travelling waves in any evolving dish. Hints: receptors got
  WIDER where the signal is real (tuning 1.08 vs 0.57, 2.04 vs 1.68), the colonies' taste dial went negative (-0.25 vs +0.46 in the null).

### What it looks like (pictures: `experiments/keep/q1/`)

- `relay-wave-400cells-signals-view.jpg` (the money shot) and `relay-wave-t14-signals.jpg`: the relay sheet 1.5 s apart after a touch at
  its left edge (the pipette's puff a blue glow there): a bright sky-blue arc sweeps right, the cells behind it dim again (refractory).
  `relay-wave-400cells-job-view.jpg`: the same in the default colour by job: only the FLASH shows, a white front crossing the sheet.
- `default-10min-signals.jpg`: the default dish after 10 minutes in the signals view: a warm haze of released signal round the colony,
  cells in many hues (each line's flavour, drifting). `colonies-10min-signals-before-toning.jpg`: the wild colonies, everyone releasing: a
  bright, busy field (the view was toned down after it). `firefox-colonies-signals.jpg`: the wild colonies in Firefox, each colony its own
  flavour's hue, one wrapped in its own signal haze, a small relay group placed at the left.

### Checked

- Off equals main: `?signal=0` against main aadc3f8 (an export), default 300 s: seed 3 1978 / 1745 / 1556 / 1234 / 783 / 454 / 244 cells
  every 30 s to 3 min, 164 at 5 min, against main's 1978 / 1752 / 1561 / 1239 / 768 / 467 / 276 and 226; seed 7 1976 / 1788 / 1627 / 1469 /
  1041 / 502 / 247 and 146 against 1976 / 1784 / 1627 / 1455 / 1037 / 499 / 261 and 166 (the same founders' crash; runs of the same seed
  vary by tens of cells after the crash, as in every step's check). Q1 on (founders silent): 201 and 194 at 5 min.
- Books: atoms and carbon rounding 0 in every Q1 run; energy rounding at most 0.03 against 3.7e6 of energy in (a 40-cell lab releasing
  0.14 energy per s: -0.0004); a pipette puff test 0.004-0.007 against 2e5.
- Snapshots: main aadc3f8's (96 / 224 words) loads exact with the signal OFF and the note; an old tissue-lab one with the note; a Q1 snapshot
  saved one second after a puff reloads exact with its signal in the water (0.59 energy, fading as before) and the same rounding.
- Headed Firefox (the wild colonies in the signals view, a puff, a relay group placed): runs, no errors, rounding -0.0015. Phone size (390 x
  844, Chrome): runs, the relay wave travels after a touch, the toy bar's twelve tools wrap onto three rows. No console errors in any run.
- The toy's signal tool driven by pointer events: one puff and a touch per tap; a touch of the flavour the relay hears starts the wave, one
  of another flavour (180 degrees off) does nothing (the tuning).

### Speed

GPU free, 2000 cells, default seed 3, 150 s at MAX: Q1 on x2.48 / x2.47, `?signal=0` x2.48 / x2.57, main aadc3f8 x2.53: about 2 % slower (the
signal's two substeps per tick, the extra dispatch, the bigger genome record). With the first spread (6 R^2/s, four substeps) it was x2.28 /
x2.35, hence 4.5.

### Known issues

- One seed and 10 minutes for evolution: every evolutionary number is a hint. The release gene starts at 0 and cannot go below it, so it
  drifts up by itself; compare with the null, not with zero.
- Junctions rarely form in evolving dishes (35-435 cells with one), so the transmitter route is little used there; the relay sheet needs
  its glue (1.5).
- The relay's pulse is ~5 s long (the slow regulator is the network's tau, 5 s): the firing band is wide (about 20 R at 4-5 R/s); a third
  speed would make narrower bands. `?grntau=` changes every slow regulator in the dish.
- The signal pipette's flavour must match what the cells prefer (the relay's is 0, the pipette's first); the toast says which flavour is
  picked. The touch carries no energy (a hand's stimulus, like the stress button).
- The flash is drawn in the neon and flat looks; the harmonic look does not show it. The signals view's haze is a veil in busy dishes by
  design (alpha at most 0.45).
- Placing a relay strip or ring needs free slots and room: in a crowded dish the cells are pushed into a ball.

## Step L1: the tissue lab (muscle, nerve, skin)

BUILD QUEUE item 6a6d (the user, 2026-11-24: "let's create a tissue lab, that we pre design cells and try to create a muscle for instance,
with nerves and skin, as simple as it is, as long as it is cohesive"). Hand-designed genomes are the scientist's hand; every capability they
use is a general gene or gene-network output any cell could evolve. One new capability (CONTRACTION), four hand-wired designs, a layout that
builds them into one organ, a lab dish for it, a poke, measures. Code: `src/contract.js` (contraction: switches, census, CONTRACTION panel
line), the "step L1" parts of `cell_common.wgsl` (`con_drive`, `shape_cap`, SH_CON bits), `cell_step.wgsl` (the shortening, the pull through
junctions), `cell_eat.wgsl` (its upkeep), `cell_grn.wgsl` (its mutation), `src/grn.js` (the 23rd output), `src/tissues.js` (the designs),
`src/organ.js` (layouts, groove, poke, measure, twitch, place, ORGAN panel line), `src/culture.js` (preset `organ`, the 'organ' spread),
`src/cells.js` / `src/app.js` (a laid-out cell's front and starting stretch), `src/zoo.js` (organ buttons), `src/actions.js` (rules panel
group), `tools/l1_pacemaker.py` (the pacemaker's model).

### 1. Contraction (`?contract=0`)

- GENE: Bio.tb.y, 0..4, founders 0 (Bio.tb.yzw were spare). The gene network's 23rd output, CONTRACT (gain tb.z, regulator tb.w; not
  addressed by lattice in the moire genome: it keeps the regulator it is wired to), multiplies it: drive = min(gene x exp(u x), 1).
- SHAPE: the drive takes CON_MAX x drive (half ln 4) off the stretch the cell asks for along its FRONT (S1's axis): a 4:1 spindle at drive 1 is
  round, a round cell flattens across its front. Its CAPSULE (the contacts' body) shortens with it (`shape_cap`): before that a packed
  spindle's outline was held by its tile's walls, which sat at its old capsule, and nothing changed.
- PULL (`?conpull=`, 0.3; 0 = the shape alone): the contractile machinery is anchored in the junctions, so a contracting cell pulls each
  JOINED partner (a formed G0 junction) toward itself along its own axis (x |cos| of the contact to the axis: the poles pull, the flanks
  hardly) and is pulled back as hard. In a chain of contracting cells the pulls cancel in the middle and the ends draw in: the bundle
  shortens as a whole. Without it, G0's glue (reach 1.15 x the contact distance) let a shortening cell's neighbours fall behind.
- COST: `cost` 0.01 energy per s at drive 1 from the battery (the eat pass's upkeep, as heat: booked); an empty battery cannot contract.
- MUTATION: with the gene network's at births (the gene's step 0.02, the gain's as the network's, now and then pointed at another regulator,
  switched on at a random gain or off), own random draws, only while on.
- NULL `?contractnull=1`: the genes drift, nothing contracts, nothing is paid. `?contractgrn=0`: the gene alone (tonic).
- Needs the cell shape (step S1). Census every 5 s (`?concensus=`): contracting now, mean drive, carriers, wired, cost per s.
- Not in the job colours: contraction is not one of the six job scores (a seventh would need state words); a contracting relay flashes
  anyway (its release), and its outline rounds visibly.

### 2. The designs (src/tissues.js; one genome each, one organism: they share the identity words)

All four share the key (full glue likeness), the receptor and the self marker (they are kin), no field push (push gene 0), glue 2.5,
motility 0.05; each its own founder id (740..770).
- MUSCLE: the Q1 relay (it fires on what it hears through its junctions and passes it on), a 4:1 spindle, contraction gene 3 read from the
  release regulator r0 inverted (gain -8: ~0 at rest, 0.25..0.7 firing, so drive ~1 while it fires). Biases 0.6 / 0.5 / 1.5 (the sheet
  relay's 1 / 0 / 1 needed two firing neighbours; the nerve's 0.3 / 0 / 2 made a packed muscle re-excite itself into a lasting tetanus),
  starting at its own rest.
- NERVE: the same relay as a 4:1 spindle, more EXCITABLE (biases 0.3 / 0 / 2): in a chain a cell hears only the one before it, split over its
  junction sides; the relay's model on one row (tools/q1_relay_sim.py, a row of 12) carries a pulse along and back to rest with 3 to 5 sides
  only there. Two staggered rows.
- SKIN: flat (2.5:1 along the surface), a full crust wall, thickness x 2.5, stiffness gene 3, a light eater, silent.
- PACEMAKER: six regulators at ONE lattice address in three pairs a third of a turn apart in phase: with the moire genome's phase offset
  (chi = pi/4) the derived links run one way round (each pair inhibits the next at -3.9, its twin excites it at +2.8, backward links under
  wMin): a doubled REPRESSILATOR. One link is capped at |w| 4 (a loop gain of 1, too weak to oscillate); the twins double it. In the model
  (tools/l1_pacemaker.py) r0, r1 fast and the rest slow give a period of ~12 s; the releases read r0.

### 3. The organ and its lab (`?tissue=organ`, preset `organ`)

- LAYOUT (src/organ.js, the culture's 'organ' spread: each cell's place, genome and front, its spindle laid out at full length): MUSCLE a
  bundle of 5 staggered fibres of 6 spindles end to end (28 cells), the NERVE two rows along its top (13 cells), one cell longer than the
  bundle, its free end over the bundle's left end, the SKIN a stadium of flat cells round all (22; 63 cells in all).
  `?organ=ring` a BEATING RING (a loop of muscle end to end, a second loop inside, skin outside, a trigger cell or with `?pacemaker=1` the pacemaker), `?organ=worm` two bundles side
  by side, each with a nerve on its outer side. `?fibres= ?olen= ?oasp= ?oglue= ?ocon= ?organangle= ?stagger=0 ?skin=0 ?pacemaker=1`.
- THE LAB DISH (the preset's query, each a URL option): no mutation, no births or deaths, light everywhere, no night, the signals view; a
  GROOVE of porous walls along both long sides (G0b: they stop cells, not water or substances; `?groove=0`); STILL WATER (`currents=0`: the
  currents sheared the organ apart, cells moved 0.1..0.85 R/s); FREE GLUE (`wallcost=0`: the glue above 0.5 per side costs linkers the
  founders do not have); junctions stretch 15 % before they tear (`tearat=0.15`: at G0's 5 % the spindles' end-to-end junctions tore faster
  than they formed, 60..100 sides torn of 168); S1's TORQUES OFF (`shapetorque=0`: off-centre contacts turned the bundle's fibres out of line
  within 8 s, order 0.97 -> 0.16); the signal's release 0.006 per s (`sigpower`: at 0.004 a pulse along the nerve died out as often as not,
  at 0.008 the muscle fired by itself). No warm-up (`?warmup=`): the organ starts as laid out.
- POKE: `moire.organ.poke()` (the signal pipette's touch, 1.8 R, at the nerve's free end; or the toy's signal tool anywhere). `measure()`:
  cells per design and alive, the bundle end to end (with the cells' lengths) and the cells' summed length, firing (the release regulator
  r0 low: the flash shows only onsets), drive, junctions formed and torn, the fibres' order. `twitch()`: poke and follow (shortening %, the
  nerve's speed, junctions torn). `place(kind)`: lay an organ into a living dish (the cells in its footprint moved out to its rim: nothing
  dies, the books untouched; the zoo's organ buttons). `release()`: mutation and the life cycle on. The ORGAN panel line.

### 4. What it does (seed 3, the organ lab; `experiments/conditions/l1/`)

TWITCH: at rest the organ lies still in its groove, the muscle's spindles about 3:1 (4:1 laid out: a spindle in contact shortens by
itself, its poles meeting its neighbours' walls). A touch of the nerve's free end at 6 s: the nerve's two rows light up cell by cell
(~6 R/s), the muscle under it is recruited from the left (2 cells contracting 0.5 s after the touch, 15 at 4 s, all 28 at 7 s), each
spindle rounding to ~1.4:1 and pulling its neighbours in through the junctions: the bundle end to end 21.1 -> 18.4 R (12 % shorter), the
cells laid end to end 30 % shorter, at ~6 s after the touch; relaxed again by ~14 s after it (19.7 R, spindles back to ~2.6:1). No
junction tore (15 % stretch); all 63 cells alive. Sometimes a second contraction follows ~18 s later by itself (the muscle re-excites).
Pictures (`experiments/keep/l1/`): `twitch-strip-signals-view.jpg` (six frames, 6 to 18 s: the flash runs in from the left, the spindles
round up in a widening blue patch, all but three of the muscle at the peak, relaxing), `twitch-clip-6-20s-x2.webm` (the same twitch as a
clip), `organ-rest-vs-contracted-neon.jpg` and `-harmonic.jpg` (thin spindles in rows at rest; chunky, rounder cells at the peak),
`firefox-organ-poked.jpg`. A second run of the same twitch (`l1-pics2`): 26 of 28 contracting at 10 s after the touch, end to end -16 %,
cells -29 %.
RING (stretch goal, `?organ=ring&pacemaker=1`): the ring has no lumen to hold it open and tightens into a knot (mean radius 8.8 -> 3.9 R in
50 s); poked, 3 .. 13 of its 30 muscle cells contract. With the pacemaker it fired once, at ~45 s (19..23 cells contracting); the model's
12 s period was not seen. WORM (`?organ=worm`): its pokes started nothing (no nerve fired): not working.
PLACING into a living default dish (`place('muscle')` at 20 s): the room is cleared, all 63 cells laid out; poked at 26 s the muscle fires
and contracts (17 of 27 at 34 s, end to end 17.2 -> 12.8 R), but outside the lab (currents, S1's torques, births and deaths) the fibres
lose their line in seconds (order 0.32 -> 0) and 7 of 63 cells died within 20 s.
RELEASE (`release()` at 10 s: mutation and births and deaths on; 3 min, seed 3): the organ stays in its groove but loosens: cells die
first (63 -> 44 by 70 s), then the muscle and nerve lines divide (79 cells at 200 s: 40 muscle, 27 nerve, 12 skin: the skin's walls cost
it), the fibres lose their line (order 1.00 -> 0.67 at 100 s -> 0.31 at 190 s) and it widens (5.4 -> 9.5 R); from ~2 min the muscle
contracts again and again by itself (18..25 of 30..40 cells at once), a poke adds little.

### Checked

- Off equals main: `?contract=0` against main d3b405f (an export), the default dish 300 s, cells every 30 s: seed 3 1978 / 1747 / 1553 / 1238
  / 772 / 441 / 232 to 3 min and 187 at 5 min, against main's 1978 / 1750 / 1550 / 1239 / 783 / 457 / 269 and 315; seed 7 1976 / 1792 / 1630
  / 1444 / 1031 / 500 / 261 and 144 against 1976 / 1781 / 1615 / 1445 / 1036 / 505 / 266 and 173 (the same founders' crash; after it runs of
  one seed vary by tens of cells, more at seed 3 here). L1 on (the default; the gene drifts up from 0 at births): 200 and 184 at 5 min; at 5
  min 65 / 48 carriers, 24 / 29 contracting now, costing 0.08 energy per s in the whole dish.
- Books: atoms and carbon rounding 0 in every L1 run; energy rounding at most 0.05 (default dishes, 300 s), 0.002 (the organ, reloaded).
- Snapshots: main d3b405f's loads exact (no notes: it has every setting); an old tissue-lab one loads, contraction off and a note (as it
  ran); an organ snapshot saved mid-twitch reloads exact, rounding 0.0016.
- No console errors in any run. Headed Firefox (the organ lab, poked: the twitch runs) and phone size (390 x 844: the organ wider than the screen at x3; runs, the
  touch works) without errors.
- Speed (2000 cells, the default dish, seed 3 / 7, 300 s at MAX, GPU shared): L1 on x2.74 / x2.89, `?contract=0` x2.81 / x2.89, main
  x2.69 / x2.90: within run spread (the contraction adds a few multiplications per cell and contact).

### Known issues

- The organ is a lab piece: its LAB DISH matters (groove, still water, free glue, 15 % junction stretch, S1's torques off, signal power
  0.006). In the default dish the same cells lose their line within seconds.
- Excitable relays sit near a threshold: the same poke may start a pulse or not (the hearing is spiky: a resting cell's tiny release
  arrives as whole counts), and the muscle sometimes contracts again by itself.
- Contraction is slow and soft: a twitch takes ~6 s to its peak (the relay's slow regulator sets the pulse) and the bundle shortens 12 %
  end to end while its cells shorten 30 % (the rest is gaps opening and cells widening against the groove).
- A spindle in contact rests at ~3:1, not the 4:1 it asks for (S1's outline meets its neighbours' walls).
- The ring tightens into a knot (no lumen), the pacemaker fired once in 60 s, the worm does not move: stretch goals not reached.
- The contraction output is not addressed by lattice in the moire genome (it keeps its wired regulator); not one of the job colours.

## Step T2: tendrils, bone, tendons

BUILD QUEUE item 6a6e (the user, 2026-11-24, after the L1 organ: "Tendrils, and possibly a simple skeleton tissue? With tendons"). Two new
general capabilities any cell could evolve (founders 0, each with a neutral control), then lab designs that use them (the scientist's
hand): bone, tendon, anchor, joint, pili, and a LIMB whose joint bends when its nerve is touched. "Tendon", "bone", "ligament" are only the
names of hand-set genomes; no rule names them. Code: `src/tendrils.js` (switches, knobs, the passes' setup, provision, startOf, census,
TENDRILS/BONE panel line, drawing), `src/shaders/tendril.wgsl` (the tendrils: tforce, tapply), `src/shaders/tendril_draw.wgsl` (tendrils
and bone drawn), the "step T2" parts of `cell_common.wgsl` (Bio words 240..255, SH_TEN.. bits, `t2_want`, `t2_retract`, `t2_mineral`),
`cell_grn.wgsl` (their mutation), `cell_eat.wgsl` (upkeep, the mineral wall, its effects, spills, splits, books), `cell_carbon.wgsl`
(the tendril pool: `cb_tendrils`, spills, splits, digestion, books), `src/grn.js` (outputs 24..26), `src/tissues.js` (designs),
`src/organ.js` (the limb, its joint measure), `src/culture.js` (presets limb, pili), `src/app.js` (placed cells get their pool and
mineral), `src/snapshot.js`, `src/actions.js` (rules panel group), `src/zoo.js` (buttons), `src/lab.js` (gene names).

### 1. Tendrils (`?tendrils=0`)

- GENES (Bio 240 -> 256 floats, words 240..255; founders 0): REACH (each tendril's full length, 0..2.5 R; 0 none), COUNT (1..4), PLACEMENT
  (rad from the FRONT: where the first sprouts), SPREAD (0..1: the turn between two, x 2 pi / count: 0 all at one pole, 0.5 with two = both
  poles, 1 evenly round), STIFFNESS (a log factor -2..2: THICKNESS, so carbon per R, stiffness and breaking strength all x e^s), RETRACTION
  (0..1), FLOOR GRIP (0..1). The gene network's 24th output GROW scales the reach, the 25th RETRACT the retraction (gains and regulators in
  Bio.tq; not addressed by lattice in the moire genome, as contraction). They drift at births in the gene network's pass (own draws, only
  while on or in the null).
- MATTER: tendrils are built of CHAIN CARBON: the eat pass keeps a TENDRIL POOL (carbon word 23, units of 4 carbons with the enzymes' frame
  hands, `cb_tendrils`), built toward 0.004 carbon per R x e^s x count x reach at the builders' rate (the battery paying the sparks), the
  excess falling back into the granules. A tip grows only as far as the pool reaches. The pool goes back to the dish as tar with the cell,
  a daughter takes her share, a predator digests it into its granules; it counts in the carbon books and is kept in snapshots (the ropes
  themselves regrow after a load). With carbon off they need no carbon.
- GROW: a SPROUT at placement + slot x spread x a turn / count from the front (wandering 0.3 rad), growing at 1.2 R/s from the outline
  (its exact honeycomb rim).
- GRIP: the TIP grips the first thing it meets: another cell's outline (the grip point kept in that cell's own frame: angle from its front
  and share of its rim, so it follows the outline as the cell turns, stretches or contracts), an obstacle (G0b: where a cell may not go;
  `?twalls=0`), the dish's edge (`?tedge=0`), or, at full length, the FLOOR (the floor grip gene's chance per s x 1.5).
- ROPE: a gripping tendril pulls both ends together when stretched past its rest length (k 6/s x e^s, at most 0.4 / dt: stable), never
  pushes; equal and opposite (the same fixed-point counts added to one cell's accumulator and taken from the other's; a rope on the floor
  or a wall pulls its cell alone), applied as an overdamped displacement F dt (at most 0.3 R a tick; nothing booked: no velocity changes,
  as G0b's hard limit), each body turned by its off-centre pull (`?ttorque=`, 1 = derived as the glue's torque).
- BREAK: above 3 R/s x e^s the rope lets go and the tendril regrows from its root.
- RETRACT (`retract` gene x the 25th output, a battery above 2 %): the rest length is pulled in at 1.5 R/s x drive; held at least 0.8 s and
  fully in (0.15 R), it lets go and sprouts again: PILI's twitching (grip, drag the cell to the anchor, let go, reach out again).
- COST: upkeep 0.0006 energy per s per R wanted (x e^s), the retraction 0.004 per s per tendril at drive 1, both from the battery as heat
  (the eat pass's upkeep: booked); the carbon's sparks as every build.
- NULL `?tendrilnull=1`: the genes drift, nothing grows, nothing is paid. `?t2grn=0`: the outputs do not act.

### 2. Bone: the mineral wall (`?mineral=0`)

- GENE: MINERALISE (Bio.tk.w, 0..1, founders 0) x the 26th output (Bio.tm).
- The eat pass moves RUST Gt (the most settled compound of the C12d table: heavy giver + light taker) out of the stock into the MINERAL WALL
  (stock word 31) toward 0.5 units per R^2 of the cell's area x the drive, 3 % of the shortfall per s (slow), each unit paying 0.4 energy
  from the battery (costly; as heat); an excess (the drive fell) dissolves back at 1 %/s. Still the same atoms: they count with the cells'
  Gt in the books, go back to the dish as Gt when the cell dies or bursts, a daughter takes her share r / (r + r_parent).
- HARDNESS (held / a full wall for the cell's size): the sides' stiffness is taken toward a full crust wall's (LIP_KMAX) by it, the
  junctions' glue x (1 + hardness) (`?minglue=`), and the outline's wobble is damped (tendril.wgsl, 30 % a tick at hardness 1: the
  outline is held).
- NULL `?mineralnull=1`.

### 3. The look

- NEON: thin neon tubes in the cell's job ink (a tendril is a part of the cell): a free tendril curls a little as it reaches out, a rope
  runs straight from its root to its grip while taut (brighter with its tension), sags while slack; a bright white-hot dot at the grip.
- HARMONIC (key backquote): collagen-like ORANGE SHG fibres, yellower where pulled taut; the grip a yellow-orange knot.
- BONE: faint ivory LAMELLAE, concentric rings round a small dark canal (as an osteon), as bright as the cell is hard; harmonic: orange.
- `?tdraw=0`: not drawn.

### 4. The designs and the labs (src/tissues.js, src/organ.js)

- BONE (round, mineralise 1, glue 4, full crust wall, thick, stiff; its OWN KEY, so bone glues to bone and not to the muscle sliding over
  it), ANCHOR (a bone with one short thick tendril away from the muscle that grips the FLOOR: the rod nails itself to the dish), JOINT (a
  bone with two thick tendrils across the joint's gap that grip the other rod's end cell: the LIGAMENT), TENDON (a 2.5:1 spindle whose
  two pole tendrils grip what they touch, stiffness 2), PILI (three long tendrils round it that grip the floor, retract and let go).
- LIMB (`?tissue=limb`, preset `limb`; `?bonelen= ?limbgap= ?antagonist=1`): two staggered double ROWS of 5 bones (the left rod's lower
  row anchors), a 1.6 R JOINT whose lower row's end cells are joint bones (their tendrils the ligaments: a hinge on the far side from the
  muscle), a 2-fibre MUSCLE of 3 L1 spindles 1.4 R above the rods, laid out at the ~2.8:1 they settle to, a TENDON from each end of the
  bundle steeply down to the rod below, the L1 NERVE on the muscle's outer side (its free end out over the left rod), a SKIN cover. 34
  cells. The lab dish as the organ's (still water, free glue, 15 % junction stretch, no S1 torques, signal power 0.006, no evolution, light
  everywhere) without a groove: the anchors hold it.
- `moire.organ.poke()` (the nerve's free end), `measure()` (+ the JOINT: each rod's principal axis, the BEND in degrees, + toward the
  muscle's side; the tendons' ropes gripping and their tension; the anchors' floor holds; the ligaments), `twitch()` (+ the joint's flex,
  the largest tension), `place('limb')` (into a living dish; the zoo's 'organ: limb'), the ORGAN panel line with the joint.
- PILI lab (`?tissue=pili`, preset `pili`): 40 crawlers scattered, the design's three tendrils.
- Lab cells start with their tendril carbon and their rust (`moire.tendrils.provision()`, booked in); the add-cell tool gives any placed
  genome the same (`Tendrils.startOf`).

### 5. What it does (`experiments/conditions/t2/`, runs `t2-*`; one run per setting: hints)

LIMB (settled 20 s, then the electrode on the nerve's free end and the muscle's end; the joint every 2 s; seeds 3 and 7, each against a
run with no poke): the nerve fires, the muscle is recruited (6 of 6 cells within 3 s, firing ~10 s), the bundle shortens (end to end 9.5 ->
7.4 R), the tendons pull and the right rod swings toward the muscle about its pivot: the bend 17.6 -> 37.3 degrees in 9 s (seed 3; 50.7 at
17 s), 13.6 -> 36.3 (seed 7; 45 at 15 s). It stays bent after the muscle relaxes (nothing pulls it back). But the joint also CREEPS
without a poke: 14 -> 27.4 degrees over the same 9 s (seed 3) and 19 -> 30 (seed 7), from ~0 at the start. So a twitch adds about 6..12
degrees to a creep of 11..13 in those 9 s (roughly doubling the rate); the creep is the soft muscle bundle settling against the tendons
(the dish's pull to the centre squeezes it) and the free hinge. No junction torn, all 34 cells alive, the anchors held (4 of 4) and the
ligaments too (4 ropes) in every run; the tendons' ropes stay below 4 R/s (well under the 22 R/s that breaks them). The seed-7 control
fired by itself at ~35 s (the L1 relays' known self-firing).
ANTAGONIST (`?antagonist=1`, 50 cells): the flexor's poke flexes it 15.9 -> 32.6 degrees in 11 s; the extensor's poke at 40 s fired
nothing (0 of 6) and the joint drifted back 26.8 -> 22.7: not working.
PILI (40 crawlers, 40 s): about 20 tendrils a second let go fully retracted and sprout again, 25 floor grips and 14 breaks a second (a
retracting rope often snaps before the cell has reached its anchor: the snap is part of the twitch); at 40 s 49 of 120 tendrils hold the
floor, 9 hold another cell, 62 reach out; cells jerk from anchor to anchor and now and then two tie themselves together.
EVOLUTION (quick look, the default dish 10 min, seed 3, against both nulls): the genes drift up from 0 at births; at 10 min 139 of 225
cells grow tendrils (111 ropes on cells, 35 on the floor or edge), reach mean 0.50 R against 0.27 in the null, the mineralise gene 0.29
against 0.15, 21 cells hard (hardness above 0.5); fewer cells than the null (225 vs 419; one run). A hint that tendrils and bone are kept,
not a result.
Pictures (`experiments/keep/t2/`): `limb-rest-neon.png`, `limb-flexed-neon.png` (the rods as two staggered rows of ivory-ringed bone, the
right one swung down toward the muscle), `limb-rest-harmonic.png`, `limb-flexed-harmonic.png` (orange osteon rings in the bone, striated
muscle spindles, green rims), `pili-neon-zoom.png`, `pili-harmonic-zoom.png` (crawlers with three tendrils, grip dots; orange SHG fibres
with knots at the grips), `evolving-default-10min-zoom.png` (an evolving dish at 10 min: hairy cells), `firefox-limb.png`.

### Checked

- Off equals main: `?tendrils=0&mineral=0` against main 616d266 (an export), the default dish 300 s, cells every 30 s: seed 3 1978 / 1756 /
  1561 / 1233 / 783 / 442 / 243 to 3 min (main 1978 / 1751 / 1555 / 1225 / 756 / 440 / 249), 118 at 5 min (main 293); seed 7 1976 / 1786 /
  1633 / 1448 / 1031 / 500 / 248 (main 1976 / 1776 / 1622 / 1451 / 1038 / 499 / 268), 160 at 5 min (main 163): the same founders' crash;
  after it runs of one seed vary (as in L1). On (the default; the genes drift up at births): 180 / 143 at 5 min; at 5 min 50 / 30 cells grow
  tendrils, 17 / 11 ropes on cells.
- Books: atoms and carbon rounding 0 in every run (on, off, labs); energy rounding at most 0.03 (main's runs 0.04).
- Snapshots: main 616d266's (t 60 s) loads exact with tendrils and bone off and the note "saved before step T2"; a T2 one (t 120 s, tendrils
  growing) reloads exact (its pools kept, the ropes regrow).
- No console errors in any run. Headed Firefox (the limb lab) and phone size (390 x 844, the pili lab) run.
- Speed (shared GPU, other runs at the same time: rough): the default dish 2000 cells, 300 s at MAX, on x2.66 / x2.71, off x2.84 / x2.78,
  main x2.73 / x2.78; 60 s runs with a browser running beside them: 2000 cells on x1.20 / off x1.27, 10 000 on x0.41 / off x0.38. The pass
  costs a few % at most (cells without tendrils leave it at once).

### Known issues

- The limb's joint CREEPS by itself (11..13 degrees in 9 s, 30..40 in 40 s): a poke roughly doubles the rate, it does not stand out as a
  clean twitch. The muscle is soft and its length drifts as it settles; the hinge is free. Laid out at the 4:1 the spindles ask for the
  bundle shortened by itself and the joint crept 30..50 degrees with no poke; with no pull to the centre (`?limbsqueeze=0`) the bundle
  loosened, its junctions did not form and a poke fired only 2 of 6.
- A stronger pull through junctions (`conpull=1`) flexes harder (+39 degrees in 10 s) but the control crept +19 too; early layouts with it
  knotted the anchored rod.
- The antagonist does not work (its nerve does not fire the second muscle); a joint once bent stays bent.
- Rods are stiff only by packing and glue (central forces): a long single row would hinge at every cell.
- Ropes move cells by displacement, not velocity: their work is not in the energy books (as the obstacles' hard limit); retraction and
  upkeep are paid from the battery as heat.
- Tendrils grip anything their tip enters first, so packed tissue's tendrils grip neighbours at rest length ~0 (pili in a clump churn:
  grip, let go). The draw shows ropes only when the cell is alive and its record current; ropes are not kept in snapshots (they regrow).
- Bone needs rust Gt in the stock; in the default chemistry little is there (the lab provides it), so evolved bone is rare.

## Step H2: a home screen

The user, 2026-11-25: "we need the home screen of the app to either go to tissue lab or to culture dish". Nothing here changes a rule, a
design or a world: the home screen is a small page in front of the dish. Code: `src/home.js` (the home screen), `src/labs.js` (the tissue
lab's pieces: names, lines, hints, glyphs; read by the home screen and the toy front), the routing in `index.html` (and its styles),
`src/toy.js` (the home button, lab captions and hints, the worlds sheet's tissue lab list).

### What a friend sees

A plain link (https://trbremm.github.io/moire-cells/, no options) opens the HOME SCREEN: on black, a faint moire of two neon dot lattices
(cyan and hot pink, a few degrees apart: their beat makes large soft rosettes; the pink one turns to and fro over about a minute, by CSS
alone, and stands still with the system's "reduce motion"), the title MOIRÉ CELLS as a white-hot neon tube with a tight cyan halo, the line
"A neon petri dish where cells evolve, eat and build tissues on a landscape of moiré fields." and two big choices:

- **CULTURE DISH** (a petri dish glyph): a random generated world, exactly as a fresh load opened since 2026-11-23 (the same kinds for a
  wide and a tall screen, a random seed, the friendly line about the founders' crash at ~50 s); the worlds menu stays one tap away.
- **TISSUE LAB** (a flask): a menu of the hand-designed lab pieces, each a card with a neon glyph, its name, one line about what it is and
  one about how to poke it (a pink bar beside it):

| card | link | what it is | how to poke it |
|---|---|---|---|
| ORGAN | `?tissue=organ` | a muscle bundle of spindles, a nerve along its top, a skin round it (step L1) | the signal tool at the nerve's free end (left): a flash runs along the nerve, the muscle twitches |
| LIMB | `?tissue=limb` | two bone rods, a joint held by ligaments, a muscle with tendons, nerve, skin (step T2) | the signal tool at the nerve's free end: the muscle shortens, the joint bends |
| RELAY SHEET | `?tissue=relay&cells=400&mut=0&life=0&view=signals&zoom=2` | 400 excitable cells (step Q1) | the signal tool at the sheet's edge: a wave of flashes crosses it |
| PILI | `?tissue=pili` | 40 crawlers with three grappling tendrils (step T2) | just watch them twitch from anchor to anchor |
| LINKING | `?preset=lab` | 60 cloned cells, no evolution, no food: they link into a small tissue | watch; the touch tool stirs, the cells tool drops more |

On a tall screen (a phone) the organ, limb and relay links add `zoom=1.3`, `2` and `1` (at the lab zoom the organ is wider than a
phone and the nerve's free end, where it is poked, falls off screen).

Left out on purpose: the ring and the worm (L1: not working), the T1c designs plant, filament and biofilm (opened alone they are one big
clump of the default dish whose pattern does not show in the first minute; the filament needs `spread=line`). They stay in the zoo.

Below the choices, small and dim: "the plain open dish" (`?world=open`) and "developer mode" (`?world=open&dev=1`). Without WebGPU (no
`navigator.gpu`) a short note under the choices says the dish cannot run here and names the browsers that work; each choice then opens
the page's usual fallback message (`?go=home&nogpu=1` shows both: the note, and the choices carry `nogpu=1`).

In a lab piece the toy front names it (ORGAN, "tissue lab" where a world shows its seed, and its line), picks the SIGNAL tool for the
pieces poked with it, and says once, above the bar, how to poke it. The worlds sheet lists the tissue lab's pieces under the classic dishes
(the old "Tissue lab" classic row is the LINKING card now).

### The way home

- The toy's corner has a **home** button first (a house; then look, share, dev). It stays in the developer mode beside the gear, and the
  Developer panel has a "home screen" row too.
- Going home is a NEW PAGE at the plain link (`location.assign`), so nothing of the dish keeps running behind the home screen.
- Every choice on the home screen is a real link (a new page), so the browser's back button returns to the home screen (or to its lab
  menu), and a long press / middle click opens it in a new tab. The lab menu is `?go=lab` (the home screen's own state: a reload or a
  shared link keeps it; its "home" button and Escape go back to the start).

### Links

- No option at all: the home screen. `?go=lab`: the home screen's tissue lab menu. `?go=dish`: a fresh culture dish (the address becomes
  `?terrain=<kind>&seed=<N>` before any module reads it, plus any other option given with it, e.g. `?go=dish&look=harmonic`). `?go=home`:
  the home screen (other options ignored, except `nogpu=1`).
- ANY OTHER OPTION starts the page exactly as before (no home screen): `?seed=3`, `?terrain=`, `?preset=`, `?tissue=`, `?world=open`,
  `?entropy=1`, `?snap=`, share links, every experiment URL.
- `tools/experiment.py` always passes options (unchanged). `tools/shot.py` takes the home screen's `<body data-stage>` (`home`,
  `home-lab`) as ready: `--bare` now shoots the home screen, `--query go=dish` a fresh generated world (with the panel's `entropy=1` added
  as always), `--query go=lab` the lab menu.
- The home screen starts `src/home.js` instead of `src/main.js` through the same cache-safe start (the version.json import map; `home.js`
  and `labs.js` are stamped like every module). It needs no GPU, no shader and no worker: it shows within a second.

### Checked

Headless Chrome (`tools/shot.py`, 1280 x 800 and `--mobile` 390 x 844, touch) and headed Firefox, this machine, GPU shared with other
runs; pictures in `experiments/keep/h2/`:

- The home screen and its lab menu show within about a second (stage `home` / `home-lab`), desktop and phone (`home-desktop.jpg`,
  `home-phone.jpg`, `lab-menu-desktop.jpg`, `lab-menu-phone.jpg`); on a phone the two choices stack, each a full-width card (48 px and up
  targets), the lab cards in one column, the page scrolls.
- CULTURE DISH (`?go=dish`): a generated world (thicket seed 3763 here) with the address `?terrain=...&seed=...&dish=...`
  (`culture-dish-chosen-t4.jpg`); then the corner's HOME button at 8 s: the plain link, stage `home`, the dish gone.
- TISSUE LAB: Firefox, the home screen's Tissue lab -> the lab menu at `?go=lab` (`firefox-home-to-lab-menu.jpg`); its LIMB card -> the
  limb runs (`firefox-lab-menu-to-limb.jpg`, ~4 minutes in). Phone: the lab menu's ORGAN card tapped -> `?tissue=organ&zoom=1.3`, the toy
  names it ORGAN, signal tool lit, the whole organ on screen (`organ-phone-from-lab-menu-t170.jpg`, 170 s in). Desktop: the organ (`organ-loaded-hint.jpg`: the caption, the hint above the bar, the signal tool lit);
  the relay sheet clicked once at its left edge with the preselected tool: a wave of white flashes leaves the edge
  (`relay-sheet-poked-wave.jpg`). The limb in the developer mode: the corner keeps home and the gear (`limb-developer-mode-home-button.jpg`).
- On a phone the organ, the limb and the relay sheet fit the screen at their tall-screen zoom (`limb-phone-zoom2.jpg`,
  `relay-sheet-phone.jpg`); at the lab zoom 3 the organ was wider than the phone and the nerve's free end off screen.
- Without WebGPU (`?go=home&nogpu=1`): the note on the home screen (`home-phone-no-webgpu.jpg`); the Culture dish chosen -> the usual
  fallback message, never a blank page (`no-webgpu-choice-fallback-phone.jpg`).
- An option URL unchanged: `?seed=3&entropy=1` on this branch and on main a912aeb8 (an export), 30 simulated seconds: the same founders, the
  same panel within run spread (alive 1752 vs 1755, light in 39.5 vs 39.4 k/s, rounding 0 for atoms); the only difference on screen is the
  home button (`seed3-t30-this-branch.jpg`, `seed3-t30-main.jpg`). `tools/experiment.py` builds its URLs with options as before.
- No console errors in any run (only Chrome's usual powerPreference warning).
- Load: the home screen fetches index.html, version.json (online), `home.js` and `labs.js` and two small canvas tiles; no GPU, no shaders.

### Known issues

- A lab piece still loads the whole simulation (the shaders take as long as any dish to start; on this shared machine 1-2 minutes headless).
- The relay sheet sits in the default dish's scene (its springs and spotlight beside the sheet), as `?tissue=relay` always did.
- The home button leaves at once (no "are you sure?"): a dish left is gone, as with a reload.

## Step I1: a cell inspector

The user, 2026-11-25, after leaving a dish running and finding a striking "queen": in a big starving honeycomb colony (one clone, every
cell dark inside with the same engine marks) a few cells were round with a full green battery core and a bright halo, and the central
one sat where the colony's cells packed in spiral arcs round her, like a growth centre. Nothing let the user ask a cell what it is. The
inspector is a scientist's MAGNIFIER: it only looks. Code: `src/inspect.js` (the family tree, the read-backs, the overlay, the console),
`src/inspectcard.js` (the card), `src/shaders/inspect.wgsl` (the per-tick bookkeeping pass), `src/shaders/inspect_draw.wgsl` (the overlay),
the engine counters in `cell_eat.wgsl` / `cell_carbon.wgsl` (`ran_add`, binding 13, `src/eat.js` ranBuf), the tool in `src/toy.js`,
`src/app.js`, `src/actions.js`, the styles in `index.html`.

### How to use it

- The **inspect** button (a magnifier) at the end of the toy's tool bar, the same tool in the developer toolbar, or the key **I**.
  TAP A CELL: its card opens at the side of the dish away from the cell (on a phone: at the top or the bottom, away from it; it scrolls).
  A tap on empty water closes it; so do its x button and Escape. With the tool, a DRAG pans the view (at a zoom).
- The chosen cell gets a white ring with four slowly turning ticks (a reticle).
- **follow**: the view zooms in (to x3 at least) and keeps the cell in the middle of the part of the screen the card leaves free, until it
  dies (a drag of the view stops following).
- **family**: everyone else dims; the cell's LIVING DESCENDANTS get rings, its daughters bright gold, deeper generations amber fading
  with the generations; its MOTHER cyan, its SISTERS violet. The card adds how many of its living descendants are in each generation.
- Console: `moire.inspect.at(x, y)` (dish px), `.cell(slot)`, `.family(on)`, `.follow(on)`, `.close()`, `.stats()` (births by how,
  deaths by cause, since the page started), `.survey()` (every living cell's age, daughters, living descendants, light, neighbours and
  lifetime engine income against its battery; the rich cells against the poor ones; the cells with the most living descendants), `.tree`.

### What the card says

- The JOB (the colour by job, as the dish draws it, and how clear it is: leaning, faint) and the cell's BIRTH ID (#1234); its portrait
  (the zoo's drawing of it).
- AGE (since its birth; founders "since the start"), GENERATION (Bio.resp.z: divisions in its line, its own included), LINE (the founder
  line) with its self marker's hue as the lineage view (marker) colours it, BATTERY (share of its capacity, a bar, and how fast it changes,
  energy per s), BODY CARBON (share of what it needs to divide; with carbon on).
- FAMILY: how it was born (a founder, a division's daughter or the turnover's newborn of #mother, and whether she lives), DAUGHTERS (and how
  many live), LIVING DESCENDANTS (of how many born, how many generations deep), SISTERS.
- WHERE IT LIVES: the light on it, the oxygen (free t), fuel and trace inside, the heat against its tolerance (the gene network's senses,
  Cell.sns0/sns1).
- ENGINES, RAN vs CARRIED: each engine slot it carries, with what it RAN over the last few s of simulation (units per s) or "carried, idle";
  and how much energy the engines put into the battery and the uphill ones took out of it, against the battery's net change.
- BODY: size (R), round or how long, how many sides touch a neighbour and how many junctions are formed (glued), the membrane's integrity,
  swelling. A STATE line when it applies: bursting, starving (s), wrapping a prey, digesting a meal, being engulfed, in its stress fold,
  ready to divide.
- GENES OF NOTE: glue, crawl, heat tolerance, fidelity always; engulf, kin sparing, elongation, flagellum, cilia, chemotaxis, tendril reach,
  contraction, signal release when not 0; MEALS (cells it engulfed) when it has the engulf gene or ate.
- When it dies: "DIED n s ago: eaten by #444 / burst / starved / too hot / old age (the background death rate, higher among strangers) /
  turnover / gone", and how long it lived.

### How it knows (read-only)

- THE FAMILY TREE: every tick, right after the cells' step (its newborns still carry their mark and their mother's slot), a small pass
  (`inspect.wgsl`, two dispatches, so no thread reads an id another changes) gives every cell new in a slot a BIRTH ID and its mother's
  id, how it was born (division, turnover, or placed: a founder, a hand, a snapshot), and logs it; a cell that is gone is logged with what
  is knowable of why: eaten (its slot became a predator's ghost; the predator's meal count goes up), burst (its last tick showed the burst
  flash), starved (its starving clock ran out), heat (it was above its tolerance), else the background rate ("old age"); turnover; replaced
  (a new culture or a snapshot). The log is a ring of 4096 entries read back every 0.2 s; the page keeps the whole tree since it started
  (typed arrays by id). The card says so if the log ever ran over.
- WHAT RAN: the eat pass adds each engine slot's events, and the energy downhill engines put into the battery and uphill ones took from
  it, into the inspector's own counters (8 per slot, zeroed at a birth). Nothing in the simulation reads them.
- THE CARD'S NUMBERS: small copies of the chosen cell's words (cell, genome, stock, carbon, counters, info) into a ring of two staging
  buffers every 0.25 s of real time; FOLLOW reads its position every frame (one or two frames old). Never a stall.
- The overlay is its own render pass over the finished picture (either look): it writes the canvas's (unused) alpha as a mask, dims all
  but the family's discs, then draws the rings; a slot reused since the family list was made shows nothing (the birth id is checked live).
- `?inspect=0`: none of it (no pass, no read-back, no card; the engine counters still count, unread). The tree starts with the page: a
  snapshot loaded or a new culture starts every cell as a founder (snapshots carry no ids; nothing in them changed).

## Step SP1: speed

MAX at 2000 cells had fallen from about x16 early on to x7.4 (C12f) and about x2.7 now, and the harmonic look was only 5 to 10 % faster
than neon, so the simulation, not the drawing, was the cost. This step first MEASURES where the GPU's time goes, pass by pass, then
changes only what the table pointed at. Nothing the dish does changes (the one behaviour difference, the empty signal grid's skip,
delays a first signal by a read-back and is behind its switch).

### Measuring: `moire.speed.passes()`

- `src/speed.js`. For a few frames (default 30) the frame's command encoder is INSTRUMENTED: every compute pass a layer begins is
  handed out as a stand-in that opens one real pass per run of dispatches with the same pipeline (so the eat pass's dump, split, plan
  and eat, or the matter's spread, react and carbon, are timed apart), with GPU timestamps at its beginning and end. The same
  dispatches run in the same order with the same bindings; only the pass boundaries move. Render passes get a timestamp pair each.
- The table (console, `console.table`): one row per pass / pipeline with GPU ms per tick, ms per frame, runs per frame and share of the
  timed total, plus the same in groups (cell step, cell eat, matter, heat spread, signal grid, drawing, ...); the result object also
  has the span from the frame's first timestamp to its last. The Developer panel has a button "measure speed per pass" (summary under
  it); the F overlay shows the last summary.
- Needs the browser's `timestamp-query` feature, asked for at start where offered (`src/gpu.js`; `?timestamps=0` asks for nothing).
  Chrome and Firefox (Windows, this machine) both offer it. Chrome rounds timestamps to 0.1 ms unless its WebGPU developer features
  are on (`tools/speed.py` starts Chrome with `--enable-webgpu-developer-features`); the rounding averages out over the hundreds of
  passes a table times. Without the feature: the frame's GPU time only (`moire.speed.passes()`), or each pass left out in turn
  (`{ skip: true }`, which CHANGES the dish: a throwaway dish only).
- The start: `moire.stats.boot` (each part of the start, ms since the page began loading, to the first frame) and `moire.stats.pipes`
  (each pipeline's compile time).
- `tools/speed.py`: headless Chrome, for each configuration opens `?seed=3&speed=max&ui=0&cells=N&look=L`, records the start, takes
  the per-pass table at t0 (40 s; 10 000 cells 20 s), then the speed reached from t0 + 5 s to t1 (150 s; 60 s), from the page's own
  clocks; `--root before=folder --root after=folder` runs two exported trees interleaved. Results as JSON
  (`experiments/runs/sp1/final.json`, not committed).

### What the table said (before; default dish, seed 3, headless Chrome, 1280 x 800)

GPU ms per TICK at t0, mean of two runs (the drawing and the other once-a-frame passes are per frame, so their per-tick share depends on
how many ticks a frame carries: 1 to 2 before):

| pass group | 2000 neon | 2000 harmonic | 10 000 neon | 10 000 harmonic |
|---|---|---|---|---|
| cell step (one dispatch, one thread per cell) | 2.50 | 2.45 | 9.06 | 9.11 |
| drawing (per frame) | 2.67 / frame | 1.54 / frame | 5.59 / frame | 3.70 / frame |
| matter (spread, react, carbon, oil, tar) | 1.05 | 1.05 | 2.78 | 2.77 |
| cell eat (dump, split, plan, eat; its ledger) | 0.75 | 0.68 | 5.64 | 5.59 |
| heat spread | 0.31 | 0.31 | 0.76 | 0.76 |
| signal grid (nobody signals in this dish) | 0.23 | 0.22 | 0.74 | 0.74 |
| gene network + hearing | 0.09 | 0.09 | 0.70 | 0.70 |
| stirred water, matter paint, water surface, ledgers (per frame) | 0.48 | 0.31 | 1.82 | 1.79 |
| cell grid (count, scan, scatter) | 0.10 | 0.09 | 0.49 | 0.48 |
| tendrils (no carriers yet) | 0.08 | 0.10 | 0.44 | 0.42 |

Also found: (1) the START took ~87 s from loading to the first frame on a fresh profile, almost all of it compiling the cells'
pipelines one after the other (the eat pass's `eat` entry point alone ~40 s, the step ~30 s); (2) at MAX the GPU waited for the screen:
with frames of 20 ms the budget settled at 1 to 4 ticks a frame and the frame's span was 9 to 13 ms of GPU work; (3) the books' read-back
(sums over the grid and the cells, a 190 kB copy) ran on nearly every frame (~2 ms a frame at 10 000 cells); (4) the signal grid was
spread every tick in dishes where nobody signals; (5) census read-backs on timers cost nothing measurable (their passes never reach the
table's first 45 rows).

### What changed (each its own switch; off = today)

| change | switch (today's behaviour) | what it gave |
|---|---|---|
| Pipelines made with the ASYNC API, a module's all at once and the layers at once (the browser compiles them side by side) | `?asyncpipes=0` | start ~87 s -> ~44 s (Chrome); Firefox ~59 s either way |
| CellCore (the neighbours' lean copy) without q, qNet, efield, which no neighbour read: 120 -> 104 bytes | none (no behaviour) | cell step -5 % (2000) / -6 % (10 000) |
| An EMPTY signal grid is not spread (no energy in the water, nothing released or puffed in the last 3 read-backs) | `?sigidle=0` | signal grid 0.74 -> 0.004 ms/tick at 10 000; at 2000 cells mutants already signalled by 40 s in some runs |
| The books' read-back at most every 100 ms real time (or 240 ticks), not every frame (its counters are deltas; samples and snapshots still flush one at the frozen state) | `?ledgerms=0` | the eat ledger ran on every frame (2.14 ms each at 10 000 cells), now on 1 frame in 3 to 5 (0.50..0.65 ms per frame on average); matter and heat ledgers 0.46 -> 0.12 ms per frame |
| MAX aims at frames of 33 ms (about 30 a second, as 16x and 32x do): more ticks per drawing, less waiting for the screen | `?maxframe=20` | 2000 cells, sim 15..60 s: x2.50 (20 ms), x3.09 (33), x3.19 (50 ms) |

### Speed before / after (MAX, x real time; headless Chrome, 1280 x 800, default dish, seed 3, runs interleaved, two each)

| | 2000 neon | 2000 harmonic | 10 000 neon | 10 000 harmonic |
|---|---|---|---|---|
| before (main 3c96c3f, + the measuring only) | x2.66, x2.68 | x2.84, x2.94 | x0.626, x0.620 | x0.667, x0.659 |
| after | x3.21, x3.22 | x3.36, x3.40 | x0.781, x0.769 | x0.821, x0.830 |
| gain | 1.20 | 1.17 | 1.24 | 1.25 |
| start, load to first frame | 86.8 / 43.9 s | 86.5 / 44.5 s | 88.1 / 44.2 s | 87.6 / 44.1 s |

(2000 cells: speed from 45 to 150 s, the cells fall from ~1650 to ~450 on both sides; 10 000: 25 to 60 s, ~9050 to ~8000.) The GPU was
free of other programs during these runs (it was shared at 100 % by another program during the first measurements, which then gave
cell step 1.4..2.5 ms for the same dish: per-pass numbers taken on a shared GPU are noisy, shares less so). Both runs of each side agree
within 1 to 3 %. In headed Firefox (one run each, the first ~40 s after start): before reached sim 12.8 s, after 20.1 s; the start is
~59 s either way (Firefox seems to compile async pipelines one after another).

After, per tick at t0 (same table; the frame now carries 1.6 to 3.8 ticks): cell step 2.37 / 2.32 / 8.53 / 8.30 ms, cell eat 0.58 /
0.56 / 3.89 / 3.72, matter 1.05 / 1.06 / 2.77 / 2.77, heat 0.31 / 0.31 / 0.76 / 0.76, signal grid 0.14 / 0.22 / 0.004 / 0.002, drawing per
frame unchanged (2.67 / 1.52 / 5.58 / 3.71 ms).

### What did not help, or was not done

- BAKING SWITCHES INTO THE SHADERS: a test with the step's off-by-default features (exclusion, partner fields, relay, dipoles) written as
  constants gave cell step 8.38 against 8.74 ms at 10 000 cells (~4 %, one run, within noise), and would need a ~30 s recompile at every
  rules-panel toggle. Not built. Most features are on by default, so little would compile out.
- SLOW SYSTEMS EVERY N TICKS: only the signal grid's exact idle skip and the ledger. The candidates the table shows: the matter's reactions
  (react + carbon + tar ~0.5 ms/tick at 2000, ~10 %) could run every 2nd tick with 2 dt (the light caught per pixel x 2, the books exact);
  the spreads cannot (their substeps are set by stability, so 2 dt needs 2 substeps); the gene network is 1.5 to 3 %. Not done in this
  step.
- SPLITTING THE EAT FUNCTION: its `eat` entry point is now the start's longest compile (~40 s); splitting it into passes would mean moving
  its locals into buffers: not done.
- The cell step is one thread per cell running ~2000 lines with ~1 kB of genome and a ~400-line neighbour loop; at 2000 cells it is
  partly latency-bound (2000 threads cannot fill the GPU), at 10 000 throughput-bound. A real gain there needs a restructure (e.g. a
  separate neighbour pass), not a switch.
- The census read-backs: not worth a change (see above).

### Checked

- Guards (`experiments/conditions/sp1/guard.json`, `tools/experiment.py`, default dish seeds 3 and 7, two runs a side, cells alive every
  30 s to 180 s): before s3 1978/1755/1562/1226/766/449/228 and 1978/1755/1555/1256/793/499/314, after 1978/1754/1560/1225/763/453/245
  and 1978/1748/1559/1238/769/449/258; before s7 1976/1789/1629/1457/1012/498/263 and 1976/1785/1630/1458/1027/492/262, after
  1976/1788/1634/1460/1020/477/251 and 1976/1798/1635/1469/1037/513/269. Atoms, charge and carbon rounding 0 in every sample on both
  sides; energy rounding at most 0.018..0.028 before, 0.020..0.026 after.
- All switches off (`?asyncpipes=0&sigidle=0&ledgerms=0&maxframe=20`): start 87.7 s, frame budget 20 ms, the signal grid spread, loads and
  runs.
- The old snapshot (`?snap=experiments/runs/c10/c10-evo-on_s3/snapshots/end.json`): loads and runs; its energy rounding +59.7 is the same on
  the old build (+59.7).
- Headed Firefox: runs, timestamps offered, the per-pass table works, no console errors. Phone size (Chrome 390 x 844): runs, the toy front
  as before. No console errors in Chrome either.

### Files

`src/speed.js` (the measuring), `tools/speed.py` (the headless speed runs), `src/gpu.js` (`computePipe`, `renderPipe`, `allPipes`, the
timestamp feature), `src/main.js` (the hooks, `?maxframe`, `?ledgerms`, the layers made at once), `src/heat.js` (the ledger's rate),
`src/signals.js` (the idle grid).

## Files

- `index.html`: page, styles, safety-net message if the scripts do not start; the start: the home screen (no options) or the dish
- `src/home.js`: step H2, the home screen (culture dish or tissue lab, the faint moire behind); `src/labs.js`: the tissue lab's pieces
  (names, lines, hints, glyphs; read by the home screen and the toy front)
- `src/speed.js`: step SP1, `moire.speed.passes()` (GPU time per pass and pipeline, by timestamp queries; a fallback without them);
  `tools/speed.py`: headless speed runs (start, per-pass table, MAX speed; before/after folders interleaved)
- `src/inspect.js`: step I1, the cell inspector (the family tree from `src/shaders/inspect.wgsl`, the read-backs, follow, survey, the
  overlay `src/shaders/inspect_draw.wgsl`); `src/inspectcard.js`: its card
- `src/tendrils.js`: step T2, tendrils and bone (switches, knobs, the tendril pass's setup, provision, census, the TENDRILS panel line,
  drawing; `src/shaders/tendril.wgsl`, `tendril_draw.wgsl`)
- `src/actions.js`: the one table of actions (step C3b): every key and every toolbar button, with its label, group,
  state, what it does and its one-line explanation
- `src/ui.js`: the toolbar and its panels (light, view, rules, dish), built from that table; `src/record.js`: the
  video recording
- `src/main.js`: boot, frame loop (speeds and their budgets), input, overlay. Layers are classes with `resize`, `compute`, `render`;
  the loop runs every layer's compute passes, then hands the drawing to `src/neon.js`
- `src/harmonic.js` + `src/shaders/harmonic.wgsl`: the harmonic look (step H1): its switches and knobs, the last pass (slight
  blur, photon grain, shoulder) and the scale bar's switch (the bar itself is `src/app.js`'s); the cells' harmonic drawing is `fs_harm` in `cell_draw.wgsl`, the dish's
  `fs_harm` in `matter_draw.wgsl` (with its own uniform, `HarmP`); the channels' inks `HARMONIC` in `src/palette.js`
- `src/neon.js` + `src/shaders/neon.wgsl`: the drawing as a whole (step C6n): the background onto the canvas, the cells
  into the trail buffer, the other layers into the light buffer, the halo, the composite; the neon switches and the
  drawing's probe. `src/palette.js`: every colour, flat and neon, with its meaning. `src/shaders/cell_glow.wgsl`: the
  cells' activity for the hum (drawing only)
- `src/gpu.js`: adapter/device setup, fallback and error messages, shader loading with readable errors
- `src/background.js` + `src/shaders/ripple_*.wgsl`, `background_draw.wgsl`: the viscous background (since step C1
  it reads the heat grid: hot places simmer)
- `src/shaders/field_common.wgsl`: the field's maths (lattices, beat against the medium, envelope), shared by
  every shader that draws or senses the field; `src/field.js` prepends it (`loadFieldShader`) and owns the
  medium's breathing lattice (`Medium`, a layer that runs first)
- `src/landscape.js` + `src/shaders/landscape_draw.wgsl`: the cells' fields as halftone dots (until step C3 also the
  nutrient and threat sources and their landscape; `field_prep.wgsl` went with them)
- `src/matter.js` + `src/shaders/matter.wgsl`, `matter_draw.wgsl`: matter (step C3): the periodic table (atoms by row
  and group, every substance's properties derived from it), the substance grid in the heat buffer, springs, spreading,
  the atoms ledger and ORDER, and the halftone drawing on the medium lattice; step C4: the energy table and the
  reaction list (derived from the same table), the chemistry's knobs and switches, and `react` in `matter.wgsl`
- `src/charge.js` + `src/shaders/charge_draw.wgsl`: charge (step C6b): its switches and knobs, the books (CHARGE line,
  overlay), the tuning aids and the contour lines; the field's relaxation and the free atoms' drift are in `matter.wgsl`
  (relax, spread), the cells' charge and the field's gradient at their membrane in `cell_eat.wgsl`, their push in
  `cell_step.wgsl`; the charges themselves (`GROUP_CHARGE`, `CHARGE_CODES`) in `src/matter.js`
- `src/pumps.js`: pumps and the membrane voltage (step C7): the switches and knobs, the census and counters (from the heat's
  ledger read-back), `stats()` (per pump gene: carriers, battery, voltage, in the light), the PUMPS panel line and the overlay;
  the pumps themselves are planned and applied in `cell_eat.wgsl` (plan, eat; the voltage in stock words 14 and 15), the
  touching neighbour across each side is found in `cell_step.wgsl` (Cell.nbr), the genes and their mutation in `src/genome.js`
  and `cell_common.wgsl` (Bio.pump, mutate), the notches and the voltage's rim in `cell_draw.wgsl`
- `src/catalysts.js`: the catalysts (step C7b): the switches and knobs, the census (from the heat's ledger read-back), the
  CATALYSTS panel line, the overlay and `stats()` (the crusts as patches); crystal seeding itself is in `react` in
  `matter.wgsl` (struct ChemP `cry`), the cofactor in the engine loop of `cell_eat.wgsl` (`cofactor()`, struct EatP `cat`)
- `src/division.js`: division and death with a changing count (step C9): the mode and knobs, the counters (from the cells'
  stats read-back), the DIVISION and COUNT panel lines, the overlay and `stats()` (where the cells are: light, patches); the
  free-slot list is built by the grid (`cell_grid.wgsl`: the dead slots' bucket), the divisions and deaths are in
  `cell_step.wgsl`, the division's cost and the split in `cell_eat.wgsl` (split), the flash and the fading in `cell_draw.wgsl`
- `src/glue.js`: step G0, strong glue and junctions that break: the switches and knobs (`moire.glue.params`), the census (Stats.g0),
  the GLUE panel line; the log-scale gene's mutation in `cell_step.wgsl` daughter_genome, the junction word (Cell.kind) and tearing in
  `cell_step.wgsl`, the cost above 1 and torn sides in `cell_eat.wgsl`, the log code of a side's adhesion in `cell_common.wgsl`.
- `src/stir.js` + `src/shaders/stir.wgsl`: step G0, the cells stir the water: the stir grid, its vorticity and stream function passes
  (once per frame, from `src/water.js`), the census; the cells' push and the stirred work paid from heat in `cell_step.wgsl`, the sum
  with the prescribed psi in `water.wgsl`, the pink streamlines in `water_draw.wgsl`.
- `src/obstacles.js` + `src/shaders/obstacles_draw.wgsl`: step G0b, obstacles: the shapes (walls, blocks, pillars, erasers, the round
  dish), their signed distance fields and mask on the heat grid, the push-out directions, the pressure-driven through-flow's solver
  (CPU), the uploads, the drawing, the measure (`moire.obstacles.measure()`); the matter's mask in `matter.wgsl` spread, the cells' push
  in `cell_step.wgsl` (`obs_at`), the water's in `water.wgsl` (`obs_corner`, `through_at`) and `stir.wgsl`; the tool in `src/app.js`.
- `src/spindle.js`: step S1, cell shape: the switches and knobs (`moire.spindle.params`), the shape bits and largest stretch in the Sim
  uniform, the grid's reach for the longest pair, the census (Stats.s1), the SHAPE panel line; the capsules, closest points, line
  contacts, rotational drag and perimeter factor in `cell_common.wgsl` ("step S1"), the contacts, torques, elongation and the gene's
  mutation in `cell_step.wgsl`, the 18th output in `cell_grn.wgsl`, the exchange by perimeter and the inside on capsules in
  `cell_eat.wgsl`.
- `src/motors.js` + `src/shaders/motor_draw.wgsl`: step S2, flagella and cilia: the switches and knobs (`moire.motors.params`,
  `moire.motors.look`), the motor bits in Fields and EatP, the census (Stats.s2) and place read-back (`moire.motors.now()`), the MOTORS
  panel line, the drawing (tails and hairs, neon and harmonic); the genes and `motor_act` in `cell_common.wgsl`, the forces, turning, the
  water's dipole and pump, the beat's phase coupling, mutation and census in `cell_step.wgsl`, the motor proteins in `cell_eat.wgsl` /
  `cell_carbon.wgsl`, the 19th and 20th outputs in `cell_grn.wgsl`.
- `src/senses.js`: step P3, cells that sense cells: the switches and knobs (`moire.senses.params`), the step's and the eat pass's words, the
  taste's floors from the books, the census (taste genes, following, chases, glued groups, walls), the SENSES panel line, the lab's
  `ring()` (hand-made predators round the colony) and `probe()` (where each taste points)
- `src/contract.js`: step L1, contraction: the switches and knobs (`moire.contract.params`), the Sim bits (in Sim.shapeF with the shape's: on,
  null, the network's output, the pull x 32 in bits 16..23), the eat pass's upkeep word (EatP.g3.w), the census and the CONTRACTION panel line;
  the cells' side in the "step L1" parts of `cell_common.wgsl` (`con_drive`, `shape_cap`), `cell_step.wgsl`, `cell_eat.wgsl`, `cell_grn.wgsl`.
- `src/organ.js`: step L1, the tissue lab's organ: layouts (muscle, ring, worm; the culture's 'organ' spread), the groove, `moire.organ`
  (poke, measure, twitch, wriggle, place, release) and the ORGAN panel line; the designs (muscle, nerve, skin, pacemaker) in `src/tissues.js`.
- `src/signals.js`: step Q1, a signal substance: the switches and knobs (`moire.signals.params`, `look`), the grid's passes (spread, fade,
  books, drain, the pipette's puff), the gene network's (GrnP q1, SigQ) and the eat pass's words (EatP q1), the census and the SIGNALS panel
  line, the pipette (`drop`, `puff`), the signals view's haze; `src/shaders/signal.wgsl` (the grid), `src/shaders/signal_draw.wgsl` (the
  haze); the cells' side in the "step Q1" parts of `cell_grn.wgsl` (the `signal` dispatch), `cell_eat.wgsl`, `cell_common.wgsl`,
  `cell_draw.wgsl`; the relay in `src/tissues.js`.
- `src/flow.js`: step N2, substances that flow: the switches and knobs (`moire.flow.params`), the gusts' and tides' words for the water,
  the scour's for the matter, the heat's advection scale, the patchy springs, the chemotaxis gene's bits (Fields.g2.w), the census and
  `moire.flow.diagnose()`, the FLOW panel line; the rules in the "step N2" parts of `water.wgsl`, `heat.wgsl`, `matter.wgsl`,
  `carbon.wgsl` (`tar_move`, `tar_copy`) and `cell_step.wgsl`; the Tidal currents world in `terrain.js`.
- `src/walls.js`: patterned walls (step C10): the switches and knobs, the census (from the cells' stats read-back,
  Stats.wall), the WALLS panel line, the overlay and `stats()` (where on the walls the contacts sit, the glue, the junctions); each
  side's pattern, linker want and upkeep are worked out in `cell_eat.wgsl` (Cell.wadh), the smaller side of each contact, the
  maturation, the front and the inheritance in `cell_step.wgsl`, the side lookup and the genes' drift in `cell_common.wgsl`
  (wall_side, mutate), the lean copy's walls in `cell_grid.wgsl` (scatter, cell_core), the look in `cell_draw.wgsl`;
  `experiments/tissue/c10.py`: the tissue lab's C10 conditions and their analysis. Step C11 adds to the same files: the glue's torque
  and the body's turning, the division by the front and the census of turning and contacts on sticky sides in `cell_step.wgsl`,
  `wall_at` (the glue round the wall) in `cell_common.wgsl`, the free base glue in `cell_eat.wgsl`, the switches, knobs, panel and
  `stats()` (contacts on sticky sides, glued bonds, chains, rings) in `src/walls.js`, the gene `divAxis` in `src/genome.js`;
  `experiments/tissue/c11.py`: the tissue lab's C11 conditions and their analysis
- `src/oil.js`: oils and water (step C12): the switches and knobs (`moire.oil.params`), the oil's words of the matter
  uniform and the fusion's of the chemistry's, the census (from the heat's ledger read-back), the OIL panel line, the
  overlay and `stats()` (droplets, rings, where the soap sits, from the grid); the polarity rule, the new molecules and
  their reactions are in `src/matter.js` (`polarity`, `SUBSTANCES`, `REACTIONS`), the phase separation in `matter.wgsl`
  (`oil_rho`, `oil_blur`, `oil_blur_y`, `oil_edge` in `spread`, the census in `count`), the fusion in `cell_eat.wgsl`, the
  look in `matter_draw.wgsl` (`oil_layer`)
- `src/guides.js`: fields as genes and guides (step C13): the switches and knobs (`moire.guides.params`, `.look`), the genes'
  table (FG_GENES, today's values), the census (GUIDES and FIELD GENES lines, the overlay), the guides view's words; the genes in
  `cell_common.wgsl` (Bio fa, fb, fx, gate, gate2; mutate), the beat from them (cell_beat), the gates in `cell_step.wgsl` (push, division,
  turn, the census) and `cell_eat.wgsl` (glue, pumps, engines)
- `src/lipids.js`: lipid membranes (step C12b): the switches and knobs (`moire.lipids.params`, `.look`), the lipid table derived
  from the atoms (`LIPID_TABLE`: head and tail atoms, chain and bond sparks, the bonds' energy, linkers by row), the eat pass's
  words (struct EatP `lp`), the census (from the heat's ledger read-back: LG_LIP_E, LG_LIP_S, LG_LIP_C), the LIPIDS panel line,
  the overlay and `stats()` (per founder lineage, lit and dark); the membrane itself is in `cell_eat.wgsl` (stock words 32..61;
  the bites in `plan`, fusion, the builder, cracks, shedding, the stiffness and the heads' charge in `eat`, the books and the census
  in `ledger`), the corners' stiffness in `cell_step.wgsl` (MB_LIPID), the look in `cell_draw.wgsl` (Draw `lip`, `lip2`, `lipInk`);
  `experiments/tissue/c12b.py`: the lab's conditions; `experiments/conditions/c12b/make.py`: experiments 2 to 4; the supply fix
  (cells graze crust) is in the builder's block of `eat` (LPF_GRAZE; counters LG_LIP_G), its conditions in
  `experiments/conditions/c12b-graze/make.py`
- `src/electrons.js`: electrons (step C12d): the excited states' switches and knobs (`moire.electrons.params`, `.look`), their
  shares as each light reaction's depth (`shares`), the drawing's words (the minerals, the glow), the census (the C12c counters'
  slots read with their new meanings), the ELECTRONS / LIGHT panel lines and the overlay (the whole table). The table itself is in
  `src/matter.js` (`ELECTRONS`, `ELEC`, `atomLevels`, `eBond`, `gapBand`, `TABLE_E`, `deriveReactionsE`, `deriveEnginesE`, the
  springs' mixes); `matter.wgsl` (`light_here`, the excited states' counters in `react`, the glow in `paint`), `matter_draw.wgsl`
  (`glow`, the minerals' dust), `cell_eat.wgsl` (smell by `smellW`, the census's eaters, each soap's own release),
  `src/gpu.js` (`setShaderConst`: ENG_COUNT 22); `experiments/conditions/c12d/make.py`: the conditions
- `src/waste.js`: waste must leave (step C12e): the switches and knobs (`moire.waste.params`), the eat uniform's words (struct EatP
  `ws`, `ws2`), the census (LG_WS: a snapshot from the ledger pass, counters from the eat pass), the WASTE panel line and the overlay.
  The rules themselves are in `cell_eat.wgsl` (`sat_f`, `rx_lq`, `t_net`; the osmotic pressure in `plan`, the swelling, the tear and
  the t counters in `eat`, the census in `ledger`), the radius in `cell_step.wgsl`, the genes' drift in `cell_common.wgsl` `mutate`;
  photolysis in `src/electrons.js` (`freesAtom`); `experiments/conditions/c12e/`: `make.py` (the conditions), `analyse.py` (the
  tables), `cells.py` (a colony from its final snapshot: swelling, who makes and who takes in free t, pumps, the stretch genes)
- `src/carbon.js` + `src/shaders/carbon.wgsl`: carbon in the open dish (step C15a): the builder's table (derived from the electrons'
  rules and checked: `carbonTable`), the springs' carbon (`CARBON_MIX`), the switches and knobs (`moire.carbon.params`, `.look`), the
  uniform (struct CarbonP), the books (ledger words LG_CB..), the CARBON panel line, the overlay, `census`, `probeLine`. The shader is
  appended to `matter.wgsl` (`loadShader`'s suffix): `carbon_spread`, `carbon_react`, `carbon_count`, `carbon_paint`; the hooks in
  `src/matter.js` (blocks, slots, dispatches, ledger, the books merged, `writeCarbonDraw`), the look in `matter_draw.wgsl` (`tar_layer`,
  the ladder's dust, `hm_tar`); `experiments/conditions/c15a/`: `make.py` (the conditions), `summary.py` (the table)
- `src/carboncells.js` + `src/shaders/cell_carbon.wgsl`: cells eat carbon (step C15b): the cells' carbon buffer (CW words a cell) and
  uniform (struct CbCellP), the switches and knobs (`moire.carbonCells.params`), the event counters and census (ledger words LG_CBC..),
  the CARBON IN CELLS panel line, the overlay, `sample`. The shader is prepended to `cell_eat.wgsl` (its functions are called from the
  plan, eat, dump, split, ledger and reset passes: `cb_plan`, `cb_cell`, `cb_give_back`, `cb_split`, `cb_digest`, `cb_ledger`, `cb_flush`,
  `eng_at`); the carbon engines themselves are `carbonEngines()` in `src/carbon.js` (`ALL_ENGINES` in `src/matter.js`);
  `experiments/conditions/c15b/`: `make.py` (the conditions), `summary.py` (the tables). Step C15c (carbon makes the cell): the section at the end of
  `cell_carbon.wgsl` (`cb_lip`, the recipes `cb_make2`, `cb_make_chain`, `cb_make_cross`, oxygen's `cb_bites`, `cb_trans`, `cb_enzymes`,
  `cb_found_enz`, `cb_ledger_parts`), its hooks in `cell_eat.wgsl` (marked "step C15c"), `PART_RECIPES` and the PARTS line in
  `src/carboncells.js`, `CB_LIP` and the mineral spring's sugar in `src/carbon.js`, the placed cells' bodies in `src/app.js`, the zoo's parts
  card in `src/zoo.js`; `experiments/conditions/c15c/`: `make.py`, `summary.py`, the tuning runs `ab*.json`
  Step C15d (the carbon economy): the FLOW LEDGER is `flowLedger` / `flowLine` in `src/carboncells.js` (the third event block LG_CBC.EV3,
  `CBE3_*` in `cell_carbon.wgsl`); the fixes: the shuttle and the granule cut in `cb_make2`, the founders' pigment `cb_found_pig`, hunger in
  `cb_plan` (`cell_carbon.wgsl`), heat hydrolysis in `carbon_react` (`carbon.wgsl`), wall recycling in `cell_eat.wgsl`'s crack, the founders'
  fixers in `src/genome.js` (`founderCarbon`, `CB_PHOTO`), the spring's G in `src/carbon.js` (`G_SPRING`); `experiments/conditions/c15d/`:
  `make.py`, `summary.py` (`--flow`), `watchtable.py`
  Step C15e (carbon life viable): the fixes in `cell_carbon.wgsl`: the enzymes' hands `cb_enz_h` and burnt frames `cb_make_burnt` (h), the
  granules reduced `cb_gran_red` (j), digested `cb_gran_hyd` (l), an enzyme's G from GT and rust `cb_g_split` (m), the body's quarter rule
  in `cb_build` (i); the switches in `src/carboncells.js` (`granRed`, `granHyd`, `gSplit`, `bodyAny`; the CbCellP uniform 144 bytes), the
  page-fixed `CB_ENZANY` / `ENZ_H` in `src/carbon.js` (kept in snapshots, `src/snapshot.js`, reloaded by `src/main.js`);
  `experiments/conditions/c15e/`: `make.py` (with the READY and DISH probes), `watchtable.py`, `gran.json`
  Step C15f (carbon life, round 3): in `cell_carbon.wgsl` digestion's floor `cb_gran_hyd` (n), wall pairs cut whole `cb_make_cross` (o),
  spoiled pieces kept `cb_bites` (q); in `cell_eat.wgsl` the carbon lipid builder's oil for the soap held (p); the switches `hydFloor`,
  `wallCut`, `oilHeld`, `spoilKeep` in `src/carboncells.js`; `experiments/conditions/c15f/`: `make.py` (with the SPEND probe), `table.py`
  Step C15g (carbon life, round 4): the crawl's price by its work in `cell_step.wgsl` (EAT_WORK, `crawlWork` in `src/eat.js`); in
  `cell_carbon.wgsl` the idle photons' reductions `cb_idle_red` (r, with the off follow-ups idle digestion and water split), the founders'
  bilayer `cb_found_memb` (t), the mud's smell `cb_smell_mud` (off), the EV4 counters (LG_CBC_EV4); the switches `idleRed`, `idleHyd`,
  `idleWater`, `smellMud`, `membFound` in `src/carboncells.js`; `experiments/conditions/c15g/`: `make.py` (with the STOCKS probe), `table.py`
- `src/vents.js`: vents in the dark (step C12f): the hot vent's mix (`HOT_MIX`, `OLD_MIX`; `SPRING_KINDS.heavy` follows it), its heat
  per tick (a spring's `amt[18]`), the sea's words (struct MatterP `sea`), the census (LG_VENT, LG_SEA; the gradient engines' E2_GRAD,
  E2_GRADE from `src/eat.js`), the VENTS panel line and the overlay. The rules themselves: `matter.wgsl` `spread` (the heat into the
  delta, the sea's top-up), `cell_eat.wgsl` (the gradient engines' counters), `src/heat.js` (the vent heat as energy in);
  `experiments/conditions/c12f/`: `make.py` (the conditions), `analyse.py` (radial profiles from the nearest vent and the engine census,
  from snapshots), `percell.py` (each cell's inside against the dish outside it), `speed.py` (the speed table)
- `src/ions.js`: ion flow (step C12g): the switches and knobs (`moire.ions.params`), the eat uniform's words (struct EatP `io`), the
  census (LG_IO: a snapshot from the ledger pass, counters from the eat pass), the IONS panel line and the overlay. The rules
  themselves are in `cell_eat.wgsl` (`ion_chan`, `ion_open`; the block, the channels and the voltage push in `plan`'s exchange, the
  voltage's slower leak in `eat`, the counters in `eat`, the census in `ledger`), the channel level gene's drift in `cell_common.wgsl`
  `mutate` (gate2.w); `experiments/conditions/c12g/`: `make.py` (the conditions), `analyse.py` (the tables)
- `src/kin.js`: tissues 1 (step T1a): the switches and knobs (`moire.kin.params`: inside, seal, press, kin channels, kinK, kinCap, blind,
  null, the marker clock and its size, the smell for trace and traceWorth; `moire.kin.look`: the marker texture and the lineage view), the
  eat uniform's words (`EatP t1`), the step's (`Fields t1`), the drawing's (`Draw kin`), the census (`LG_T1`) and the TISSUES panel line;
  the shader side is "step T1a" in `cell_eat.wgsl` (plan: the cover bits, the free share, the kin requests, the trace smell; eat: the kin
  flows; ledger: the census), `kin_match` / `kin_accept` in `cell_common.wgsl`, the clock in `cell_step.wgsl`, `marker_colour` /
  `marker_stripe` in `cell_draw.wgsl`; the genes and founder modes in `src/genome.js` (`t1Genes`, `blankGenes`, `wildGenes`)
- `src/grn.js` + `src/shaders/cell_grn.wgsl`: the gene regulatory network (step T1b): the switches and knobs (`moire.grn.params`: on, null,
  the contact signal and its kin weighting, mutation and its rates, tau, the census's interval; `moire.grn.look`: the reporter, its fill and
  inks), the pass (expression update, the network's mutation at births), the step's and the eat pass's words (`Fields t1.z, t1.w`, `EatP
  t1[1].z`), the drawing's (`Draw grn`), the census (`moire.grn.census`, `moire.grn.typesNow()`: cell types per lineage) and the GENES panel
  line. The outputs are read where each gene is read: `gof` / `bio_memb` / `bio_pump` / `bio_mark` / `bio_kin_open` / `bio_chan` in
  `cell_eat.wgsl`, `gofP` in `cell_step.wgsl`; the senses the eat pass writes (`Cell.sns0`, `sns1`); the reporter view in `cell_draw.wgsl`;
  the layout and founders in `src/genome.js` (`grnDefaults`, `wildGrn`)
- `src/predators.js`: predators (step P1): the switches and knobs (`moire.predators.params`: on, null, kinNull, the area ratio, drive, the
  hold's parts, the wrap's and the digestion's times, costs and shares; `moire.predators.look`: the arms, the ghost, the mark), the step's
  words (`Fields p1..p1d`), the eat pass's (`EatP p1`), the drawing's (`Draw p1, p1Ink`), the counters (`Stats.p1`: the step's events and
  census; the eat pass's in the T1a counter block 4..13), the clusters' read-back (`clustersNow()`), `focus()` for pictures, the hand-made
  predator (`genome()`, `place()`) and the PREDATION panel line. The shader side is "step P1" in `cell_step.wgsl` (the hold, the search,
  the wrap's pull and softened push, the catch as a death, the state for the next tick, the census), `cell_eat.wgsl` (the cost, the
  digestion, the phagosome's membrane; `dump`: orphaned ghosts spill), `cell_grid.wgsl` (the ghosts' bucket), `cell_grn.wgsl` (the ENGULF
  output, the MEAL and PREY senses), `cell_draw.wgsl` (`wrap_arm`, `phago`); `Cell.eng`, `engBy`, `hold`, `engPay` and their helpers in
  `cell_common.wgsl`; the genes in `src/genome.js` (`wildP1`, `predatorGenome`)
- `src/fidelity.js`: error correction (step G1): the switches and knobs (`moire.fidelity.params`: on, null, cost, beyond, censusEvery,
  lit), the step's words (`Fields.hm.z, hm.w`), the eat pass's (`EatP.dv.z, dv.w`), the counters (the step C9 ledger block `LG_DIV`, words
  1..6), the census read-back every 15 s (`now()`), the FIDELITY panel line and overlay. The shader side: `fid_m`, `fid_birth`, `FID_*`,
  `FDC_*` in `cell_common.wgsl`; `daughter_genome` in `cell_step.wgsl` (the scale, the gene's own drift, the marker clock, the counters);
  the network's mutation in `cell_grn.wgsl`; proofreading's cost in `cell_eat.wgsl` `split`. The gene is genome word 31 (`Bio.conv.w`)
- `src/mutation.js`: the mutation sweep (step M2): the scale and rare mode (`moire.mutation.params`: scale, rare, p, big, censusEvery), the
  counters, the census (generations, founder lines, marker patches, genotypes, tracked genes), the MUTATION panel line. Tools:
  `tools/m2_sweep.py` (the sweep's batches), `tools/m2_analyse.py` (its tables), `tools/m2_montage.py` (side-by-side pictures).
- `src/dup.js`: gene duplication (step G2): the switches and knobs (`moire.dup.params`: on, null, rate, del, censusEvery, minCells,
  partSize), the step's words (`Fields.g2`), the eat pass's (`EatP.g2`), the draw's (`Draw.spare5[0]`), the counters (the step C9 ledger
  block `LG_DIV`, rows 8..12), the census read-back every 15 s (`now()`, `where(n)`), the ENGINE COPIES panel line and overlay;
  `slotsOf` / `slotName` for any genome. The shader side: `DUP_*`, `FAM_*`, `DPC_*` and `dup_pump_live` in `cell_common.wgsl`;
  `dup_birth` (families, drift, deletion, duplication) and the five-slot `job_targets` in `cell_step.wgsl`; the five-slot engine section,
  upkeep and hard-light shade and `bio_pump` in `cell_eat.wgsl`; the parts in `cell_draw.wgsl`. Genome words 156..167 (`Bio.dx`, `df`,
  `dg`; `nameFamilies`, `famOf`, `BIO_G2` in `src/genome.js`)
- `src/whole.js`: whole membranes (step M1): the switches (`moire.whole.params`: head on oil, bites through the block), the eat uniform's
  words (struct EatP `m1`), the membrane budget's counters and census (LG_M1: a snapshot from the ledger pass, counters from the eat,
  dump, split and reset passes), the MEMBRANES panel line and the overlay. The rules are in `cell_eat.wgsl` (the "step M1" blocks: the
  bite factor in `plan`, fusion's oil, head on oil before the builder, the shed's oil limit, the counters, the census in `ledger`);
  `experiments/conditions/m1/`: `make.py` (the conditions), `budget.py` (the budget from the samples), `memb.py` (each cell's membrane,
  stock and the dish under it, from snapshots), `down.py` (the downstream effects)
- Step N1, a nutrient landscape ("Step N1: nutrient landscape"): `src/pigments.js` (light needs matter: the switches and knobs, the eat
  pass's words EatP `nl`, the counters LG_N1, the PIGMENTS line; the rule in the "step N1" blocks of `cell_eat.wgsl`), `src/oases.js`
  (the scarce nutrient: trace only from the oases, their roaming, trace settling; spring kind `oasis`), `src/water.js` +
  `src/shaders/water_common.wgsl`, `water.wgsl`, `water_draw.wgsl` (the caustic light and the currents: the pass that writes the caustic
  block and the stream function into the heat buffer, their drawing; the advection is in `matter.wgsl` spread, the light's use in
  `heat.wgsl` absorb, `matter.wgsl` light_here, `cell_eat.wgsl`, the drift in `cell_step.wgsl`); `experiments/conditions/n1/`:
  `analyse.py` (the light's share and why photons go unused), `where.py` (cells near the oases, from snapshots)
- `src/excited.js`: excited waste (step C12c): the switch and knobs (`moire.excited.params`, `.look`), the chemistry uniform's
  words (struct ChemP `ex`), the census (from the heat's ledger read-back: LG_EXC_N, LG_EXC_E, the dish's and the cells' g*, t*),
  the EXCITED panel line and the overlay. The excited atoms themselves are substances of `src/matter.js` (`ATOMS` g*, t*,
  `EXCITED`: the energy they keep, derived from the uphill swaps' photon surplus; `exOuts` on the light-driven reactions that free
  light atoms), channels 16 and 17 on the grid (`matter.wgsl`: the pool of ground and excited reactants, the fading, the counters;
  `matter_draw.wgsl` `sparkle`) and stock words 28, 29 in the cells (`cell_eat.wgsl`: `cell_ch`, `stock_w`, `xp`, `xtk`; the
  engines, the reactions inside, the fading, the bites); `experiments/conditions/c12c/make.py`: the oxygen conditions on and off
- `src/hardlight.js`: hard light mutates (step C8): the switch and knobs, the census (from the heat's ledger read-back),
  the HARD LIGHT panel line, the overlay and `stats()` (touching neighbours' likeness, light and dark); the dose is kept
  in `cell_eat.wgsl` (Cell.flags bits 19..31, struct EatP `hl`), the mutation at a birth in `cell_step.wgsl` (struct
  Fields `hm`)
- `src/dipole.js`: charge per side, the dipoles (step C6d): the switches and knobs, the census (from the cells' stats
  read-back), `stats()` (threads, with a shuffled control), the DIPOLES panel line and the overlay; the side charges' flow
  and evening out are in `cell_eat.wgsl` (plan, eat), the turning, polarising, push and stretch in `cell_step.wgsl`, the
  lean copy's dipole in `cell_grid.wgsl` (scatter), the look in `cell_draw.wgsl`
- `src/membrane.js`: the membrane chemistry (step C6c): its switches and knobs, the census read-back, `stats()`, the
  MEMBRANE panel line and the overlay; the rules themselves (bites, repair, leak, hold, bursting, selectivity) are in
  `cell_eat.wgsl`, the elasticity and the burst's slot in `cell_step.wgsl`, the look in `cell_draw.wgsl`
- `src/eat.js` + `src/shaders/cell_eat.wgsl`: cells eat (step C5): every cell's stock and battery (their own buffer),
  the membrane, the burner, the reactions inside, deaths and births handing stock back and splitting it, the starter
  charge, the cells' part of the books, the entropy panel's CELLS line; step C6: the engines (pigments, storers, upkeep,
  the tolerance and permeability genes), the pigments' blocks in the heat buffer, the census and the ENGINES and FREE
  LIGHT ATOMS lines; the engine table itself (`ENGINES`) is derived in `src/matter.js` next to the reactions
- `src/cells.js` + `src/shaders/cell_*.wgsl`: the cells. `cell_common.wgsl` holds the cell layout, the per-tick
  uniforms, the grid helpers, the loop's maths (cell beat, membrane, sensing, tuning; prepended after
  field_common) and field B (struct `Fields`, charges, `cell_field_b`); `cell_grid.wgsl` rebuilds the neighbour grid every tick (a counting sort by grid cell) and
  works out every cell's beat; `cell_step.wgsl` moves the cells (step C6c: and their honeycomb outlines); `cell_field.wgsl` scatters the cells' fields
  (A into r, B into g) into their texture; `cell_draw.wgsl` draws them;
  `cell_check.wgsl` is the `?check=1` test; `cell_census.wgsl` counts jobs (step F0; fates until then), key bins and founder lines for the overlay,
  and the step 6 counters and histograms
- `src/heat.js` + `src/shaders/heat_common.wgsl`, `heat.wgsl`: the heat band (step C1): the heat grid and its
  spreading, the energy ledger and its read-back, the entropy panel's text. `heat_common.wgsl` (buffer layout, units,
  struct HeatP) is also prepended to every cell shader; the cells' kicks and deposits are in `cell_step.wgsl`
- `src/light.js` + `src/shaders/light_common.wgsl`, `light_draw.wgsl`: the light (step C2): its modes, band table, day
  cycle, clouds and mouse controls, and the uniform shared by the heat passes (`light_common.wgsl` is prepended to
  `heat.wgsl`, whose `absorb()` turns the caught light into heat) and the drawing (outline, marker, tint)
- `src/genome.js`: the genome layout, random founders (step C6: their engine sets, `STRATEGIES`), the rule switches and
  their numbers (`moire.genome`);
  the GPU side (mutation, key likeness, the `Bio` and `Stats` structs) is in `cell_common.wgsl`, the rules
  themselves in `cell_step.wgsl`
- `tools/shot.py`: headless screenshots (below)
- App (zoom, zoos, tools, new culture, presets; "App: zoom, zoos, tools, new culture, presets" above): `src/camera.js`, `src/app.js`,
  `src/zoo.js`, `src/culture.js`
- `src/lab.js`: the experiments' helpers on `window.moire` (`sample`, `tissue`, genome edits, views for screenshots, the
  `?snap= ?clone= ?genes=` options); `src/snapshot.js`: save and load the whole state
- `tools/experiment.py`: the headless experiment runner; `tools/summarise.py`: tables and plots of its runs;
  `experiments/conditions/`: condition files; `experiments/runs/`: their numbers (see "Experiments: tools")

## Screenshots without a browser tool

    python tools/shot.py --browser chrome                     # -> shots/shot.png
    python tools/shot.py --headed                             # Firefox; opens a window for a few seconds
    python tools/shot.py --browser chrome --key f --click 400,300 --drag 600,600,1100,450
    python tools/shot.py --query "speed=8&view=1&seed=3" --at 5,30,90,180   # a series in simulation time
    python tools/shot.py --clip 420,250,440,300,2             # only part of the page, enlarged 2x (Chrome)
    python tools/shot.py --dpr 2 --clip 560,330,160,110,5     # the page drawn at 2 device px per CSS px: sharp zooms
    python tools/shot.py --key e --key shift+4                # neon off, then the machinery (Shift + a digit key)
    python tools/shot.py --rdrag 640,400,400,300 --wheel 640,400,600 --wheel 640,400,300,shift   # right-drag, wheel
    python tools/shot.py --mobile                              # a phone: 390x844, 3 device px per CSS px, touch only
    python tools/shot.py --mobile --tapel "[data-action=tool-heavy]" --tap 200,300   # finger taps: a tool, the dish
    python tools/shot.py --mobile --size 844x390 --tapel "[data-panel=light]"        # sideways, light panel open

The tool serves the folder itself, waits in real time until the page has drawn ten frames, then saves the PNG
and prints the overlay text, any on-page message and the console output. `--help` lists all options.
Headless Chrome and Edge render WebGPU; headless Firefox reports no WebGPU adapter, so Firefox needs `--headed`.
`--tapel` taps run before `--tap` taps. Firefox cannot be given a phone-narrow viewport this way (its window does not
go below about 450 px and the resize call then times out): for phone sizes use Chrome's `--mobile`.

## Experiments: tools

Tooling for the experiments phase: run a condition headless at MAX speed, timed by **simulated** time, and keep its
numbers (mainly the entropy), pictures and states. Python standard library only; Chrome (headless) by default.

### Run a condition

    python tools/experiment.py experiments/conditions/default-2min.json
    python tools/experiment.py experiments/conditions/tissue-40.json
    python tools/experiment.py experiments/conditions/batch-example.json           # a batch, once per seed
    python tools/experiment.py cond.json --seeds 3,7,11                            # any condition once per seed
    python tools/experiment.py cond.json --only quick-full --duration 30           # one run of a batch, shorter
    python tools/experiment.py cond.json --browser firefox                         # Firefox (a window opens)

The page opens with `?speed=max&until=0&overlay=ghost&ui=0` plus the condition's URL options, so it waits paused at
t = 0 (after its warm-up; or right after its `?snap=` state has loaded). The runner then walks through the condition's
events in simulated time and pauses **exactly** at each (`moire.control.runUntil(t)`): evals first, then the sample,
screenshots, snapshots, clips. Each run writes `experiments/runs/<name>/` (a rerun replaces it):

- `samples.csv`: one row per sample: `trun` (s since the run's start), `t` (simulation time), `wall`, and every number of
  the entropy panel and of the ledgers and censuses behind it (about 500 columns; list them with
  `python tools/summarise.py <run> --list`). The main ones: `heat.out` (ENTROPY: all heat that left the dish),
  `heat.rate.out` (its rate), `heat.heat` (heat in the dish), `heat.moving`, `heat.chem` (stored), `heat.in`,
  `heat.rounding` (energy), `matter.order` (ORDER), `matter.rounding` and `charge.qRound` (atoms and charge: always 0),
  `alive`, `cells.bat` (batteries), `engines.all.<k>.n` (cells per strategy: 0 harvest, 1 burn, 2 both, 3 other),
  `engines.free.g` and `.t` (free light atoms), `dish.<substance>`, `inside.<substance>`, `charge.*`, `membrane.*`,
  `dipole.*`, `pumps.*`, `catalysts.*`, `hardlight.*`, `division.rate.births`, `division.deaths`,
  `division.rate.starved` (and `.heat`, `.burst`, `.age`), `motion.*`; with `"tissue": true` also `tissue.*` (below)
- `panel.txt`: the entropy panel's text at every sample; `meta.json`: the exact URL, the condition, the git commit (and
  whether the tree had changes), browser and version, adapter, wall time, simulated time, the speed reached (simulated s
  per wall s while running), status and error, console errors, eval results; `console.log`: the page's console
- `shots/*.png`, `clips/*.webm`, `snapshots/*.json`

A run that hangs (simulation time stuck for `stall` wall seconds, default 60), whose page shows its error box, throws,
or whose eval fails is recorded as **failed** (status and error in `meta.json`, the console in `console.log`) and the
batch goes on (`--strict`: console errors fail a run too). Each run gets its own browser, closed at its end.

A condition file (every key but `name` optional; the comments in brackets are not part of the JSON):

    {
      "name": "tissue-40",
      "description": "40 cells, one genome cloned, no evolution; a stir at 40 s",
      "query": {"seed": 3, "cells": 40, "mut": 0, "life": 0, "clone": 1, "genes": "adhesion:0.9,motility:0.6"},
      "size": "1280x800",
      "duration": 60,                     (simulated s from the start)
      "sample_every": 5,                  (simulated s; 0: only at the start and the end)
      "tissue": true,                     (sample moire.tissue.stats() too)
      "evals": [{"t": 0, "js": "moire.cells.params.stiffness = 9"},
                {"t": 40, "js": "await moire.tissue.stir(560, 400, 14, 0, 12)"}],
      "shots": [{"t": 0}, {"t": 60, "view": "lineage", "panel": true, "name": "end"}],
      "clips": [{"t": 10, "until": 20, "speed": 8}],
      "snapshots": [{"t": 60, "grid": false}],
      "resizes": [{"t": 30, "size": "1000x700"}],   (step C10: the window resized, Chrome only, before the evals at that time)
      "stall": 60, "timeout": 0
    }

- `query`: URL options (README "Controls" and the steps' sections). All times are run times (s since the start).
- `evals`: statements run in the page (`await` allowed; a `return` value is kept in `meta.json`). If an eval moves the
  clock (e.g. `moire.loadSnapshot`), the run's timeline moves with it; a stir moves it by a fraction of a second.
- `shots`: `view` is `clean` (default: colour by job, no machinery), `job` (step F0; `fate` until then), `lineage`, `strategy`, `charge`, `walls` (step C10) or
  `machinery`; the panels are hidden unless `"panel": true`.
- `clips`: a .webm of the dish from `t` to `until`, recorded while it runs at `speed` (default 8); events inside that span
  happen at its end; at least 2 s of real time is recorded (shorter recordings can come out empty).
- `snapshots`: `moire.snapshot()` saved as JSON (`"grid": false`: cells and settings only, much smaller).

A batch file: `{"batch": "name", "seeds": [3, 7], "runs": ["quick.json", {an inline condition}, ...]}` (file names
relative to the batch file); with seeds (or `--seeds`) every run goes once per seed, named `<name>_s<seed>`.

### Summarise

    python tools/summarise.py experiments/runs/default-2min experiments/runs/snap-b --times 0,60,120 \
        --cols alive,heat.out,heat.rate.out,matter.order --plot heat.rate.out,alive,matter.order \
        --out experiments/summaries/smoke

prints a markdown table (one row per run, each column at each time: the sample nearest it) and, with `--out`, writes
`summary.md` and one SVG plot per `--plot` column (every run a line, at most 8; a legend, labels at the line ends, a
tooltip on every point, a dark version for a dark screen). matplotlib is not used (it is not installed here).

### Snapshots: save and load the whole state

- `await moire.snapshot({ grid })` returns the whole state as JSON: every switch and knob, the live cells' raw records
  (Cell: position, velocity, radius, lattice angle, shape, outline corners, orientation, membrane integrity, side
  charges, neighbours, voltage; Bio: genome and its state; stock: substances, battery, membrane, pumped charge), the
  cells' Stats buffer (counters), the springs, the ledgers' running totals, the simulation time and tick, and with
  `grid` (the default) the substrate grid (heat, the 13 substances, the charge field) as whole counts. Arrays are gzipped
  base64: about 1.1 MB for 2000 cells with the grid at 1280 x 800, a few kB for 40 cells without it. `measures` inside it
  is a `moire.sample()` of that moment.
- `await moire.loadSnapshot(obj)` puts it back; `?snap=experiments/runs/x/snapshots/snap_t60.json` loads a file of the site
  at the start (its starting number and capacity size the page; its settings replace the page's: change knobs afterwards
  with evals). The rules panel's last group, **Save and load the state**, has the same as two buttons (a file download
  and a file picker; also `moire.snapshotDownload()`, `moire.snapshotUpload()`).
- **Exactness and the books.** Both happen while paused, after every read-back in flight has come home and one extra
  ledger pass at the frozen state, so the running totals belong to exactly that state. On load the buffers are written,
  the totals are **set** to the snapshot's (entropy = heat out, light in, warmth, atoms added / lost / gone, the cells'
  counters, the starter charges), and every rate history starts again. In a window of the same size with the same
  starting number (what `?snap=` gives) the load is exact: checked here, a snapshot taken right after loading is
  bit-identical (cells, genomes, stocks, stats, grid, books) to the one loaded, in Chrome and in Firefox and across the
  two, and the atoms' and charge's rounding stay 0 while it runs on; the energy's rounding keeps its value. Into another
  window size or starting number the load is a best effort: the cells move with the dish's centre, the page's own grid
  stays where the sizes differ, and the books are **re-based** (the atoms' difference per substance booked as added, the
  energy's as warmth), so all three rounding lines start again from 0; the result says so (`exact: false`, `notes`,
  `rebased`). Running on is not bit-deterministic (the GPU passes' per-frame random seeds are not part of the state).

### Tissues: few cells, no evolution, measures

- Setting up: `?cells=40&mut=0&life=0&clone=1` (mutation off; life cycle off: nobody is born or dies; every cell gets
  the first live cell's genes) and `?genes=adhesion:0.9,size:1,motility:0.5` (genes for every cell). From the console:
  `await moire.genome.cloneAll(i)`, `await moire.genome.setAll('stiffness', 1.5)` or `setAll({ mix: 0.8, thickness: 0.03 })`,
  `await moire.genome.get(i)`. Gene names (`moire.genome.GENES`): `keyAngle keyScale recAngle recScale recWidth threshold
  output founder resp0..3 relay0..3 adhesion size motility eng0..2 tolerance rate0..2 permeability mix thickness
  stiffness selectivity pump0 pump1 pumpRate0 pumpRate1`, and since step C10 `a0` (= adhesion) `a1 a2 w` (the walls), since step C13 `leverA emitA senseA tuneA leverB emitB senseB pickB
  angleA angleB shareP senseP gateGlue gatePump gateEngine gateDiv gateTurn push` (the field genes and the guides); engine and pump slot codes from
  `moire.genome.engineCode('gt → g + t', band)` and `moire.genome.pumpCode('g', 'out')`. `?founders=1` (one founder
  genome) also gives a single genome, from birth.
- `await moire.tissue.stats()`: touching pairs (closer than the genome's contact reach, 1.15 x the sum of the radii),
  `clusters` (groups of 2 or more), `clusters3`, `isolated`, `largest`, `inLargest`, `sizes` (the 10 largest),
  `contacts` (per cell), `compactLargest` and `compactMean` (cell area over a round blob of the same spread: about 0.9 for
  a packed disc, above 1 where cells overlap, about 1.5 / n for a chain of n), `rgLargest` (its spread, in R); and against
  the previous call: `persistence` (share of the touching pairs then that still touch), `gained` and `lost` (pairs per s),
  `ageMean` and `ageMedian` (how long the touching pairs have touched, s, counted from the first call), `move` (R per s),
  `internal` (the largest cluster's cells moving against each other, R per s, its drift taken out), `shape` (corner
  radii change, share of the radius per s), `turn` (degrees per s). `await moire.tissue.stir(x, y, dx, dy, frames)`: a
  mouse stir (run at 1x, then the speed and the pause are put back), for "does it survive a stir".
- In a condition, `"tissue": true` samples them as `tissue.*`.

### What is kept in git

`experiments/conditions/`, each run's `samples.csv`, `meta.json` and `console.log`, and `experiments/summaries/`
(markdown and SVG) are committed. Screenshots (`shots/` folders, ignored everywhere), clips (`*.webm`), snapshots and
`panel.txt` are ignored; pictures and states worth keeping go into `experiments/keep/` by hand (committed: keep it small,
the repository is public).

### Smoke tests (2026-11-15, GTX 1650, headless Chrome 157 unless said)

- `default-2min` (2000 cells, seed 3, 120 s at x11.8): CSV, panel, 4 shots, a snapshot of 1.1 MB. The count falls from
  1984 to about 810 (the dark clears out, as in step C9; two runs gave 809 and 813: not bit-deterministic), the entropy rate from 16 k/s to 7 k/s; atoms and charge rounding 0
  all the way. Table and plots: `experiments/summaries/smoke/` and `experiments/summaries/tissue-smoke/`.
- `tissue-40` (40 cells, one genome, no evolution, adhesion 0.9, motility 0.6, 60 s at x23 to x27): one cluster of all 40 the
  whole time, about 8 contacts per cell (packed and overlapping: compactness about 2), persistence 0.93 to 0.99 per 5 s,
  the contacts' age growing with the run; the stir at 40 s doubles `move` for a moment, the cluster stays whole.
- `snap-a`, then `snap-b`: a snapshot at 30 s, loaded into a new page and saved again at once: bit-identical; 60 s more
  with atoms and charge rounding 0. The same in Firefox, loading Chrome's file. `tissue-reload`: tissue-40's cells-only
  snapshot (a best-effort load: books re-based, rounding 0).
- Batches with seeds; a run whose eval throws and one that hangs (both recorded as failed, the batch went on); a .webm
  clip; a load into another window size and starting number; the phone layout (the new group sits at the end of the
  rules panel). Console clean in Chrome and Firefox (only Chrome's usual powerPreference warning).

Known issues: ORDER is blank (`matter.order` missing) in the very first sample of a run (no tick has run yet, so the
substances' parameters are not on the GPU yet); the entropy rate is 0 there too (its window needs two read-backs).
Starting a page takes about 15 s of wall time in headless Chrome.

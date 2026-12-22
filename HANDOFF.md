# HANDOFF: Word Road (A02)

Word Road is the language-learning driving game split out of A01 "Catch Me If You Can" (`mjmpercussion-s/catch-me-if-you-can`). The full split plan, owner decisions and reminders still live in A01's `CHANGE_LIST.md` ("Long-term direction", "WORD ROAD SPLIT PLAN"); until Word Road gets its own CHANGE_LIST.md, read that too. A01's `HANDOFF.md` describes the game engine (Spanish mode = `mode 'math'`, `pack 'es'`).

**About the owner:** new to coding: explain every step simply. Accuracy first, then speed; ask rather than guess; be blunt. Progress update every 5–10 min on long tasks. Never put the owner's private email anywhere; commit identity `mjmpercussion-s <mjmpercussion-s@users.noreply.github.com>`.

## Status (2026-12-20, A02-01)
- **LIVE on `main` (owner said "merge", 2026-12-20).** Future work: use a test branch first (owner's process), merge on "merge".
- Play link (GitHub Pages ON since 2026-12-20, from branch `main`, folder `/`): https://mjmpercussion-s.github.io/word-road/
- Repo is Public (needed for free GitHub Pages).
- Catch Me If You Can's matching changes were merged to its `main` at the same time.

## Cartoony art (LIVE since 2026-12-20, A02-01; owner approved mockup 2 + spacing notes, asked for it to be live by morning)
- All drawing is smooth vector art on a full-resolution canvas (`RES` = game unit × screen pixel density). Drawing code: section "Drawing (smooth cartoon art…)" — `ART` colour list, `drawGround` (sand or grass per place), `drawRoad`, `drawDeco` (menu cacti/bushes/rocks), `drawGate` (barrier), `drawPlayer` (car), `draw`.
- Look of every screen: the "Cartoony theme" CSS block near the end of `<style>` (colours in `:root`: --cream, --dark, --orange, --good, --bad…; font Fredoka from Google Fonts).
- Menu layout (owner's mockup-2 feedback): title on a white card, "Steer into the right answer" pill, LANGUAGE picker pill (`#bLang`/`#langPick`) above START, START shows BEST, "🎮 More games: Catch Me If You Can ↗" link (`#bGames`), reset link.
- Answer signs start at the very top of the screen and run BEHIND the question box (owner, 2026-12-20); they are clipped only at the bottom so they never cover the place tag; the bottom bar hides on game over.
- The old Overtake/Freestyle/traffic/power-up/pixel-sprite code is REMOVED (file 216 KB → ~178 KB). The pixel version is on branch `pixel-art-v1`.
- Fixed an old bug: tapping SPEED threw an error (a variable named `L` hid the `L()` text helper). The same bug is still in Catch Me If You Can's Math mode (noted in its CHANGE_LIST).

## Horizon road (LIVE since 2026-12-21, A02-01; owner chose test option 5 "HORIZON B+C" and asked for it live right away)
- During a run the road narrows to a horizon just under the question box (mountain sky), so answers never hide behind the box. The menu keeps the flat road.
- Game logic is unchanged (gates still move in flat world units, same timing). Only drawing maps world -> screen with real camera perspective: `HZ`, `sy`, `sx`, `sk`, `tripP` in the "Horizon road" section. Settings: `HZ.narrow` (.36), `HZ.sky`, `HZ.minScale` (.55: the game's boards are ~2x the test page's, so this matches the test's look).
- Kerbs, dashes, ground patches and scenery icons all move toward the car with the same speed (the test page once had them moving backwards: sign error, fixed).
- Answer signs are painted once into a picture and stretched (smooth growth, no text-size jumps). The HTML #boards divs are gone. #boards' visibility is still used as the hide flag (pause/arrive).
- The car leans with its lane. Gaps "___" show as one plain line (question box, missed list, pop text).
- Test page with all 5 options: proto.html on branch `question-tests`.

## Scenery batch (branch `scenery`, built overnight 2026-12-21, A02-01; NOT live until the owner says "merge")
- 11 places: the 6 old ones + BUENOS AIRES (AR), SANTIAGO (CL), SALENTO (CO, coffee region) + LA HABANA (HA, Cuba) and LA FORTUNA (CR, Costa Rica, Arenal volcano; branch `places2`). `PLACES` has icons (repeat = more common), `stop` (the country's stop sign), `ground` (`GROUND` colours), `lakes` (chance).
- Each place has its own skyline (`SKY` + `drawSky`), ground colour, ~4 new roadside items/buildings (symbols `i-*` / `b-*`), arrival scene `s-XX`.
- Side streets (`streets`, `drawStreets`): T-junctions with the stop sign on the side street (main road has right of way); no random stop signs any more. Lakes (`lakes`, `drawLakes`).
- Roadside items are painted on the canvas from pictures made once from the SVG symbols (`iconPic`, `drawIcons`), not page elements any more (faster). `#scen` is unused now.
- Scenery spread into the open land (far things fill the land, slide off the side as you pass); about 4x as much.
- Arrival box 2.2 s (was 3.2). Engine hum removed; music loop made in code (`music`, `musicStep`; Am-G-F-E guitar, bass, shaker, tune).
- Words: 530 (+150). Place words for all 9 places. New `PAIR_GROUPS`: directions, bignumbers, birds, bugs.

## What's in the app
- `index.html`: the whole game (copied from A01 `main` at commit d7ece3e, incl. the location tag).
  - Menu (approved mockup): WORD ROAD logo, START (opens the Spanish setup screen), language button (`#bLang` → `#ovLang` picker), GAMES link back to Catch Me If You Can, RESET HIGH SCORES (Spanish only).
  - Languages: `LANGS` list (search "Languages (Word Road)"). Only Spanish (Latin America) is `ready`; French, German, Swedish, Korean, Spanish (Spain) show as COMING SOON, in the owner's order. Picked language saved as `wordroad-lang`.
  - Removed: Music, Math setup/questions, the stick man, Overtake's menu entry. **Still in the file but unreachable:** the Overtake/Freestyle engine code (traffic, freestyle, power-up), because the road/car drawing and update loop share it. Cleaning that out is a later job.
  - Saved-data names are the old `overtake-…` ones on purpose (same github.io address as A01, so bests, settings and the tracking link carry over).
- `words.csv`, `verbs.csv`, `questions.csv`: Spanish data. After editing, run `python3 tools/syncwords.py`.
- `tools/tracking/Code.gs`: the tracking sheet script. New **Language** column added at the end of both tabs (only ADD columns, never rename/reorder).
- `tools/loadcheck.js`: load-error check (`node tools/loadcheck.js index.html`).

## Tested (A02-01, headless phone-size browser, both apps served from one local address)
- Menu, language picker (coming-soon ones can't be picked), setup screen, a Spanish run with an autopilot (right answers, then wrong ones), game over + missed words, Spanish-only reset list, no page errors.
- Tracking: a `#track=` link links the phone; quitting with SAVE sent a run to a fake sheet, with `language: "SPANISH (LATIN AMERICA)"`.
- Live links checked (2026-12-20): WORD ROAD button → Word Road, GAMES → Catch Me If You Can, and an old Spanish best saved by Catch Me If You Can showed up in Word Road (same github.io address). NOT yet tested on a real phone by the owner.

## Next
- Update the friends' guide play link to Word Road; owner re-pastes `Code.gs` (new Language column) when they deploy the sheet.
- Cartoony art: DONE (see above). The separate test page Test page `smooth.html` (owner request, A02-01): BUILT on `split`. Link: https://mjmpercussion-s.github.io/word-road/smooth.html . Simplified on purpose (Spanish, English→Spanish, 3 lives, missed words). Owner decides whether the real game should switch to this style.
- Then French, German, Swedish, Korean (words only), then Spanish (Spain).

## Saved pixel-art version
- Git branch **`pixel-art-v1`** (a frozen copy; never build on it) = Word Road exactly as it was with the pixel art (2026-12-20). If the game switches to the cartoony look and the owner wants pixels back, restore from this tag (e.g. `git checkout pixel-art-v1 -- index.html`, then re-apply any newer word/feature changes). View it: https://github.com/mjmpercussion-s/word-road/tree/pixel-art-v1
- If the switch happens, plan it so the art is one swappable layer (drawing code separate from game logic); then a PIXEL / SMOOTH setting is possible too.

## Chat log
- A02-01: Word Road split (copy Spanish out of A01, language picker, menu links between the two apps)

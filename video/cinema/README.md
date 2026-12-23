# Feature films

Every product film on the site, except the long homepage hero, is made here: real 3D (three.js), drawn frame by frame in headless Chromium, no recordings.

## Rules
1. Show the real product. Draw the actual TopEdge AI screen (see `public/docs/img`, `public/aiii`) with real words, built from separate pieces with `studio.js`. No grey placeholder bars, no toy objects.
2. One idea at a time. The camera frames only the part in use; the rest falls out of focus.
3. Cause and effect in one continuous shot: a tap, what it changes, what the shopper gets. Things turn into the next thing, they do not pop in and out of an empty room.
4. Heroes: words alone (two short lines), then the picture. Clips have no word cards, the page prints the sentence beside them.
5. The moment that matters gets the close-up and at least 0.8 s of stillness.
6. Light tells the story: green spills when something succeeds. The room is a matte wall in one soft colour with window light; `src/rooms.js` gives every clip on a page its own colour.
7. Only facts that are on the site. Store Urban Thread, shopper Priya Sharma, Sky Linen Shirt, 2,419 rupees, order #1042.
8. The loop closes: the last frame leads into the first.

Reference films: `src/films/brain/h.js` (hero) and `src/films/journeys/t3.js` (clip).

## Files
- `src/kit.js`: the API (`film({...})`, cards, phone, tiles, coins, parcel, finger, words, camera).
- `src/studio.js`: the look. `panel` (a product screen in liftable pieces), `piece`, `pane` (frosted glass), `decal`, `halo`, `silk` (the room).
- `src/films/<name>.js`: home films. `src/films/<page>/{h,t1..,s1..}.js`: feature page films.
- `src/direct.js`: applied to every film. Depth of the interface is drawn at 42% (`DEPTH` in the kit), props fade in instead of popping, tilts are a hint, and the camera steps back until every screen is whole, in each frame shape. Phones get their own shot, never a crop.
- `src/motion.js`: springs with almost no bounce.
- `src/engine.js`: averages 10 or more renders per frame, each with its own moment, lens point, sun and sky direction. That gives motion blur, depth of field, soft shadows and smooth edges.

## Use
```bash
npm install && node scripts/icons.cjs > src/lucide.json
npx vite                                             # preview server on 5195, needed for stills
node scripts/stills.cjs journeys/t3 sheet.png 4 0 1 2 3 4 5
node scripts/queue.cjs /tmp/frames journeys/t3       # frames, then every encode the site uses
```
A changed film needs a new file name (`7` in `home/cart7`, `-v7` in `t1-v7`; `ED` in queue.cjs), or caches keep showing the old one.

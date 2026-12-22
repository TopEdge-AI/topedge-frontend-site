# Feature films

Every product film on the site, except the long homepage hero, is made here: real 3D (three.js), drawn frame by frame in headless Chromium, no recordings.

## Rules
1. One idea on screen at a time, at most three props, one of them moving with purpose.
2. Heroes: words alone, then the picture with no caption, then the payoff. Props leave before words appear.
3. Clips (`t` tiles, `s` showcases) have no captions. The page prints the sentence beside them.
4. Show it with objects: a switch, a parcel, a key, coins, two cards becoming one.
5. Only facts that are on the site. Store Urban Thread, shopper Priya Sharma, Sky Linen Shirt, 2,419 rupees, order #1042.
6. The loop closes: the last frame leads into the first.

## Files
- `src/kit.js`: the API (`film({...})`, cards, phone, tiles, coins, parcel, finger, words, camera).
- `src/films/<name>.js`: home films. `src/films/<page>/{h,t1..,s1..}.js`: feature page films.
- `src/engine.js`: averages 12 renders per frame, each with its own moment, lens point, sun and sky direction. That gives motion blur, depth of field, soft shadows and smooth edges.

## Use
```bash
npm install && node scripts/icons.cjs > src/lucide.json
npx vite                                             # preview server on 5195, needed for stills
node scripts/stills.cjs journeys/t3 sheet.png 4 0 1 2 3 4 5
node scripts/queue.cjs /tmp/frames journeys/t3       # frames, then every encode the site uses
```
A changed film needs a new file name (`6` in `home/cart6`, `-3d` in `t1-3d`), or caches keep showing the old one.

# Cinema: films rendered in 3D

A small film renderer on three.js. The phone, the plaster set, the cards and the sun are real 3D objects,
and every frame is a pure function of time, so any frame can be rendered alone and always comes out the same.

One output frame is the average of 14 to 28 renders. Each has a slightly different moment, lens position and
sun direction, which gives real motion blur, depth of field, soft shadows and anti-aliasing (`src/engine.js`).

```bash
cd video/cinema && npm install
BROWSER=none npx vite                                                     # keep running
node scripts/stills.cjs /tmp/stills 12 1600 900 1.6 7.9 13.4              # a few frames, to look at
node scripts/render.cjs /tmp/wide /tmp/cart5.mp4 1920 1080 30 14 4        # the film (resumes if stopped)
node scripts/render.cjs /tmp/tall /tmp/cart5-tall.mp4 900 1125 30 14 4    # the phone cut
scripts/publish.sh cart5 /tmp/wide /tmp/tall 7.9                          # site encodes and posters
```

- `src/films/cart.js`: the abandoned cart film. Camera holds, light, cast and timing are tables at the top.
- `src/ui.js`: the phone screens and cards, drawn on canvas. `src/objects.js`: phone, set and slabs.
- `scripts/shirt_plates.py`: cuts the Sky Linen Shirt out of our own launch film.
- To add a film, write `src/films/<name>.js` and list it in `src/main.js`.

Lighting starts warm, falls to dusk as the clock rolls 25 minutes, and returns when the order is paid.

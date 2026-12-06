# Runtime and capture

## Starter

This is a small procedural **material and motion study**, not the completed fox film or a reconstruction of the generated image. A felt fox, quilt, leaves, and yarn trees frame a golden thread revealing toward a stitched sunrise over 18 seconds.

Copy `assets/lib/` and `assets/starter/` as adjacent directories. From the copied starter directory:

```bash
npm install --ignore-scripts
npm run serve
```

Open `http://127.0.0.1:8000/starter/`. The server root is the parent so `/lib/` resolves. Three.js is installed locally; there is no CDN dependency. Keep node_modules and capture output outside redistributed skill archives.

Opening `index.html` directly with `file://` cannot run its ES modules under normal browser security. That route shows the concept image and local-server instructions. HTTP startup errors also display recovery instructions. To verify both paths and a missing dependency, run `node scripts/check-startup.mjs` with Playwright available and the server running.

In an existing build system, import the helpers and pass its installed `THREE` namespace to `createTextileKit(THREE)`. Avoid a duplicate Three.js copy. Dispose shared resources when their owning scene is destroyed.

## Absolute film time

One time in seconds writes all visible state: camera, pose, thread progress, completed repairs, light, captions, and sound-event selection. Seed layout once. Precompute irregular events or evaluate deterministic functions. Accumulated rotations, fresh per-frame randomness, and wall-clock CSS transitions cannot establish reproducible frame state.

The starter exposes `window.threadbound`:

- `duration`: seconds.
- `seek(t)`: pause and render the absolute time.
- `renderAt(t)`: render without advancement.
- `play()`, `pause()`: control playback.
- `getState()`: serializable diagnostics.
- `renderer`: renderer diagnostics.

`?still=9` opens paused at nine seconds; zero stays zero. End states clamp. There is no hard-coded loop. For a seamless loop, design and inspect the join.

Adapt upstream live springs with analytical solutions or fixed-step replay from a known seed. Changing the clock alone cannot make a history-dependent simulation seekable.

## Capture

`scripts/capture.mjs` uses project-installed Playwright or `PLAYWRIGHT_MODULE`, opens a local URL, pauses through these hooks, saves PNGs, and fails on page/shader/request/HTTP errors. `CHROME_PATH` selects an installed browser executable when needed. With the starter server running:

```bash
node scripts/capture.mjs --url http://127.0.0.1:8000/starter/ --out /tmp/threadbound-shots --times 0,6,12,18
```

Use `--width 1080 --height 1920` for portrait. The script writes frame state and renderer counts beside images. Inspect the PNGs; capture success alone does not establish visual quality.

For video, render an ordered sequence at `frameIndex / fps`, encode at that fps, then mux an explicitly produced audio mix. OfflineAudioContext or an authored file can provide deterministic audio. Inspect encoded frames, colour, duration, aspect, onset cues, and final frame. Check actual tool availability.

## Quality and verification

Choose a pixel budget before building. Reduce background seams, far fibres, shadow casters, and cloud detail before losing hero expression. Full shell fuzz and postprocessing are optional upgrades.

Match deformed visible meshes with shadow/depth and fur poses. Expand bounds for motion. Grouped mesh seams and faces should share their moving parent.

- Inspect beginning, action, transformation, ending, and a material close-up at each requested aspect.
- Sample times chronologically and out of order; repeated times should reproduce state and image within rendering tolerance.
- Play through once to reveal pacing and contact slips that seeks do not show.
- Recompose narrow views around the hero; cropping landscape may lose the action.
- Check Pause, Replay, focus, and reduced-motion behaviour. The starter starts paused for reduced motion but accepts explicit Play.
- Report actual browser errors, measured counts/cost, and missing checks. Desktop verification is not a mobile performance claim.

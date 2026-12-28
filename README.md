# Reef Count

Run `npm ci`, `node test.mjs`, `node play-test.mjs` and `npm run build`. Serve `dist` over HTTP. The checked-in game requires WebGL 2 and has no CDN dependencies.

Count the fish and tap a number or press 1–9 or 0 for ten. A first-try answer earns one star. The note controls music and the speaker controls feedback. Both are saved locally. Tap a fish to send it diagonally toward the farthest safe corner. It joins the nearest formation slot to that corner while nearby fish fill the opening. Each regular glide lasts at least eight seconds. Fish follow curved turns with head-led body flexion.

The school uses one instanced mesh with perspective depth and shader-animated fins. The WebGL 2 scene combines that school with a fullscreen reef pass and a shared bubble and particle buffer. The shader in reef.glsl draws the surface, underwater light, caustics and fronds over dist/reef.png. The reef uses depth-weighted parallax on one illustration. The previous geometry generator in ocean.js remains available for comparison, outside the active rendering path.

The frame counter measures the entire animation loop. Check sustained performance on a physical device in both orientations. The test in play-test.mjs exercises the scene, input and scoring with a mock display and does not test GPU performance.

Three incorrect guesses on the same count end the game. Each wrong number gets a red X and is disabled. A correct answer clears the mistakes, and only first-try answers earn stars. Play again resets the score and shuffles the next cycle.

The original Ocellaris.glb is joined by seven procedural meshes in school.js. Each round picks a random species other than the preceding one. Section profiles, breadths, joint pivots and swimming rates are specified per species. The front and back halves of the 540×3948 atlas in dist/school.png contain the body and paired fin layers. Artwork is based on the orthographic sheets in references/. The atlas is already built. Run node bake.mjs with ImageMagick installed to regenerate it.

# Reef Count

Run `npm ci`, `node test.mjs`, `node play-test.mjs` and `npm run build`. Serve `dist` over HTTP. The checked-in game requires WebGL 2 and has no CDN dependencies.

Choose a mode on the opening screen. The home button returns to mode selection. Count asks for the whole school within the selected range (1–5, 5–10 or 1–10). Mixed fish asks for 1–5 or 5–10 of the pictured species alongside 2–4 other fish from one or two unrelated species. Addition and subtraction show two hovering groups. A correct answer displays the result below the equals sign. Equal groups in subtraction give zero, shown as a numeral.

Tap a number or press 1–9. The 0 key chooses zero in subtraction and ten in the other modes. A first-try answer earns one star. The note controls music and the speaker controls feedback. Both are saved locally. Tap a fish to send it diagonally toward the farthest safe corner. It joins the nearest formation slot to that corner while nearby fish fill the opening. Each regular glide lasts at least eight seconds. Fish follow curved turns with head-led body flexion.

The school uses one instanced mesh per visible species with perspective depth and shader-animated fins. The WebGL 2 scene combines that school with a fullscreen reef pass and a shared bubble and particle buffer. The shader in reef.glsl draws the surface, underwater light, caustics and fronds over dist/reef.png. The reef uses depth-weighted parallax on one illustration. The previous geometry generator in ocean.js remains available for comparison, outside the active rendering path.

The frame counter measures the entire animation loop. Check sustained performance on a physical device in both orientations. The test in play-test.mjs exercises the scene, input and scoring with a mock display and does not test GPU performance.

Three incorrect guesses on the same count end the game. Each wrong number gets a red X and is disabled. A correct answer clears the mistakes, and only first-try answers earn stars. Play again resets the score and shuffles the next cycle.

The original Ocellaris.glb is joined by seven procedural meshes in school.js. Target species and answers run through independent shuffled cycles. Counting uses the selected range, addition uses 2–5 with two positive operands, and subtraction uses 0–4 with two positive operands. Neither repeats at a cycle boundary. Restart clears the count cycle and preserves species progress. Section profiles, breadths, joint pivots and swimming rates are specified per species. The front and back halves of the 540×3948 atlas in dist/school.png contain the body and paired fin layers. Artwork is based on the orthographic sheets in references/. The atlas is already built. Run node bake.mjs with ImageMagick installed to regenerate it.

The second mistake reveals a distant great white. A correct answer dismisses it. On the third mistake the shark swims offscreen, reappears head-on in the center, and rushes forward. Then the school converges into the opening mouth and the jaws close once before the score appears. The chomp respects the sound effects switch. The shark is a procedural mesh in shark.js with separate tooth rows, a recessed throat and paired jaw poses. Barracudas use a taller swim area in portrait, a shallower depth range and larger silhouettes.

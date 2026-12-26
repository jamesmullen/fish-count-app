# Reef Count

Run npm ci and npm run build after editing game.js. Serve dist over HTTP. The checked-in build runs with no CDN. Three.js uses WebGL 2 when available, with a CPU triangle renderer for browsers without WebGL. The Fredoka font comes from the original app.

Count the clownfish, then tap a number or press 1–9 or 0 for ten. A first-try answer earns one star. The note controls music and the speaker controls feedback. Both are saved locally. The reef score runs 2 minutes 54 seconds. Restart clears the score.

This slice contains one species and habitat. Counts cycle through shuffled sets of ten. Test in portrait and landscape, including wrong answers, restart and automatic advance.

Run node test.mjs for camera projection and visibility checks. To regenerate the three lit reef passes, run blender -b -t 8 -P reef.py with Blender 4.3. The browser composites those passes with fixed positions and animated water.

# Reef Count

Run npm ci and npm run build after editing game.js. Serve dist over HTTP. The checked-in build runs with no CDN. Three.js uses WebGL 2 when available, with a CPU triangle renderer for browsers without WebGL. The Fredoka font comes from the original app.

Count the clownfish, then tap a number or press 1–9 or 0 for ten. A first-try answer earns one star. The note controls music and the speaker controls feedback. Both are saved locally. The reef score runs 2 minutes 54 seconds. Restart clears the score.

This slice contains one species and habitat. Counts cycle through shuffled sets of ten. Test in portrait and landscape, including wrong answers, restart and automatic advance.

Run node test.mjs for projection and lighting tests. ocean.js rasterizes 3D surfaces into depth, normal and material buffers at viewport changes. current.js bakes fixed lighting and shadows at scene creation, animates caustics and renders swaying grass in a Web Worker. The main thread uses the same renderer if workers are unavailable. There are no background image assets.

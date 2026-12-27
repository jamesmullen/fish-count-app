# Reef Count

Run `npm ci`, `node test.mjs` and `npm run build`. Serve `dist` over HTTP. The checked-in game requires WebGL 2 and has no CDN dependencies.

Count the clownfish and tap a number or press 1–9 or 0 for ten. A first-try answer earns one star. The note controls music and the speaker controls feedback. Both are saved locally. Tap a fish to send it diagonally toward the farthest safe corner. It joins the nearest formation slot to that corner while nearby fish fill the opening. Each regular glide lasts at least eight seconds. Fish follow curved turns with head-led body flexion.

The school uses one instanced mesh with perspective depth and shader-animated fins. The CPU builds geometry and places colonies on rock surfaces when the viewport changes. WebGL draws the scene, including the ocean, light, particles and wake. The first frame after setup or context restoration generates two GPU textures for sunlight and caustics.

Run `node profile.mjs` to measure reef geometry construction and triangle counts. The in-game FPS counter covers the entire frame. Test on a physical phone in portrait and landscape to assess sustained performance.

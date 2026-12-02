# Cartridge 360

A Reddit arcade inspired by the numbered game menus on multi-game DVD and VCD discs. Start with **Outpost 09**, a 45-second survival game with original robot and outpost graphics.

Open the interactive post, then pick the daily layout or practice. The daily layout is shared across players and changes at 00:00 UTC. Practice uses a fresh layout. Both modes are currently unranked. Each drone is worth 100 points and each full second survived is worth 10.

On touch, use the arrows to move, B to jump, and A to fire. Hold two controls at once to move and fire. On keyboard, use arrow keys to move, Up or Z to jump, X or Space to fire, and Escape to pause or resume. Sound starts muted by default.

## Development

Use the Node 24 version pinned in `.nvmrc`. The app uses the Devvit Web starter with React, Vite, Hono, and two WebView entry points.

```sh
npm ci
npm run test:types
npm run lint
npm run test:unit
npm run build
```

For a Reddit playtest, sign in with `npm run login -- --copy-paste` using a developer account that can access the app and moderate the test subreddit. Run `npm run dev` for the subreddit in `devvit.json`. In Cloud, use the environment's Devvit startup instructions for the writable CLI state and proxy setup. A Reddit playtest is needed to verify inline expansion and the host-post discussion button.

The Canvas battlefield requires real-time visual tracking and input. Menu, buttons, pause, and results use HTML. The palette, sprites, and synthesized chime are original. The app loads no remote fonts or media.

See [HANDOFF.md](HANDOFF.md) for the current milestone and [the project brief](PROJECT%20%281%29.md) for the remaining scope.

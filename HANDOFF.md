# Cartridge 360 handoff

## 2026-12-02

Starting from `work` at `a84fb6e` (the checked-out GitHub main revision). The project brief is tracked as `PROJECT (1).md`. Preserve the Devvit Web starter's inline and expanded React entry points, Hono server, and subreddit post hooks.

First slice in progress: original DVD/VCD-style menu and Outpost 09, deterministic UTC daily runs and practice, and navigation to the host Reddit discussion. The cloud proxy denied the official documentation and Devpost rules requests. Use the installed Devvit 0.15.6 SDK types and starter APIs. Contest status is unverified. The prior environment check found no CLI Reddit session.

### Implemented and verified locally

- The inline post shows a yellow numbered disc menu and calls the starter's `requestExpandedMode`. The expanded entry adds a short skippable disc read, mute preference, touch and keyboard controls, pause on blur or visibility loss, results, and retry. Source is in `src/client/{splash,game}.tsx` and `src/client/index.css`.
- Outpost 09 uses a 320×240 Canvas and original geometric artwork in `src/client/games/drawOutpost.ts`. `src/shared/outpost.ts` owns the pure 60 Hz simulation. Runs end at 45 seconds or zero health. The score is 100 per drone and 10 per full second survived.
- `GET /api/daily` uses Hono and server UTC with a seeded drone pattern that changes at midnight. Practice starts with a fresh seed. Both modes are unranked. The expanded view uses the Devvit SDK to link to the current Reddit post when context is present. Custom post creation now uses the Cartridge 360 title.
- The sample counter UI, routes, and payload types were removed. No new dependencies were added.

### Checks

- `npm run test:types`, `npm run lint`, `npm run test:unit` (5 passed), `npm run build`, and `git diff --check` passed.
- A temporary Playwright/Chromium smoke check served the built WebView files and forwarded the actual Hono daily endpoint with a local Devvit subreddit context header. At 320 CSS pixels it verified the splash rendered, the daily returned HTTP 200, the game opened by touch without horizontal overflow, simultaneous move and fire both affected Canvas, touch pause/resume and keyboard navigation worked, and practice reached results and retried without page errors. This check used no Reddit login and did not test Reddit's inline-to-expanded transition.
- `node_modules/.bin/devvit whoami` still reported no login after setting writable CLI state and the proxy flag. To verify in Reddit, apply the cloud draft's allowed Reddit domains, complete OAuth privately with an authorized developer account, run `npm run dev` on the configured test subreddit, and exercise inline expansion and discussion navigation on a phone. Contest rules and eligibility remain unverified.

### Next smallest task

Implement and test ranked start and completion for Outpost 09. Capture bounded per-tick input changes for deterministic server replay. Use SDK Redis transactions to reserve up to three attempts per authenticated player, subreddit, and challenge, and to accept a run once with its best score. Keep attempt and replay logic testable independently from Reddit. After persistence is verified, add the real subreddit leaderboard and user-initiated result sharing. Keep the focus on Outpost 09 until those gates are met.

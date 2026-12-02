# Cartridge 360 — Project specification and agent handoff

**Status:** Greenfield specification; implementation and hackathon eligibility not yet verified.  
**Working title:** Cartridge 360 (trademark clearance pending).  
**Target:** Reddit Game of the Day hackathon, subject to current official rules.  
**Product:** A nostalgic daily retro arcade inside Reddit.  
**Tagline:** One disc. A different challenge every day.

## 1. Read this first

Build a genuinely playable, mobile-first recreation of the *experience* of childhood multi-game DVD/VCD discs, not a modern arcade dashboard with retro decoration. The founder remembers a yellow numbered 360-in-1 game selection menu and games such as Contra-like shooters. Similar multi-game discs and compatible DVD/VCD players circulated in multiple countries; exact hardware, menu and game counts varied. The specific childhood disc has not been identified. Do not claim an exact historical reconstruction or universal recognition.

The founder explicitly rejected mandatory programming education, sales agents and unnecessary AI features. Entertainment, nostalgia, daily competition and social interaction are the product's value. No AI API, paid infrastructure, wallet, token or external account should be required. The founder is developing from a phone with limited mobile data, using cloud coding agents and GitHub. Make the project easy to resume across agents and sessions.

Before implementing, inspect the existing repository and this document. If work already exists, preserve it and continue the next incomplete task. Do not repeat audits, rewrite working systems, or spend credits generating lengthy reports. Never push or merge without explicit authorization. Do not invent completed work.

## 2. Historical reference and art direction

The reference is the inexpensive home DVD/VCD player with two wired game controllers and a disc advertised as containing hundreds of games, often 300-in-1, 360-in-1 or similar. The experience was typically a simple TV menu, numbered titles, directional navigation, immediate launch, low-resolution graphics, limited lives and a return to the selection screen. Many compilations contained unlicensed NES games; those ROMs are NOT assets for this project.

Research leads (not verified asset licenses): search for `Super Game VCD 300 game selection menu`, `360 in 1 DVD game disc yellow menu`, `DVD player game controller 2000s`, and `372 in 1 DVD game menu`. Reference discussions: https://www.reddit.com/r/PHGamers/comments/1jiq7cd/cant_remember_what_this_bootleg_console_was_called/ and https://www.reddit.com/r/PHGamers/comments/1vygdmq/childhood_gaming_nostalgia/. Treat these as leads, not authoritative proof of a particular disc or permission to reuse imagery. Ask the founder for a reference photograph if available; otherwise use the following original visual interpretation.

### Visual contract

- Primary screen: a warm yellow/ochre background, dark navy or near-black bitmap-style lettering, a compact title strip, a numbered vertical game list, a conspicuous triangular selection cursor, and a small page counter. Use original composition, lettering and artwork rather than tracing a specific commercial menu.
- Render the game area in a 4:3 virtual TV viewport, e.g. 320×240 logical pixels. Scale responsively with nearest-neighbor rendering; preserve aspect ratio and letterbox as necessary. Do not force the whole phone interface into 4:3.
- Use an original 8-bit-inspired palette, tile-based scenery, chunky silhouettes, limited animation frames, hard pixel edges and simple HUDs. No gradients, glassmorphism, modern SaaS cards, oversized rounded corners or glossy 3D artwork inside the retro screen.
- Optional subtle scanlines/CRT curvature, disabled by default or easily toggled. Never obscure text, create rapid flashes or impair performance.
- Boot experience: original brief disc-loading screen, title reveal and a short original synthesized chime; skippable and muted until user interaction. First meaningful interaction should be fast.
- Menu navigation: up/down, confirm/start, back, page navigation if useful. On touch, make each row directly tappable. On desktop, support arrows, Enter, Escape and documented game keys. No dependence on physical gamepads.
- Touch controls sit below the viewport: directional pad, A/B and pause/start. Use large targets, multi-touch and clear pressed states. Avoid accidental browser scrolling during gameplay while preserving ordinary page scrolling outside it.
- Original audio: synthesized square/triangle/noise-style cues, mute toggle, persist preference. No recognizable melodies or sampled commercial game sounds.
- The result should evoke turning on a childhood television and picking a game, not browsing a modern app store. Modern accessibility and reliability should remain underneath the retro presentation.

Illustrative menu (not an exact historic layout):

```text
       CARTRIDGE 360
       DAILY GAME DISC

 > 001  OUTPOST 09       TODAY
   002  TANK SIEGE       PRACTICE
   003  TURBO RUSH       PRACTICE

       DAILY RECORD: ----
       SELECT / START
```

Only list implemented games. The 360 name expresses the multicart inspiration, not a claim that 360 games already exist. Do not pad the list with fake titles or duplicate games. Future entries can be marked clearly as coming soon, but avoid dead-end menu clutter.

## 3. Product loop

1. Open a Reddit interactive post; see the retro menu and today's cartridge.
2. Start in one or two taps; show a short control hint rather than a tutorial wall.
3. Play a 30–90 second daily challenge with a deterministic shared seed.
4. Receive score, result, personal best and daily rank (if available).
5. Retry within the daily attempt allowance or play unlimited unranked practice.
6. Share a compact spoiler-free result into Reddit through supported, user-initiated interactions; return to the menu.
7. Come back tomorrow for a different cartridge or challenge variation.

Proposed defaults: three ranked attempts per UTC day, highest accepted score counts, unlimited practice, daily rotation through available games. Display the reset time and attempts remaining. The same seed and rules apply to all players for a given challenge. A disconnect must not create unlimited ranked retries. Keep difficulty approachable; do not make the first attempt punishing. These defaults are adjustable after playtesting.

## 4. MVP games

Implement one excellent game end-to-end before adding others. Target three distinct games only if time permits. All names are working titles and require clearance before public launch.

| Game | Original gameplay | Controls | Daily variation |
|---|---|---|---|
| Outpost 09 | Side-view survival shooter: defend an outpost from original robotic enemies, dodge and fire; score for survival and defeated enemies | Left/right, jump, fire | Spawn waves, terrain and enemy mix |
| Tank Siege | Top-down arena: maneuver an original tank, protect a beacon, destroy hostile drones | Four directions, fire | Arena layout and wave pattern |
| Turbo Rush | Top-down lane racer: avoid traffic and obstacles, collect bonuses, survive a timed course | Left/right, optional boost | Traffic pattern and obstacle sequence |

Do not copy Contra levels, Battle City maps, Road Fighter sprites, characters, logos, ROMs or code. Original geometric pixel sprites are acceptable and preferable to unlicensed assets. Stretch idea: Blast Zone, an original maze-based timed puzzle, only after the core is stable.

Each game implements start, update, render, input, pause, game over, reset and deterministic scoring. Document score rules and cap impossible values. Use consistent HUD conventions (score, timer, lives) and readable hit feedback. Include a clear end state; no endless sessions in ranked mode. Practice may be unlimited in attempts, not necessarily duration.

## 5. Hackathon and Reddit integration

Official links to verify before committing: https://redditgameofday2026.devpost.com/ and https://redditgameofday2026.devpost.com/rules ; developer documentation: https://developers.reddit.com/docs/ . Prior conversation reported a $35,000 prize pool, December 8 US deadline (December 9 WAT), and four equally weighted criteria: delightful UX, polish, Reddit-native interaction and daily content. These are UNVERIFIED planning inputs, not authoritative facts. Confirm event is active, exact deadline/time zone, Nigerian eligibility, entry requirements, judging weights, permitted tools, required Devvit SDK, submission artifacts, and publication/test requirements. If event cannot be verified, notify founder and continue as a standalone prototype only with approval; do not pretend submission is possible.

Design against these four provisional goals regardless of contest status:

- Delight: instantly recognizable retro experience, responsive controls, satisfying feedback.
- Polish: no broken routes, dead buttons, blank screens, fake data or inaccessible core flow.
- Reddit-native: use interactive posts, authenticated Reddit identity, community-scoped leaderboards and optional user-initiated result sharing. No spam or automatic unsolicited comments.
- Daily content: server-derived day/seed, fair challenge rotation, persistent results and clear reset behavior.

Use current official Devvit Web starter and supported APIs. Do not assume a particular SDK version, endpoint shape, identity field, Redis method or deployment command; verify against installed package types and current docs. Reddit hosting and interactive posts are the final target. A Vercel or browser preview is optional and does not replace required Reddit integration. Verify cloud CLI authentication and publishing from mobile early; do not request passwords or expose tokens in chat.

## 6. Technical architecture

Proposed stack: TypeScript, Canvas 2D, lightweight UI using the official Devvit starter's supported framework, CSS for menu and touch controls, Devvit server runtime and supported persistent storage (prefer built-in Redis if supported). Avoid a heavyweight engine unless it materially accelerates implementation. No external database or paid API by default. Use a seeded PRNG and fixed simulation timestep; separate simulation from rendering and use requestAnimationFrame for presentation. Pause on visibility loss, reset held input on blur, and prevent duplicate loops. Avoid frame-rate-dependent scoring.

Suggested layout (adapt to the actual starter; do not replace working structure):

```text
PROJECT.md
README.md
HANDOFF.md
src/
  client/
    screens/        # boot, menu, play, results, leaderboard
    ui/             # retro shell, HUD, touch controls
    games/          # individual game modules
    engine/         # loop, input, seeded RNG, audio, rendering
  shared/           # game contracts, challenge rules, validation
  server/           # Devvit handlers, identity, scores, persistence
assets/             # original assets + provenance manifest
 tests/             # deterministic simulation and service tests
```

Logical contracts (not prescribed SDK APIs):

```ts
type GameId = 'outpost-09' | 'tank-siege' | 'turbo-rush';
type Challenge = { id: string; dayUtc: string; gameId: GameId;
  seed: number; rulesVersion: number; durationMs: number };
type InputEvent = { tick: number; action: string; pressed: boolean };
type RunResult = { runId: string; challengeId: string;
  score: number; elapsedTicks: number; inputs: InputEvent[] };
```

Server owns challenge identity, seed, attempt count, authenticated player identity and accepted results. Client owns rendering and input; never trust client-provided identity or leaderboard rank. Keep a pure simulation module usable for server replay where practical. Use integer ticks and deterministic RNG; do not use Math.random or wall-clock time inside simulation logic. Version rules so a deployment does not silently change an active challenge.

## 7. Persistence, fairness and security

Logical operations: get current challenge; start ranked run; submit run; get leaderboard and personal result; get practice configuration. Implement via supported Devvit server routes. Use server time for UTC day and stable challenge IDs. Derive seeds from day and rules version; choose rotation only from implemented games. Community-scoped storage keys should include community/post scope as appropriate, challenge ID and player ID. Keep challenge scope consistent so multiple posts do not accidentally create extra attempts.

- Start run: authenticate, validate challenge, reserve attempt atomically, return unique run ID and expiry. Use supported atomic primitives or a documented safe equivalent. Handle retries idempotently.
- Submit: verify ownership, challenge, expiry, bounds and run state; accept once; update personal best and leaderboard consistently. Prefer deterministic input replay on server to validate score, with bounded payload size and computation. If replay is infeasible, use strict score/time/input plausibility checks and disclose that leaderboard integrity is best-effort; never claim cheat-proof scoring.
- Rank by highest score, deterministic tie handling (e.g. earliest accepted score). Limit leaderboard to a reasonable top-N plus current player. Do not expose private identifiers beyond supported public display names.
- Rate-limit writes, validate payloads, reject NaN/negative/impossible scores, cap event count, reject stale or duplicate runs. Do not trust browser local storage for ranked data. No secrets in client bundles or repository. Avoid collecting unnecessary personal data.
- Practice is explicitly unranked. Offline/preview mock storage must be visibly labeled and must never masquerade as real Reddit scores.
- Define day rollover policy: a run started before midnight may submit within its short expiry against the original challenge; do not apply it to the next day.

## 8. Accessibility and performance

Mobile-first, including narrow Android screens and Reddit webviews. Keep controls reachable without horizontal scroll. Support keyboard, visible focus, labeled buttons, sufficient contrast, reduced motion, mute and pause. Avoid rapid flashing. Do not rely solely on color to indicate state. Make menu and results accessible HTML rather than canvas-only text. Real-time gameplay accessibility limitations should be documented, not hidden.

Target small initial bundle and original compact sprite sheets; avoid remote fonts, large videos and unnecessary dependencies. Aim for smooth 60 FPS on capable devices with graceful degradation; verify on actual mobile hardware if possible. Avoid network requests in the game loop. Cache static assets using supported platform mechanisms. Keep touch input responsive and support simultaneous movement and fire. Founder has limited data: use cloud builds, small preview assets and concise status updates.

## 9. Copyright and brand safeguards

The goal is historical atmosphere, not copying protected expression. Create original menu layout, artwork, characters, maps, audio, code and game names. Do not bundle ROMs, emulators with unauthorized game content, extracted sprites, commercial soundtracks, original logos, box art or screenshots as product assets. Do not trace reference screens pixel-for-pixel. Avoid marketing that implies endorsement by Nintendo, Konami, Reddit or a DVD manufacturer. Use Reddit branding only as permitted by platform rules. Verify licenses for fonts, libraries and any third-party assets; keep an asset manifest with source, author, license and attribution. Check working title and game names for trademark conflicts. These are risk-reduction measures, not legal clearance.

## 10. Implementation order and acceptance gates

- [ ] P0: Verify contest and platform requirements; initialize or inspect repo; record actual stack and commands in README; confirm cloud Devvit auth/test path.
- [ ] P1: Original retro shell, menu, viewport, touch/keyboard controls, mute, pause; responsive browser preview. Gate: menu navigates and starts a real game on phone.
- [ ] P2: Outpost 09 vertical slice, deterministic simulation, HUD, scoring, game over and restart. Gate: complete playable run with no console errors and repeatable seed behavior.
- [ ] P3: Reddit interactive post integration, server identity, daily challenge, ranked attempt and result persistence. Gate: two users see same challenge; reload preserves attempts and score; duplicate submit rejected.
- [ ] P4: Leaderboard and user-initiated result sharing; clear practice mode and daily reset. Gate: scores persist and rank correctly; no fake social data.
- [ ] P5: Add Tank Siege, then Turbo Rush if time permits. Gate: each has distinct mechanics and passes shared lifecycle tests. Do not sacrifice core polish for game count.
- [ ] P6: Mobile playtest, performance/accessibility fixes, asset provenance, README, demo recording and verified submission checklist. Gate: production build and required Reddit test/publish flow pass.

If deadline is tight, ship one polished game with meaningful daily variations and real community features rather than three broken games. Verify that reduced scope still meets official requirements. No mandatory AI features, educational mode, payments, multiplayer networking, external auth, achievements marketplace or elaborate progression system in MVP.

## 11. Test matrix

Unit: deterministic seed replay; score calculation; collisions; input transitions; UTC boundary; challenge rotation; attempt cap; duplicate submission; malformed payloads; score bounds; leaderboard ordering. Integration: identity from platform; storage persistence; concurrent starts; stale runs; community isolation; retry behavior; daily rollover; sharing permission failures. UI: boot skip, menu navigation, touch multi-input, keyboard, pause/resume, mute, restart, game over, viewport resize, background/foreground, slow connection, empty/error leaderboard, no horizontal overflow. Run actual package lint/typecheck/test/build commands and record outputs; do not claim tests passed without execution. Verify official Devvit playtest on a test subreddit before submission if supported and required.

## 12. Demo and submission

Suggested 45–60 second demo: show the yellow numbered menu and disc boot (5s); start today's game and play (15s); show score and leaderboard (10s); show another player's result or a real community interaction (10s); show tomorrow's reset and practice mode (5s). Use real product footage, not mockups presented as working features. Explain inspiration as multi-game DVD/VCD childhood nostalgia, not an official recreation. Include repo, actual playable Reddit post, installation instructions, screenshots, video and other artifacts only as required by verified rules. Record exact deadline and submission status. Never publish or submit on founder's behalf without authorization.

## 13. Agent continuity protocol

Maintain HANDOFF.md after each meaningful milestone with date, current branch/commit, implemented features, files changed, exact commands run and results, known issues, next smallest task, platform/auth blockers, and any decisions requiring founder approval. Update checkboxes here only when acceptance gates are met. Never put secrets in handoff. Keep README runnable and distinguish browser preview from Reddit runtime. Preserve local uncommitted changes and check git status before edits. If another agent resumes, read PROJECT.md, HANDOFF.md and relevant source files; do not restart or audit the whole repo. Implement the next incomplete gate, validate, update handoff and report concisely. If no repo exists, ask founder where to create it or use the explicitly provided workspace. If a cloud environment cannot authenticate Devvit, complete local testable work and provide exact remaining user action; do not fake deployment.

### Initial prompt for a coding agent

Read PROJECT.md in full. Build Cartridge 360 as specified, preserving the original multi-game DVD/VCD nostalgic experience while using original IP. Verify the current Reddit hackathon rules and official Devvit starter first. Inspect existing files and continue from HANDOFF.md if present. Implement the smallest complete vertical slice before expanding: retro menu, one real game, daily challenge, persistent Reddit score and community leaderboard. Use mobile-first controls, deterministic simulation and free supported infrastructure. Do not add AI, educational features or unrelated systems. Make direct changes, run necessary tests, update README/HANDOFF.md, and report actual results and blockers. Do not push, merge, publish or submit without approval. Conserve credits; no separate audit or lengthy report.

## 14. Open decisions

Exact childhood reference disc, final name, palette refinements, verified contest eligibility/deadline, actual Devvit SDK and cloud publishing path, ranked attempt limit, and game count are not finalized. Proposed choices above are sensible defaults, not facts or irreversible commitments. Prioritize founder's explicit nostalgic direction over generic modern design conventions.

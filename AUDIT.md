# Stabilization audit — 2026-12-18

## Verified change
| Issue | Root cause | Fix | Verification |
|---|---|---|---|
| Location Change implies selection | Button opens information only | Renamed About location | TypeScript/build and editor diagnostics pass; location logic unchanged |

## Executed regression results
- Production build and TypeScript: PASS; editor diagnostics: no errors.
- Two independent staging browser contexts: quoted reply, original-message navigation, Skip Cancel/Sure and peer synchronization PASS.
- Simulated VisualViewport keyboard at 320, 360, 375, 390, 430px: visible messages and composer, sending, footer restoration and legal access PASS.
- Connected horizontal bounds at 320, 360, 375, 390, 430, 768, 1280px: PASS.
- Controlled staging load: eight independent contexts, four simultaneous pairs, one message per participant; exactly two messages per context PASS. This is an observed test load, not a maximum throughput/capacity claim.

## Remaining limitations and unfinished coverage
- Physical Android Chrome/iOS Safari and native keyboard behavior not tested; Chromium emulation is not equivalent.
- Production Turnstile previously failed DNS resolution in this environment; no fresh successful production challenge or messaging verification in this audit.
- Refresh/reconnect does not persist chat or reply history. Server reply history is an in-memory bounded map and may disappear on Durable Object hibernation. No persistence guarantee.
- Simultaneous Skip, interrupted networks, sustained load, all modal focus paths, swipe direction locking and leak profiling remain incomplete. This is not a comprehensive completion sign-off.
- Existing moderation test checks peer separation only; it cannot establish operator review or durable-block effectiveness.
- No backend or production deployment changes made in this audit. Local preview runs on port 5173.

## Follow-up stabilization findings
- Fixed swipe release retaining a previously crossed reply threshold after vertical direction lock. Synthetic touch-pointer regression against a genuine staging conversation PASS: vertical cancellation and horizontal reply activation.
- Added accessible dialog name association. Skip dialog name, Escape dismissal and return of focus to Skip PASS.
- Corrected malformed middle-dot encoding in location/footer. Build/TypeScript PASS; editor diagnostics clean.
- Backend inspection identifies simultaneous Skip risk: second request is ignored after first request removes its peer; UI can remain searching without an acknowledged request. No verified backend fix yet.
- 20/50/100-user staging runs not executed. Existing per-IP ticket limit is 15/minute per room; larger runs require paced admission, not bypassing rate limits. Latency, server memory, sustained throughput and cleanup measurements remain pending.
- Network interruptions, refresh, moderation persistence/ban enforcement and fresh production Turnstile verification remain pending. No deployment performed.

## Backend stabilization implementation
- Added explicit waiting state: ended conversations are not silently re-matched without intent. Simultaneous Skip can enqueue the second participant using the ended match ID; stale requests cannot skip a new match. Already matched/closed sockets cannot enter match again.
- Closed sockets ignore messages; disconnect clears active match references. Count broadcasting computes the connection list once instead of once per recipient.
- No persistent chat storage, dependency installation, paid resources or deployment.

### Executed local backend tests
Tests execute the actual Lobby class with mocked WebSocket/storage adapters (SQL returns no blocks). They do NOT verify SQLite persistence, Cloudflare event scheduling, network latency, Turnstile or server memory.
Simultaneous Skip, re-pair, stale Skip isolation, duplicate message suppression and cleanup PASS.
| Simulated users | Messages | Match batch ms | p95 handler ms | Node process heap bytes | Connections after cleanup |
|---|---|---|---|---|---|
|20|400|8.95|0.536|10987176|0|
|50|1000|40.92|0.979|11481968|0|
|100|2000|150.84|1.761|16212808|0|
These are short sequential event-handler workloads, not sustained staging load or verified concurrent network capacity. No failed message assertions. Histories empty after cleanup. Build/TypeScript PASS.

### Release blockers
Updated Worker has not been deployed, including to staging, respecting the no-deployment instruction. Local Cloudflare runtime was previously blocked by Windows Application Control; security protections remain unchanged. Updated-code network regression requires a functioning local runtime or a restricted staging update. Current mock tests cannot close that gap.
Persistent block/ban SQL behavior, real network interruption and abandoned-session timing, refresh, sustained network load, and successful production Turnstile remain unverified. Public rollout is not recommended on these results alone.

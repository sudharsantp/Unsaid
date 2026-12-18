# Unsaid � restricted prototype

## Status
Implemented React/TypeScript homepage and chat, responsive comic styling, legal dialogs, adult confirmation, Cloudflare Worker + SQLite Durable Object queue, WebSocket Hibernation attachments, random pairing, message/typing routing, skip, session-scoped block, basic report records, heartbeat, one-use tickets, origin and India checks, message/connection throttles and basic contact masking.

This is an incomplete prototype, NOT a production-ready implementation of the full specification. PUBLIC_ENABLED remains false. Do not enable public access yet.

## Local setup
- `npm install`
- `npm run worker` (127.0.0.1:8787)
- `npm run dev` (127.0.0.1:5173)
- `npm run build`

LOCAL_DEV bypasses Turnstile and supplies Tamil Nadu only on localhost. This is test metadata, not genuine location detection. The homepage does not invent an online count; connected chat counts come from the backend.

## Actual verification
- Dependencies installed successfully.
- TypeScript compilation passed; editor diagnostics found no errors.
- Production bundle FAILED: Windows Application Control blocked Rollup's native module. Running the build outside the sandbox produced the same error.
- Frontend and backend launch tasks were created and attempted. A working preview was not verified.
- Browser integration, mobile keyboard, pairing, routing isolation, spam, report, geolocation and reconnect tests have NOT been executed. No test is claimed as passed without execution.

## Remaining launch blockers
1. Resolve the host Application Control dependency issue through approved system administration; complete build and two-independent-browser integration tests.
2. Complete Turnstile frontend widget, token renewal and secret configuration. Backend validation exists but public frontend cannot yet obtain tokens.
3. Implement restricted moderator review, temporary bans, durable abuse identity, report evidence selection and enforcement. Existing blocks are temporary connection IDs only; reconnect can evade them. Report rows currently contain only subject ID and generic reason, expire in seven days and have no review UI/API.
4. Implement privacy-conscious daily/returning-device metrics, match/wait/duration aggregates and protected metrics endpoint. No analytics currently collected.
5. Normalize Indian regions and implement optional consent-based local boundary lookup. Location dialog currently discloses that correction is unavailable. No precise coordinates requested or stored.
6. Improve session duplication handling, queue timeout, reconnect lifecycle, stale typing cleanup, abuse filtering and online count verification under concurrent close/hibernation.
7. Configure operator legal identity, support/grievance contacts and review Indian privacy/intermediary obligations against authoritative MeitY and India Code sources. Legal texts are initial drafts, not reviewed compliance documents. Authoritative-source review remains outstanding.
8. Self-host fonts with licences; current prototype uses Google Fonts (external request), which must be disclosed in final privacy text or removed by self-hosting.
9. Audit free-tier CPU/storage/request budgets before launch; no paid service has been enabled.

## Deployment preparation (do not deploy yet)
Use Cloudflare free account only. Configure a Turnstile site and Worker secrets with `npx wrangler secret put TURNSTILE_SECRET`; configure restricted moderation credentials after implementing that endpoint. Set LOCAL_DEV=false, ALLOWED_ORIGIN to the actual Pages origin, retain PUBLIC_ENABLED=false until all blockers are closed. Set frontend VITE_API_URL to the Worker HTTPS origin. Build and deploy Worker using `npm run deploy:worker`, then Pages using `npm run deploy:pages`. Preferred unsaid.pages.dev is subject to availability. Wrangler includes SQLite Durable Object migration v1.

No deployment was performed, no account credentials were requested, no Git worktree or remote environment was created.

## Local preview repair � 2026-12-17
This update supersedes the earlier Rollup/build status above.
- Vite 6.4.6 now uses the official @rollup/wasm-node 4.71.1 via a pinned npm alias and matching override. npm install succeeds with no override conflict; npm audit reports zero vulnerabilities.
- Separate TypeScript check and production build PASS (237.55 kB JS / 74.55 kB gzip).
- Frontend running at http://127.0.0.1:5173/; actual homepage opened visibly in Edge in TWO independent Playwright browser contexts. Both render the approved headline and logo without the unregistered trademark symbol. Design CSS unchanged.
- Reproduce visible preview using `node tests/preview.mjs` after starting the frontend. Close its process to end that preview session.
- Wrangler 4.175.0 backend start FAILS with spawn UNKNOWN. Direct execution identifies the cause: Windows Application Control blocks node_modules/@cloudflare/workerd-windows-64/bin/workerd.exe, version 1.20261210.1.
- No security protection was disabled or modified. No documented compatible WASM replacement for the required Cloudflare runtime was found. An administrator-approved workerd runtime is needed for faithful local Durable Object tests.
- Matchmaking and bidirectional messaging remain NOT TESTED because the backend cannot start. Two rendering contexts are not a successful chat integration test.
- PUBLIC_ENABLED remains false. No remote runtime or deployment was used.

References: https://rollupjs.org/migration and https://developers.cloudflare.com/workers/local-development/

## Restricted Cloudflare test runtime
Full `wrangler dev --remote` was attempted after authentication: it failed with a SQLite Durable Object warning and Miniflare spawn UNKNOWN. The supported fallback is deployed as the isolated `testing` Wrangler environment, with a separate SQLite namespace.

`PUBLIC_ENABLED=false` and `LOCAL_DEV=false`. Every testing request requires a random server-side test credential, injected by the loopback-only Vite proxy. It is not bundled into browser code. Direct unauthenticated requests return 401; serving the secret file through Vite returns 403. Testing uses this credential instead of Turnstile; production bot-verification is not validated by these tests. Country restriction remains active. Cloudflare metadata returned IN / Tamil Nadu, not local fixture data.

The local frontend uses http://127.0.0.1:5173 for API and WebSocket requests; Vite forwards them to the isolated Worker. Keep the ignored .testing-secrets.json file private. Restart with `npm run dev`; update the remote test Worker with `npx wrangler deploy --env testing --secrets-file .testing-secrets.json`. No production Worker or public frontend was deployed and no paid plan was enabled.

### Verified end-to-end results (2026-12-17)
`node tests/remote-chat.mjs` completed successfully in two independent Edge browser contexts against the actual isolated Cloudflare Worker: country/state detection (IN / Tamil Nadu), age-gated enabled start action, real matching, bidirectional messages, emoji, typing, skip separation, disconnect, and connection count 2 -> 1 all PASS. TypeScript and production build PASS. Fixed a React effect that returned the browser scroll promise as a cleanup value, and excluded closed/stale connections from matchmaking/counts while preserving alarm cleanup. No approved styles or fonts changed.

Earlier failed iterations are not successes: the initial remote preview failed, the first message run exposed React cleanup failure, and subsequent iterations exposed stale connections. The final clean integration run passed. Optional device location correction and broader production safety work remain incomplete; do not enable public launch.

## Chat refinement verification
Refined only chat layout/states and report dialog; homepage markup and palette retained. Approved fonts are now bundled locally through Fontsource (licences included in the installed font packages), avoiding external font loading failures.
Executed tests/chat-refinement.mjs with real remote matching in two independent browser contexts: waiting, cancellation, disabled report, automatic matching, two-way messages, emoji, typing, count updates, skip, disconnect, clearing previous messages, picker Escape and 390x844 viewport overflow checks passed. tests/chat-moderation.mjs verified both block/report cause server-driven separation and search; persistence of reports was not independently inspected. Durable blocking and human moderation review remain incomplete. No report-success confirmation is displayed without acknowledgement. Actual physical mobile keyboard behaviour remains untested; layout uses visualViewport resizing.
Screenshots in screenshots/ show five requested states, using messages transmitted between test browsers only. No demonstration content is inserted into application code. Testing queue isolation is enabled only with authenticated testing requests. Public production remains disabled.

## Contact masking and launch gate
Server-side masking now replaces recognized @ handles, contextual social handles, email/UPI IDs, phone numbers, URLs, common bare domains, shortened links, and dot-obfuscated domains with [hidden]. Both sender acknowledgement and recipient receive the filtered text. It is best-effort regex filtering, not comprehensive prevention of evasions. Privacy disclosure updated accordingly.
Executed: 14 contact cases plus 4 normal-text cases; real two-browser sender/recipient masking equality with emoji preservation; complete chat-refinement and report/block separation suites; TypeScript and production build. All passed in this run. Updated only the restricted testing Worker. A transient Cloudflare authentication error cleared after whoami/retry.
Public launch remains blocked: verified operator/support/grievance details not supplied; production Turnstile widget/site configuration not complete (testing credential is not a production substitute); blocks remain connection-scoped and reconnect-evasible; no protected human moderation review/enforcement workflow or temporary bans; legal review remains outstanding. No public Pages site was deployed and no paid services enabled.

## Supplied contact details and Turnstile preparation
Contact and Privacy dialogs now include clickable mailto:suddudesigns@gmail.com and https://x.com/sudhu404 links, with a support/grievance section. Legal operator/grievance officer identity has not been supplied; these links alone do not establish statutory compliance.
Turnstile frontend component is implemented behind VITE_TURNSTILE_SITE_KEY, with expiration handling; session requests send the token. Server verification additionally checks expected hostname and chat action. Production keys and a genuine challenge verification test are still required. This latest Turnstile server change is local only; the restricted remote test environment still uses its test credential.
Latest executed checks: masking unit tests, real sender/recipient masking, report/block separation, TypeScript/build passed. Public launch remains disabled pending production Turnstile configuration/testing, durable blocking and moderator review/enforcement, and completed operator/legal disclosures. No public URL is claimed.

## Production preparation (not public launch)
Allocated Cloudflare Pages project hostname unsaid-4t1.pages.dev via official API; created managed production Turnstile widget restricted to that hostname. Secret, identity secret, and moderation key uploaded as Worker secrets to production unsaid-api. PUBLIC_ENABLED=false and LOCAL_DEV=false. Frontend has NOT been deployed to Pages and live Turnstile testing remains pending.
Added hashed browser-identifier blocks (30 days), temporary bans (1�168 hours), authenticated GET /moderation/reports and POST /moderation/ban {reportId,hours}. Authorization: Bearer MODERATION_KEY. Secrets remain in ignored .production-secrets.json, denied by local Vite serving. These new controls need focused persistence/authorization/ban tests before launch. Clearing browser storage can evade identifier-based controls. Existing reports have no transcript; review relies on reason and external complaint evidence.
Mandatory operator and grievance-officer names remain unanswered. Do not enable public access or claim readiness until those disclosures and remaining verification are complete.

## Pages published; matchmaking still gated
Operator and grievance officer: T.P. Sudharsan; supplied email and X links published. Pages frontend deployed to https://unsaid-4t1.pages.dev. Production backend remains PUBLIC_ENABLED=false. Managed Turnstile loads on the exact production hostname, but automated browser did not obtain a challenge token; live challenge acceptance and two-browser production messaging remain unverified. Production /moderation/reports rejects unauthenticated requests (401), accepts the moderator credential (200), and public session creation remains disabled (503). Persistent block/ban enforcement tests remain pending. Do not describe this as a completed public-chat launch.

## Urgent production connection fix
Confirmed PUBLIC_ENABLED=false was blocking all public sessions. Set production flag true and deployed version 11a185f3-cfc1-43de-9740-6c0128dae1a3, retaining all origin, India, Turnstile, persistent block and ban controls. Added duplicate-device replacement, ticket-time ban recheck, and stale-connection cleanup before matchmaking. All production users use the india queue; no state equality condition exists.
Observed live Worker logs without exceptions for inspected requests. Production invalid Turnstile returns 403, invalid Origin returns 403; location reports IN/Tamil Nadu with local=false. Two independent actual-production browser contexts could NOT complete Turnstile: ERR_NAME_NOT_RESOLVED for brunhild.challenges.cloudflare.com. No production messaging success is claimed. No DNS/security protections were modified and no challenge bypass was used. Same Worker code deployed to restricted testing; two-browser genuine matching, messaging, emojis, counts, skip and reconnect regression executed separately (not production Turnstile verification).

## Mobile keyboard frontend hotfix
VisualViewport height and offset now anchor the fixed chat shell; keyboard-open state compacts the header/participants, hides footer and safety text, preserves conversation flex space, and restores legal links on close. Input font is 16px on mobile to avoid focus zoom, focus outlines remain accessible, and near-bottom conversations follow viewport changes. Footer now says Unsaid public beta � Adults 18+.
Executed tests/mobile-keyboard.mjs at 360/390/412 widths with real two-browser messages and simulated VisualViewport shrink to 390px plus 15px pan. All passed conversation visibility/minimum space, composer bounds, horizontal overflow, sending while typing, footer restoration and legal modal access. Physical-device OS keyboard remains untested. TypeScript/build and editor diagnostics passed. Frontend only deployed to Pages; backend untouched.

## Compact chat refinement
Reduced bubble padding/spacing about 20%, two-line quote previews, thinner scrollbars, input overflow only above growth limit, compact purple/neutral Skip modal, mobile decorative reduction. Build, editor diagnostics, real reply/Skip regression and 360/390/412 simulated VisualViewport keyboard tests passed. WebKit executable unavailable; physical Android Chrome and iOS Safari were not tested. No backend changes. Frontend deployed to existing Pages site.

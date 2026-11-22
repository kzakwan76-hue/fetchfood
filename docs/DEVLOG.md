# FetchFood dev log

## Milestone 1: foundation
**Built:** Next.js + TypeScript + Tailwind project; orange/charcoal theme with system fonts; honest landing page; PKR and Pakistani phone helpers with a test; .env.example.

**Decisions**
- Money is whole rupees (integers) everywhere, so there are no decimal rounding bugs.
- System fonts only: no font downloads, better on slow connections.
- The landing page says the AI assistant is not built yet instead of faking it.
- Secrets live in .env.local (never committed); .env.example is the committed template.

**Results:** helper test passed; lint and build: (write what you saw)

**Limitations**
- No database, accounts, or ordering yet.
- Phone check covers mobile numbers only (03XX), not landlines.

## Milestone 2: customer UI with sample data
- Added lib\sample-data.ts, app\restaurants\page.tsx, app\restaurants\[slug]\page.tsx, scripts\test-data.mjs
- test-data.mjs: [sample-data.ts: all checks passed]
- lint: [> fetchfood@0.1.0 lint > eslint]
- build: [ prerendered as static content]
- Browser: [sample resturants lists]

## Milestone 3a: Supabase + profiles + roles + RLS
- Created Supabase project, installed @supabase/supabase-js and @supabase/ssr
- Added supabase\migrations\0001_profiles_roles.sql (ran in SQL Editor: [success no tables returned])
- Added scripts\test-supabase.mjs: [it doesnt print your key]
- git check-ignore .env.local: [.env.local]
- lint: [> fetchfood@0.1.0 lint > eslint] | build: [> fetchfood@0.1.0 build > next build]
- Dashboard: profiles table with RLS [seen]

## Milestone 3b: auth (sign up, log in, log out, account)
- Added lib\supabase\server.ts, lib\supabase\proxy.ts, proxy.ts, lib\auth-validation.ts, app\auth\actions.ts, components\auth-form.tsx, app\login, app\signup, app\account, scripts\test-auth.mjs
- Dashboard: Confirm email turned OFF for development (turn ON again in M8)
- test-auth / test-data / test-pk: [perfect]
- lint: [> fetchfood@0.1.0 lint > eslint] | build: [> fetchfood@0.1.0 build
> next build

▲ Next.js 16.4.2 (Turbopack)
- Environments: .env.local
✓ Running next.config.ts took 221ms
- Cache Components enabled
- Partial Prefetching enabled
- Experiments (use with caution):
  ✓ agentFeedback

  Creating an optimized production build ...
✓ Compiled successfully in 5.4s
  Running TypeScript ...
  Finished TypeScript in 3.6s ...
  Collecting page data using 10 workers ...
✓ Collecting page data using 10 workers in 1423ms
  Generating static pages using 10 workers (0/13) ...
  Generating static pages using 10 workers (3/13)
  Generating static pages using 10 workers (6/13)
  Generating static pages using 10 workers (9/13)
✓ Generating static pages using 10 workers (13/13) in 1237ms
  Finalizing page optimization ...
✓ Finalizing page optimization in 37ms

Route (app)
┌ ○ /
├ ○ /_not-found
├ ◐ /account
├ ○ /login
├ ○ /restaurants
├   /restaurants/[slug]
│ ├ ◐ /restaurants/[slug]
│ ├ ○ /restaurants/karahi-house
│ ├ ○ /restaurants/burger-lab
│ └ ◐ [+2 more paths]
└ ○ /signup


ƒ Proxy (Middleware)

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
]
- Browser steps 1-7: [sign up and login are working perfect after signing up you are directed to accounts page where you see your accounts details and you have delete account option too.]

## Milestone 4: catalog from DB, cart, COD checkout, server-side pricing
- Migration 0002 (restaurants, menu_items, orders, order_items, RLS, place_order(), seed): [SQL result, row counts]
- Files: lib\cart.ts, lib\cart-store.ts, lib\catalog.ts, components (add-to-cart, cart-bar, cart-view, clear-cart, checkout-form), app\cart, app\checkout, app\orders\[id], updated app\restaurants pages, scripts\test-cart.mjs, scripts\test-orders.mjs
- test-cart: [perfect] | test-orders: [perfect] | test-auth/test-pk: [perfect]
- lint: [perfect] | build: [same]
- Browser steps 1-9: [everything went as planned]

## Milestone 4 follow-ups
- /restaurants/[slug] showed a "uncached data" blocking-route overlay: moved params + data read into a component inside <Suspense> with a skeleton: [overlay gone? yes/no]
- npm run build: passes; static: / /cart /login /signup /restaurants; partial prerender: /account /checkout /orders/[id] /restaurants/[slug]
- Migration 0003: minimum order set to Rs. 150 for all restaurants: [Table Editor check]
- test-orders after change: [perfect]
- Browser checks (Cola alone blocked / Fries allowed / checkout and order page): [everything worked out as planned]

## Milestone 5: restaurant dashboard, order status, menu management, my orders
- Migration 0004 (owner policies, column grants, update_order_status(), menu constraints): [SQL result]
- Promoted test account to restaurant_owner and owner of karahi-house (manual SQL)
- New: lib\order-status.ts, app\orders\actions.ts + page.tsx, app\dashboard (page, actions, menu\page), 6 components, scripts\test-dashboard.mjs; rewrote app\orders\[id]\page.tsx (cancel + clear cart only when ?placed=1)
- test-dashboard: [perfect] | test-orders: [perfect] | test-cart: [perfect]
- lint: [same] | build: [> fetchfood@0.1.0 build
> next build

▲ Next.js 16.4.2 (Turbopack)
- Environments: .env.local
✓ Running next.config.ts took 205ms
- Cache Components enabled
- Partial Prefetching enabled
- Experiments (use with caution):
  ✓ agentFeedback

  Creating an optimized production build ...
✓ Compiled successfully in 1457ms
  Running TypeScript ...
  Finished TypeScript in 2.8s ...
  Collecting page data using 11 workers ...
✓ Collecting page data using 11 workers in 2.3s
  Generating static pages using 11 workers (0/19) ...
  Generating static pages using 11 workers (4/19)
  Generating static pages using 11 workers (9/19)
  Generating static pages using 11 workers (14/19)
✓ Generating static pages using 11 workers (19/19) in 2.1s
  Finalizing page optimization ...
✓ Finalizing page optimization in 59ms

Route (app)                          Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ◐ /account
├ ○ /cart
├ ◐ /checkout
├ ◐ /dashboard
├ ◐ /dashboard/menu
├ ○ /login
├ ◐ /orders
├   /orders/[id]
│ └ ◐ /orders/[id]
├ ○ /restaurants                             1m      1h
├   /restaurants/[slug]
│ ├ ◐ /restaurants/[slug]
│ ├ ○ /restaurants/biryani-junction          1m      1h
│ ├ ○ /restaurants/burger-lab                1m      1h
│ └ ◐ [+2 more paths]
└ ○ /signup


ƒ Proxy (Middleware)

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content]
- Browser steps 1-8: [Everything went smoothly]

## Milestone 6a: assistant logic (no AI yet)
**Built:** lib\assistant\types.ts, recommend.ts (rule-based fallback), guard.ts (no invented dishes/prices); scripts\test-assistant.mjs.

**Decisions**
- The AI will see a numbered menu and answer with item numbers; the guard maps numbers back to real items, so the cards always come from our data.
- The guard drops unknown, closed and over-budget items, caps picks at 3, and rejects replies that state prices.
- The rule-based assistant is the fallback when the AI is down or has no key, and costs nothing.

**Results:** test-assistant: [all checks passed] | lint: [> fetchfood@0.1.0 lint > eslint] | build: [> fetchfood@0.1.0 build
> next build

▲ Next.js 16.4.2 (Turbopack)
- Environments: .env.local
✓ Running next.config.ts took 290ms
- Cache Components enabled
- Partial Prefetching enabled
- Experiments (use with caution):
  ✓ agentFeedback

  Creating an optimized production build ...
✓ Compiled successfully in 4.7s
  Running TypeScript ...
  Finished TypeScript in 5.0s ...
  Collecting page data using 11 workers ...
✓ Collecting page data using 11 workers in 3.9s
  Generating static pages using 11 workers (0/19) ...
  Generating static pages using 11 workers (4/19)
  Generating static pages using 11 workers (9/19)
  Generating static pages using 11 workers (14/19)
✓ Generating static pages using 11 workers (19/19) in 2.9s
  Finalizing page optimization ...
✓ Finalizing page optimization in 80ms

Route (app)                          Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ◐ /account
├ ○ /cart
├ ◐ /checkout
├ ◐ /dashboard
├ ◐ /dashboard/menu
├ ○ /login
├ ◐ /orders
├   /orders/[id]
│ └ ◐ /orders/[id]
├ ○ /restaurants                             1m      1h
├   /restaurants/[slug]
│ ├ ◐ /restaurants/[slug]
│ ├ ○ /restaurants/biryani-junction          1m      1h
│ ├ ○ /restaurants/burger-lab                1m      1h
│ └ ◐ [+2 more paths]
└ ○ /signup


ƒ Proxy (Middleware)

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content

]

**Limitations**
- The guard cannot catch a dish name the AI writes in plain prose; the M6b prompt makes it use [[n]] markers instead.
- The rule-based matching is keyword-based: it won't understand "something comforting".
- No allergy data exists. The assistant must never claim a dish is allergy-safe.

## Milestone 6b: assistant brain (fake AI only)
**Built:** lib\assistant\convert.ts, conversation.ts, prompt.ts, answer.ts; recommend.ts now accepts a budget override; scripts\test-assistant-ai.mjs; tsx added as a dev dependency.

**Decisions**
- answerQuestion decides in order: nothing to recommend -> rules (no AI cost); no AI -> rules; AI error/bad format/rejected by guard -> rules; otherwise guarded AI answer.
- The AI is a function passed in (callModel), so tests use a fake and the real Anthropic call comes in M6c.
- Only open restaurants' dishes within budget go to the AI (max 40). Database ids are never sent.
- Browser input is untrusted, including "assistant" turns; angle brackets and [[ ]] are neutralised.

**Results:** test-assistant: [all checks passed] | test-assistant-ai: [all check passed] | lint: [> fetchfood@0.1.0 lint ] | build: [> fetchfood@0.1.0 build
> next build

▲ Next.js 16.4.2 (Turbopack)
- Environments: .env.local
✓ Running next.config.ts took 199ms
- Cache Components enabled
- Partial Prefetching enabled
- Experiments (use with caution):
  ✓ agentFeedback

  Creating an optimized production build ...
✓ Compiled successfully in 4.1s
  Running TypeScript ...
  Finished TypeScript in 3.4s ...
  Collecting page data using 11 workers ...
✓ Collecting page data using 11 workers in 3.3s
  Generating static pages using 11 workers (0/19) ...
  Generating static pages using 11 workers (4/19)
  Generating static pages using 11 workers (9/19)
  Generating static pages using 11 workers (14/19)
✓ Generating static pages using 11 workers (19/19) in 1695ms
  Finalizing page optimization ...
✓ Finalizing page optimization in 57ms

Route (app)                          Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ◐ /account
├ ○ /cart
├ ◐ /checkout
├ ◐ /dashboard
├ ◐ /dashboard/menu
├ ○ /login
├ ◐ /orders
├   /orders/[id]
│ └ ◐ /orders/[id]
├ ○ /restaurants                             1m      1h
├   /restaurants/[slug]
│ ├ ◐ /restaurants/[slug]
│ ├ ○ /restaurants/biryani-junction          1m      1h
│ ├ ○ /restaurants/burger-lab                1m      1h
│ └ ◐ [+2 more paths]
└ ○ /signup


ƒ Proxy (Middleware)

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content] | 

**Limitations**
- Real AI call, rate limits and API route come in M6c; no UI yet.
- The catalog only knows if a restaurant is open, not whether a single dish is sold out.
- Candidate selection beyond 40 dishes is keyword-based.


## Milestone 6c-6d: AI route, Ollama provider, rate limiter, chat UI, Moka
**Built:** lib\assistant\ratelimit.ts, model.ts, ollama.ts; getAllRestaurantsWithMenus() in lib\catalog.ts; app\api\assistant\route.ts; app\assistant\page.tsx; components\assistant-chat.tsx; components\moka-mascot.tsx; scripts test-ratelimit, test-model, test-route, ask.mjs; "Ask the assistant" link on the home page; prompt cleanup.

**Decisions**
- One query loads every restaurant with its nested menu (no N+1), cached with the "catalog" tag.
- The model call is injected, so tests use fakes and the app needs no key. Provider order: Anthropic (if key and model are set), else local Ollama (if OLLAMA_MODEL is set), else rules.
- Rate limit: in-memory sliding window per IP plus a global daily counter. Over the limit, the route answers with rules instead of an error. It only counts when a model exists.
- The route enriches each pick with delivery fee and minimum order (display only, needed by addItem) and drops picks whose restaurant is missing.
- Moka: an original inline-SVG duckling. While the assistant is thinking it runs a 9s loop: eats the burger, puts on shades, sips a drink, repeats. Reduced-motion users get a static duck.
- The gorilla drafts were rejected and deleted.

**Results:**
- test-model: [model: all checks passed] | tsc: [clean] | lint: [clean]
- test-route against the dev server with Ollama: [source=ai picks=1, route: all checks passed]
- Rate limiter live trip (limit set to 2 per hour, three ask.mjs calls, "something spicy"): [call 1 source=ai, call 2 source=ai, call 3 source=rules with a normal 200 answer]
- Browser: [add to cart, Moka empty screen, shades and drink loop, View cart link: seen working in screenshots; Moka loading size reduced after review]

**Limitations**
- Answer quality with llama3.2 is weak. Cards are always real, open, in-budget dishes with correct prices (the guard enforces that), but reasons are sometimes wrong or irrelevant, dish names are sometimes doubled in the prose, and there is no real sarcasm.
- The guard cannot check that a reason is true.
- Not tested: real Anthropic, a sold-out dish through the nested menu query, the cart-switch confirm dialog and phone width (I have only reported "went great" overall).
- The rules fallback text says "My clever brain is offline" even when the cause is the rate limit, which is slightly misleading.
- Rate limiter is in memory: resets on restart, per server instance, and x-forwarded-for can be spoofed. It is a cost guard, not security.
- Ollama only runs on this PC, so a deployed site needs a hosted model or rules mode.


## Milestone 6e: code picks the dishes, AI writes one guarded sentence
**Built:** applyReplyGuard in lib\assistant\guard.ts; SASS_SYSTEM_PROMPT and buildSassPrompt in lib\assistant\prompt.ts; answer.ts rewritten; scripts\test-assistant-ai.mjs rewritten.

**Decisions**
- recommendByRules chooses the dishes (open, in budget). The AI only sees those dishes (no ids, no prices) and writes one short sentence, so cards and reasons are true by construction.
- The sentence guard rejects prices, big numbers, unknown [[n]] markers, allergy/halal/safety claims, and other dishes named in plain prose. Rejected or failed AI calls fall back to the rules text.
- The guard collapses doubled names, including a full name plus a shortened copy ("Chicken Karahi (half) Chicken Karahi").

**Results:** test-assistant-ai: [all checks passed] | test-assistant: [all checks passed] | tsc: [clean] | lint: [clean]
- Live with Ollama (llama3.2), "something spicy" and "cheesy under 800": cards were always real, open, in-budget dishes with plain "Matches: ..." reasons; no doubled names in the final runs. The Beef Smash Burger claims (double patty, pickles) match its menu description.

**Limitations**
- The guard checks rules, not truth: the AI can still describe a dish with its own words ("fiery kick").
- Sentence quality is generic and has little sarcasm with llama3.2; a bigger model or Anthropic is needed for personality.
- Keyword rules still find nothing for "surprise me" or "something comforting".
- test-route printed source=rules in two runs; cause not yet checked in the server log.
- Old selectCandidates, buildUserPrompt and SYSTEM_PROMPT are unused and can be deleted in a cleanup.


## Milestone 7a: admin page, roles, restaurant creation
**Built:** supabase\migrations\0005_admin.sql (admin_list_users, admin_set_role, admin_create_restaurant, "admin reads all restaurants" policy); app\admin (page, actions); components\admin-forms.tsx; scripts\test-admin.mjs.

**Decisions**
- Every admin write goes through a database function that checks is_admin() itself. The /admin page hides itself for non-admins, but that is only a UI hint.
- The app can only set roles customer, restaurant_owner or rider. Admins are made by hand in SQL and cannot be changed from the app.
- A role cannot be removed from someone who still owns a restaurant.
- New restaurants start closed with the platform minimum of Rs. 150; creating one promotes a customer owner to restaurant_owner. The owner must sign up first.
- No delete yet (cascade rules come in M8).

**Results:** test-admin: [admin: all checks passed] | tsc: [clean] | lint: [clean] | commit d2a9237 pushed
- Browser checklist 1-6: [all passed. Admin sees forms and lists, the TEST account gets "not found", role changes update the list, changing an admin account is refused, a created restaurant starts closed and promotes its owner, a duplicate slug is refused, and the new owner sees the restaurant on /dashboard.]

**Limitations**
- test-admin proves refusal only (anonymous and non-admin callers); the success paths were checked by hand in the browser, not by an automated test.
- Not built: changing a restaurant's owner, editing or hiding a restaurant, deleting one.


## Milestone 7b: riders claim and deliver orders
**Built:** supabase\migrations\0006_riders.sql (orders.rider_id, is_rider(), rider_available_orders, rider_my_orders, rider_claim_order, rider_release_order, rider_mark_delivered; update_order_status replaced); app\rider (page, actions); components\rider-button.tsx; components\order-actions.tsx (rider-aware); app\dashboard\page.tsx (reads rider_id); scripts\test-rider.mjs.

**Decisions**
- Riders pick up orders themselves from an "available" list. Every rider action is a database function that checks the rider role itself; riders have no direct table access.
- Before a claim, a rider sees only restaurant, area and cash to collect. The customer's address and phone appear only after the claim.
- Claiming locks the order row, so two riders cannot take the same order. A rider can hold at most 3 active deliveries and can release an order back to the pool.
- If no rider is assigned, the owner can still do "out for delivery" and "delivered" (own drivers). Once a rider has the order, update_order_status refuses those owner steps.

**Results:** test-rider, test-orders, test-dashboard, tsc, lint: [all passed and clean, as reported by me] | committed and pushed
- Browser, as customer/owner, rider and a non-rider: [checked the full flow (prepare, rider takes it, owner locked out, release, take again, delivered, non-rider gets "not found"); all went as expected, as reported by me]

**Limitations**
- test-rider proves refusal only; success paths were checked by hand.
- A claimed order whose rider disappears is stuck: only that rider can release it. An admin release is not built yet.
- No delivery zones: riders see every restaurant's ready orders.
- No links to /rider or /admin from the account page; no live updates (manual Refresh).


## Milestone 7c-7d: admin release, account links, delivery zones
**Built:** 0007_admin_release.sql (admin_active_deliveries, admin_release_order); 0008_zones.sql (zones table, restaurants.zone_id, profiles.zone_id, admin_create_zone, admin_set_restaurant_zone, admin_set_rider_zone, zone-limited rider_available_orders and rider_claim_order); 0009_zone_orders.sql (place_order takes the customer's zone and refuses other zones); admin page with zones, rider zones, restaurant zones and release button; lib\zone-store.ts, components\zone-picker.tsx, components\restaurant-list.tsx; zone-aware lib\catalog.ts (getZones, zoneId), /restaurants, /assistant, route and checkout; role-based links on /account.

**Decisions**
- Zones are Lahore neighbourhoods managed only by the admin through checked database functions. Existing restaurants were moved into Gulberg.
- A rider has one zone and sees and claims only orders from restaurants in it; no zone means no orders.
- The customer's area is saved in the browser (like the cart). Changing area clears the cart.
- place_order is the guarantee: it refuses any restaurant outside the zone the customer sent, so a tampered cart cannot cross zones. The restaurant list and Moka filtering are convenience.
- Dev scripts may call the assistant route without a zone (all areas); the website always sends one.

**Results:** M7c-1 and M7d-1 (tests, tsc, lint, browser checklists): [all passed, as reported by me]
- M7d-2: [Everything worked out perfect]

**Limitations**
- A new restaurant has no zone until the admin sets one; zone-less restaurants cannot be ordered or delivered.
- /restaurants/[slug] still opens for any area; the block happens at checkout.
- Zones cannot be renamed, deactivated or deleted. A rider with no zone sees an empty list without an explanation.
- Zone choice flashes on first load for returning customers (a design-pass fix).
- The assistant route accepts requests with no zone; tighten once the dev scripts send one.


## Milestone 8 (design pass): look and feel
**Built:** design tokens, card shadows, shimmer skeleton and rise-in animation in app\globals.css; components skeleton, restaurant-banner, order-timeline, auth-shell, ask-moka-button; lib\cuisine.ts (placeholder emoji and gradient per cuisine); new landing page; restaurant cards and menu page (hero banner, sticky category bar); restyled cart, orders list, order page (progress timeline, 30s refresh), login and signup; rider no-zone explanation; MokaStyles and the floating "Ask Moka" button in the root layout; useHydrated in lib\zone-store.ts.

**Decisions**
- Restaurants use designed placeholder banners (cuisine emoji on a gradient) until real photo upload exists.
- The area picker waits for the browser to read its saved area, which removes the first-load flash.
- The stale roadmap and the "Milestone 1" badge were removed; the landing page states Moka's limits (no allergy or halal confirmation) honestly.
- Staff pages (checkout, account, dashboard, admin) keep their old look for now.

**Results:** tsc: [clean] | lint: [clean] | build: [> fetchfood@0.1.0 build
> next build

▲ Next.js 16.4.2 (Turbopack)
- Environments: .env.local
✓ Running next.config.ts took 187ms
- Cache Components enabled
- Partial Prefetching enabled
- Experiments (use with caution):
  ✓ agentFeedback

  Creating an optimized production build ...
✓ Compiled successfully in 5.8s
  Running TypeScript ...
  Finished TypeScript in 6.4s ...
  Collecting page data using 11 workers ...
✓ Collecting page data using 11 workers in 3.0s
  Generating static pages using 11 workers (0/24) ...
  Generating static pages using 11 workers (6/24)
  Generating static pages using 11 workers (12/24)
  Generating static pages using 11 workers (18/24)
✓ Generating static pages using 11 workers (24/24) in 2.7s
  Finalizing page optimization ...
✓ Finalizing page optimization in 70ms

Route (app)                          Revalidate  Expire
┌ ○ /                                        1m      1h
├ ○ /_not-found
├ ◐ /account
├ ◐ /admin
├ ƒ /api/assistant
├ ○ /assistant                               1m      1h
├ ○ /cart
├ ◐ /checkout
├ ◐ /dashboard
├ ◐ /dashboard/menu
├ ○ /login
├ ◐ /orders
├   /orders/[id]
│ └ ◐ /orders/[id]
├ ○ /restaurants                             1m      1h
├   /restaurants/[slug]
│ ├ ◐ /restaurants/[slug]
│ ├ ○ /restaurants/biryani-junction          1m      1h
│ ├ ○ /restaurants/burger-lab                1m      1h
│ └ ◐ [+3 more paths]
├ ◐ /rider
└ ○ /signup


ƒ Proxy (Middleware)

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
ƒ  (Dynamic)            server-rendered on demand] | test-orders: [all passed ] | phone-width checklist 1-11: [everything perfect]

**Limitations**
- No real photos yet (needs a database column, Supabase Storage and an owner upload screen).
- Account, dashboard, admin and checkout pages still show plain "Loading…" text and the old styling.
- No dark mode, no Urdu/RTL check yet, no automated UI tests.


## Milestone 9: Moka unlock, ratings and reviews, feedback, composer glow
**Built:** 0010_reviews_feedback.sql (reviews, feedback, submit_review, my_order_review, restaurant_rating_stats, my_delivered_order_count, submit_feedback, admin_list_feedback); ratings in lib\catalog.ts (getRecentReviews); components rating-badge, review-form, feedback-form; app\orders\review-actions.ts; review card on /orders/[id]; ratings on restaurant cards and pages; /feedback and /admin/feedback; unlock check in app\api\assistant\route.ts; focus glow in app\globals.css; scripts\test-reviews.mjs.

**Decisions**
- Moka's AI sentence unlocks after the customer's first delivered order (ASSISTANT_UNLOCK_ORDERS, 0 disables). Everyone keeps the free rules-based Moka. Locked and logged-out requests never reach the AI or the rate limiter.
- One review per delivered order, written through submit_review only. An owner cannot review their own restaurant. Public readers see rating, comment and date, never who or which order (column-level grants).
- Feedback goes through submit_feedback (max 5 a day) and is read only by admins.
- The composer's rectangle was the global focus outline; the whole pill now glows instead.

**Results:** test-reviews, test-orders, test-dashboard, tsc, lint, build, test-route: [everything went perfect] | browser checklist 1-9: [Perfection]

**Limitations**
- A restaurant owner can mark their own orders delivered, so a second account could farm an unlock or reviews. Fine for launch scale; revisit with rider-only delivery.
- test-reviews proves refusal only; success paths were checked by hand.
- No review editing or deletion, no owner replies, no moderation tools, and owners do not see their reviews on the dashboard yet.
- Locked Moka text is set by the route, not by the chat screen, so the chat has no dedicated "locked" badge yet.


## Milestone 10: restaurant photos
**Built:** 0011_photos.sql (restaurants.image_path, public bucket restaurant-photos with 2 MB and JPEG/PNG/WebP limits, storage policies for owners and admins, set_restaurant_photo); lib\photo.ts; photo-aware components\restaurant-banner.tsx and lib\catalog.ts (imageUrl); app\dashboard\photo-actions.ts; components\restaurant-photo-card.tsx; photo card on /dashboard/menu; next.config.ts (image host, 3 MB server-action limit); scripts\test-photos.mjs.

**Decisions**
- The database stores a file path; the public URL is built in code. A new file name per upload means no stale cache.
- Storage policies and set_restaurant_photo both check ownership; the dashboard is only a hint. The server also checks the file's first bytes, size and type, and the bucket enforces size and type again.
- Old photos are deleted when replaced or removed. Without a photo the emoji banner is shown.

**Results:** test-photos, test-orders, test-dashboard, tsc, lint, build: [write what you saw] | browser checklist 1-8: [write what you saw]

**Limitations**
- No image resizing or cropping: owners should upload a wide photo. Next.js optimises delivery.
- Only owners have an upload screen; admins can write through the rules but have no screen yet.
- No dish photos, no moderation of uploaded images, and the photo shows after the catalog cache refreshes (a few minutes).


## Milestone 11: dish photos, navigation, discovery
**Built:** 0013_dish_photos.sql (menu_items.image_path, set_dish_photo); dish photo upload (app\dashboard\photo-actions.ts, components\dish-photo-row.tsx) and thumbnails on menu pages; global sticky header (components\site-header.tsx) with area chip and cart count; side menu (components\side-menu.tsx, nav-menu.tsx) with role links; search, cuisine chips and "Open now" in components\restaurant-list.tsx; components\flow-steps.tsx on cart and checkout; account page as cards; landing page without its own header; scripts\test-dish-photos.mjs.

**Decisions**
- Dish photos reuse the restaurant-photos bucket and its folder-based policies; the file must be in <restaurant id>/dishes/<item id>-<time>.<ext>, and set_dish_photo checks ownership and the path.
- One navigation system instead of scattered link rows: header for area and cart, side menu for everything else. Role links are hints; pages and database functions still check roles.
- Search and filters run in the browser on the already-loaded list.

**Results:** test-dish-photos, test-photos, test-orders, tsc, lint, build: [write what you saw] | browser checklist 1-9: [write what you saw]

**Limitations**
- Deleting a dish leaves its photo file behind (no cleanup yet).
- The side menu costs one login check and one profile read per page view.
- Search covers restaurant name, cuisine and area, not dish names. No saved addresses, order again, vouchers, favourites or live tracking yet.


## Milestone 12: sidebar fix, saved addresses, order again, favourites
**Built:** 0014_addresses_favorites.sql (saved_addresses, save_address, favorites, toggle_favorite); app\customer\actions.ts (deleteAddress, toggleFavorite, loadReorder); components reorder-button, favorite-button, favorite-slot; pages /favourites and /addresses; saved-address chips and save option in the checkout form; portal in components\side-menu.tsx; scripts\test-customer.mjs.

**Decisions**
- The side menu bug: a fixed-position child of an element with backdrop-filter is positioned against that element, not the screen. The fix is a React portal into document.body.
- Addresses and favourites are written only through functions (limits of 5 and 50); users can read and delete only their own rows via RLS.
- Order again rebuilds the cart from today's menu, so prices are current and removed dishes are skipped with a warning. The database still recalculates the total at checkout.

**Results:** test-customer, test-orders, tsc, lint, build: [write what you saw] | browser checklist 1-6: [write what you saw]

**Limitations**
- No address edit (delete and re-save), no map or location picker, no favourites filter on the restaurant list.
- Search still covers restaurant name, cuisine and area, not dishes.


## Milestone 13: pre-launch hardening
**Built:** 0015_hardening.sql (orders.idempotency_key with a unique index per customer, place_order with p_idem, indexes on orders); idempotency key in components\checkout-form.tsx and app\checkout\actions.ts; app\auth\confirm\route.ts and app\auth\confirm-failed\page.tsx; production area requirement in app\api\assistant\route.ts; security headers in next.config.ts; scripts\test-idempotency.mjs and scripts\test-all.mjs; docs\LAUNCH.md.

**Decisions**
- A retry with the same key returns the first order. Two simultaneous identical requests are resolved by the unique index (the loser catches the violation and returns the winner's order).
- The confirm route accepts only sign-up types and always redirects to a fixed page, never to an address from the link.
- The assistant requires an area only when NODE_ENV is production, so dev scripts keep working.
- Security headers only for now (no CSP yet).

**Results:** test-idempotency, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-5: [write what you saw]

**Limitations**
- Rate limiting is still in memory (weak on serverless); the AI spend limit is the real guard.
- Owners can still mark their own orders delivered (unlock and review farming).
- Deleting an account still cascades to its orders (not decided yet).
- No CSP, no automated UI tests, email confirmation untested until it is switched on.


## Milestone 14: money, admin console, rider-only delivery
**Built:** 0016_ledger.sql (platform_settings, restaurants.commission_bps, orders ledger columns and sum check, restaurant_payouts, rider_deposits, owner_mark_ready, rider-only update_order_status, ready-only rider_available_orders, rider_claim_order with cash limit, rider_mark_delivered writes the breakdown, rider_wallet, owner_earnings, admin settings, payout, deposit, overview, orders, order detail, riders and restaurants functions); admin console under /admin/* with its own layout and nav; money forms; /dashboard/earnings; rider wallet; scripts\test-ledger.mjs.

**Decisions**
- Placeholder rates: 15% commission, riders keep 80% of the delivery fee, rider cash limit Rs. 5,000. All editable at /admin/money, and every order snapshots the rates when it is delivered.
- Owners can accept, prepare and mark food ready; only riders can mark out for delivery or delivered. This also closes the unlock and review farming gap.
- Cash on delivery means riders hold the cash: restaurants are owed subtotal minus commission, riders owe total minus their delivery share, and settlements record payouts and deposits (capped at the balance).
- Money columns are hidden from customers and the public by column-level grants; only admin functions and the owner's own earnings function read them.
- Orders and reviews are kept when an account is deleted (customer_id set to null).

**Results:** test-ledger, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-8: [write what you saw]

**Limitations**
- Only orders delivered after this migration count in the ledger.
- No online payments, no scheduled settlements, no CSV export, no per-rider pay bonuses, no refunds or disputes.
- A rider who disappears with cash is a manual matter; the cash limit only reduces the risk.
- Tax and business registration are not handled.


## Milestone 15: rider verification, notifications, call confirmation, full delivery fee to riders
**Built:** 0017_riders_notifications.sql (rider_profiles, private rider-documents bucket, submit_rider_application, rider_my_application, admin_rider_applications, admin_rider_kyc, admin_review_rider, stricter admin_set_role, approved-only rider functions with a personal cash limit, rider_my_orders with the call time, rider_confirm_call, admin_order_call, notifications with an orders trigger, my_unread_notifications, mark_notifications_read); /rider/apply; admin rider applications and a full rider profile page; notification bell and /notifications; rider call button; scripts\test-rider-kyc.mjs; riders keep 100% of the delivery fee.

**Decisions**
- Alerts are in-app (database trigger, header bell, beep on new). SMS, WhatsApp and automated calls need a provider and are left for later (a Supabase Database Webhook on notifications can send them).
- The confirmation call is tap-to-call plus the rider's own confirmation, stored and visible to admin.
- Riders can only exist through an approved application (CNIC, address, emergency contact, guarantor, photos in a private bucket). Approval sets zone, security deposit and an optional personal cash limit. Suspending blocks new orders. A rider holding cash cannot be demoted.
- The rider share of the delivery fee is fixed at 100%; the setting was removed from the admin screen.
- Notification trigger errors are swallowed so an order never fails because of an alert.

**Results:** test-rider-kyc, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-10: [write what you saw]

**Limitations**
- Real SMS, WhatsApp, push and automated calls are not built. The call confirmation is the rider's own claim.
- ID photos are viewed by an admin; there is no automatic ID verification, and the security deposit is only recorded, not held in any system.
- CNIC data is personal data: it needs a privacy policy and careful access, and deleting an account deletes its rider profile (cascade).
- Notifications are never deleted, and the bell polls every 30 seconds (no realtime).


## Milestone 16: dispatch safety and rider cash
**Built:** 0018_dispatch_cash.sql (pickup code and owner handover, owner_order_riders, on-duty switch and ordering block per zone, stuck-order sweep with pg_cron and a throttled run_sweep, bonus, cancel_reason, rider_payouts and rider_credits, rider_owed, new rider and admin functions, richer orders_notify); rider page with duty switch, code and bonus; owner handover card; admin Overview (needs attention, stale cash), Money (dispatch rules, rider payouts, incentives); scripts\test-duty.mjs.

**Decisions**
- Riders hand in ALL the cash; FetchFood pays their delivery fees, bonuses and incentives afterwards, and only when they hold no cash.
- Cash limit counts cash held plus orders on the road; a rider carrying nothing can always take one large order. Default stays Rs. 5,000 (editable, and per rider).
- The pickup code is generated in the database, hidden from owners and customers by column grants, shown only to the rider; the owner types it. Five wrong tries lock the order. The customer's address is hidden from the rider until the handover.
- The on-duty rule is a switch (default off so existing tests pass); turn it on before launch.
- Stuck orders: unaccepted 15 min -> cancelled; ready 5 min -> bonus and re-alert; 10 min -> admin alert; cancel after a setting (15 to 120, default 20); a claimed order not collected in 15 min goes back to the pool.
- Deposit default Rs. 500 in the approval form (recorded only).

**Results:** test-duty, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-8: [write what you saw]

**Limitations**
- Deposits are recorded, not held by any system. A rider who disappears still costs us up to their cash limit minus the deposit.
- Auto-cancel wastes food the restaurant already cooked; no compensation is built.
- The minute-by-minute checks rely on pg_cron (or open pages).
- No referral programme, no per-restaurant own-riders, no scheduled settlements, no SMS or WhatsApp alerts, no rider agreement yet.


## Milestone 17: map pin and navigation
**Built:** 0019_map_pin.sql (orders.delivery_lat/lng and saved_addresses.lat/lng with Pakistan bounding-box checks, set_order_location, rider_order_location, admin_order_location, save_address with a pin); components\location-picker.tsx (Leaflet with OpenStreetMap tiles, current-location button, draggable pin); pin in the checkout form and action; components\rider-navigate.tsx (Google Maps directions link); pin link on the admin order page; scripts\test-location.mjs.

**Decisions**
- The pin is optional and saved after the order by a separate function, so place_order and its idempotency are untouched and a failed pin never blocks an order.
- Coordinates are not in any column grant. The rider gets them only for their own order while it is out for delivery (after the code handover), admin on the order page, and the customer can move the pin only until the order is on the road.
- Navigation is a plain Google Maps link (no key). Map pictures use OpenStreetMap tiles; Leaflet's stylesheet loads from unpkg.
- Live tracking was deliberately left out.

**Results:** test-location, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-7: [write what you saw]

**Limitations**
- OpenStreetMap's public tile server is for light use only (policy to verify before launch); no address search or geocoding yet.
- No live rider tracking, and the customer's order page does not show the pin.
- Phone GPS can be inaccurate indoors; the restaurant owner does not see the pin.


## Milestone 18: polish, Moka animations, reviews on menus, distance-based delivery fees
**Built:** 0020_distance_fees.sql (restaurants.lat/lng hidden by grants, fee tiers in platform_settings, km_between, fee_for_km, delivery_quote, place_order with pin and distance fee, admin fee and location functions); floating outlined header; landing join box; components moka-intro (portal entrance, flex, burger, crumbs, glasses), food-strip, moka-peek and lib\peek-store (Moka tilts toward the restaurant card in view), review-slot and a Reviews section on every restaurant page; checkout fee quote and pin-required rule; /admin/delivery and a location map on each admin restaurant page; scripts\test-delivery.mjs.

**Decisions**
- Delivery fee tiers (editable): up to 2.5 km Rs. 150, up to 4 km Rs. 200, up to 7 km Rs. 250, beyond 7 km not delivered. Distance is a straight line from the restaurant's pin to the customer's pin.
- Restaurants without a location keep their flat fee, so nothing breaks; with a location the customer's pin is required and the fee is computed inside place_order (the browser quote is only a preview).
- Reviews stay tied to delivered orders (one per order); the restaurant page shows the right box for guests, new customers, owners and eligible customers.
- The login food tiles are illustrations; real photos go in public/food and the PHOTOS list.

**Results:** test-delivery, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-8: [write what you saw]

**Limitations**
- Straight-line distance understates road distance; restaurants need their pins set by an admin.
- Card chips and the cart show the restaurant's base fee; the exact fee appears at checkout.
- The login animation is timed by hand and may need tuning; no real food photos yet.
- Customers with no delivered order cannot review, by design.


## Milestone 19: own-rider restaurants and split overview
**Built:** 0021_own_riders.sql (orders.delivery_mode, restaurants.own_delivery, own_rider_discount_bps, restaurant_remittances, restaurant_balance with netting, own_commission_bps, owner_own_dispatch and owner_own_delivered, owner_mark_ready refusing own orders, admin own-rider functions, admin_orders labelling, admin_own_orders, rebuilt admin_restaurants, owner_earnings and admin_overview); /admin/own-riders; richer admin restaurant pages; split Overview; owner dashboard and earnings for own-rider orders; scripts\test-own-riders.mjs. Moka's login entrance and peek animations were removed (the plain blinking head and the Ask Moka pill are back; the food tiles stay, static).

**Decisions**
- Own-rider commission = normal commission minus a discount (default 4 points: 10% becomes 6%), snapshotted per order.
- The restaurant keeps the cash and the whole delivery fee on its own deliveries and owes us the lowered commission; one running balance nets it against what we owe them for orders our riders delivered. Their payments to us are recorded as remittances, capped at what they owe.
- Switching own riders on or off affects new orders only. Own-rider orders skip the on-duty rule.
- Overview now separates app-rider restaurants, own-rider restaurants and FetchFood riders.

**Results:** test-own-riders, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-10: [write what you saw]

**Limitations**
- Own-rider restaurants mark their own orders delivered (fake-delivery risk for the AI unlock and reviews); watch the Own riders page.
- The restaurant could withhold commission; we can only stop paying them what we owe.
- The ordering-paused banner is zone-wide and may not match a zone with mixed restaurant types.


## Milestone 20: wrap-up
**Built:** 0022_wrapup.sql (delete_my_account, admin_set_restaurant_active, admin_update_restaurant, admin_set_restaurant_owner, admin_update_zone); forgot and reset password (/forgot-password, /reset-password, recovery type in /auth/confirm); signup consent tick; /account/profile (edit name and phone, delete account); /terms, /privacy, /rider-agreement, /restaurant-agreement, /help with contact details in lib\site.ts; rider application consent tick; admin tools to edit, hide and re-own restaurants and to rename or deactivate zones; not-found and error pages, icon, robots, sitemap, link previews; scripts\test-account.mjs.

**Decisions**
- Account deletion removes the login and personal data and wipes address, phone, note and pin from the person's orders; orders and reviews stay anonymously. Admins, owners and riders cannot delete themselves; open orders block it.
- Reset links always give the same answer (no email probing). Legal pages are plain-language drafts for an unregistered pilot run by three friends; a qualified person should review them.

**Results:** test-account, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-9: [write what you saw]

**Limitations**
- Consent is a tick, not stored per account. Rider documents stay in storage after a rider account is deleted by an admin.
- Legal text is not lawyer-reviewed; the business is unregistered.


## Milestone 21: app-style interface (login tabs, bottom bar, home header, cuisine filters)
**Built:** orange login and signup screen with Customer / Restaurant / Rider tabs (components\auth-shell.tsx, auth-tabs.tsx, auth-form.tsx, lib\auth-role.ts, app\auth\actions.ts); bottom tab bar (components\bottom-nav.tsx); orange home header with search and Ask Moka (components\site-header.tsx, ask-moka-pill.tsx); new home page with cuisine circles and "Near you" row (app\page.tsx, components\home-picks.tsx); cuisine categories and URL-driven filtering (lib\cuisine.ts, components\restaurant-list.tsx); scripts\test-ui-logic.ts. Removed the food picture, the floating Ask Moka button and the header cart icon.

**Decisions**
- The role tab only picks the landing page after login (/account, /rider/apply, /dashboard) from a fixed list. It never grants a role; riders still need an approved application and owners are set by admin.
- Restaurant sign-up shows a Partner card (agreement + Help page) instead of a form, because owner accounts are created by admin.
- Filter state (cuisine, search text) lives in the URL, so back, refresh and links from the home page work.
- Google sign-in postponed to the next milestone.
- The long marketing sections were removed from the home page; the Moka allergy/halal disclaimer stays.
- Layout bugs found on the home page in phone view and fixed: the menu button was white on white; opening the side menu scrolled the page sideways (focus on an off-screen close button, now focus({ preventScroll: true })); sideways-scrolling rows made the whole page 630 px wide, which stretched the fixed bottom bar and the menu panel (fixed by making each scroll row position: relative, plus overflow-x: clip on the page wrapper, the home header and html/body).

**Results:** test-ui-logic, test-all, tsc, lint, build: [write what you saw] | browser checklist 1-9: [write what you saw]

**Limitations**
- Category chips are keyword rules over free-text cuisine names, so an odd cuisine name appears only under All.
- Search covers restaurant name, cuisine and area, not dishes.
- With email confirmation on, the role tab does not decide the landing page after the confirm link.
- Tab bar icons are emoji; no custom icon set yet.
- Layouts checked at 320 px and up (iPhone SE preset); narrower frames are not supported. Checked in DevTools only, not yet on a real phone.
- The exact element that overflowed was not confirmed with a script; the fix worked, as reported.

## M22: Splash screen

- New `components/splash-screen.tsx`: full-screen orange splash with Moka (burger + sunglasses), the FetchFood name, and a loading bar that fills in about 1.8s, then fades out.
- Wired into `app/layout.tsx`.
- Splash pose is scoped to `.moka-splash` inside `splash-screen.tsx`, so `moka-mascot.tsx` is unchanged.
- Shows once per browser session (sessionStorage), not on every page change.
- Respects reduced-motion: Moka stays still holding the burger.

Known limitations:
- Brief splash flash on refresh within a session (the server renders it before the browser can check "already seen").
- A real home-screen splash for an installed app needs a separate PWA milestone with PNG icons.

## M23a: Moka on Gemini

- New `lib/assistant/gemini.ts`: calls the Gemini API with plain `fetch` (no new package). The key is sent in the `x-goog-api-key` header, never in the URL, and errors only mention the status code.
- `lib/assistant/model.ts`: provider order is now Gemini, then Anthropic, then Ollama, then none (rules). Gemini is used when `GEMINI_API_KEY` and `GEMINI_MODEL` are both set.
- Model: `gemini-3.1-flash-lite` (stable name, no `-preview`). Default temperature, default thinking level, 512 tokens of output headroom.
- To use Ollama locally and save the daily quota, comment out the `GEMINI_API_KEY` line in `.env.local`.
- `scripts/test-model.mjs` and `scripts/test-route.mjs` updated. Tests must be run with `--no-warnings --import tsx --env-file=.env.local`, like `test-all` does.

Known limitations:
- The free tier allows about 500 requests a day, shared by all users.
- Free-tier prompts may be used by Google to improve its models. Keep addresses and phone numbers out of what we send, and say so in the privacy policy.

## M23b: Moka answers first

- `lib/assistant/answer.ts`: the AI now goes first. It sees the open menu (up to 40 dishes), chats, and chooses dishes by number. Rules are only the fallback (no AI, AI error or timeout, bad JSON, guard rejection, nothing orderable).
- Every pick is checked by `applyGuard` (real, open, in budget). The reply is checked by `applyReplyGuard` (no prices, no halal or allergy claims, no stray dish names). Cards and prices always come from our data.
- Halal, allergy and ingredient questions skip the AI and get a fixed answer: ask the restaurant.
- `lib/assistant/prompt.ts`: new Moka persona (sarcastic, chill, funny). Off-limits jokes: health, weight, allergies, religion, family, appearance, money, budget. No swearing. Chat-only messages get a joke and no cards.
- `scripts/test-assistant-ai.mjs` rewritten for the AI-first flow.
- Pilot setting: `ASSISTANT_UNLOCK_ORDERS=0`, so every customer gets the AI, not only those with a delivered order.

Known limitations:
- Every chat message uses one of the ~500 daily Gemini requests. When the limit is hit, Moka falls back to rules.
- The funny tone is judged by eye. Tests only check the safety rules.
- A joke that trips the guard (for example the word "nuts", or a dish name in plain text) falls back to plain rules text.

## M23c: Legal pages for the pilot plan

- `app/terms/page.tsx`: "independent riders" is now "delivery riders". Section 5 says Moka is an AI assistant that can make mistakes, that it cannot confirm ingredients, allergies or halal status, and that messages to Moka are processed by Google Gemini (do not type sensitive details).
- `app/rider-agreement/page.tsx`: rewritten for salaried team riders. Pay is a fixed salary set out in a written letter. FetchFood keeps the delivery fee. Earnings shown in the app are for records only during the pilot. The Rs. 500 deposit is kept, but deductions now come from the deposit only, not from pay. Riders use their own bike and phone. Cash and delivery rules are unchanged.
- `app/privacy/page.tsx`: added Moka chat, the Android app, Google Gemini (what is sent, what is not), the free-tier data-use sentence, and that our server does not save Moka messages. "Not for children" now includes Moka.
- `lib/site.ts`: "Last updated" set to 21 November 2026 so all legal pages match.
- `app/restaurant-agreement/page.tsx`: unchanged. Its own-riders section stays and only applies if switched on for a restaurant.

Known limitations:
- Contact email and phone are still the old ones (one edit in `lib/site.ts` later).
- A lawyer still needs to review the deposit and salary wording.
- Each rider needs a short written appointment letter (salary, hours, notice period). The agreement refers to it.
- If we link a Google billing account, the free-tier sentence in the Privacy policy must change.
- Recheck Google's current Gemini terms, including the under-18 clause, before launch.
- "Our server does not save Moka messages" was checked against `route.ts` only.

## M23d: Gemini retries and friendlier fallback

- `lib/assistant/gemini.ts`: retries transient errors (408, 429, 5xx, including Google's 503 "overloaded") up to 3 attempts with 0.7s then 1.4s pauses. Client errors (400, 403) are never retried. Each request times out after 10s and all attempts together stop at 12s.
- `lib/assistant/answer.ts`: when the AI fails (error, bad format, guard rejection) Moka says "My duck brain lagged for a second…" instead of the rules-only sentence. The reason (status code or error name only, no customer text) is now returned in `notes`.
- `app/api/assistant/route.ts`: the log line now includes `notes`.
- In development only, rejected or failed AI answers print a `[moka-debug]` line in the terminal. Nothing extra is logged in production.
- `scripts/test-model.mjs`: new checks for retry on 503, giving up after 3 attempts, and no retry on 400.

Known limitations:
- Google can still be overloaded for long stretches. Moka then shows the "lagged" line plus the simple matching cards.
- A backup model (automatic switch when the main one is busy) is not built yet.
- One `guard_rejected` answer was seen once during testing and never reproduced, so its cause is unknown. If it returns, the `[moka-debug]` line shows what Moka said.

## M24: Deployment (Netlify free + Supabase free)

- Hosting: Netlify Free, at https://fetchfood-q4fl.netlify.app. The free plan allows commercial use and gives 300 credits a month (hard limit; a production deploy costs 15). Vercel Hobby was rejected because it is non-commercial only.
- Database: new production Supabase project `fetchfood-prod` in US East (North Virginia). Migrations 0001 to 0022 were run one file at a time. Row security is on for every table, and place_order, my_delivered_order_count and sweep_stuck_orders exist. pg_cron is enabled.
- Why US East: Netlify's free plan runs functions in US East (Ohio) and the region cannot be changed. The first database, in Ireland, was deleted and recreated next to the server.
- Netlify environment variables: NEXT_PUBLIC_SUPABASE_URL (root URL only, no /rest/v1/), NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, NEXT_PUBLIC_SITE_URL, GEMINI_API_KEY (secret), GEMINI_MODEL, ASSISTANT_UNLOCK_ORDERS=0.
- Supabase Auth: minimum password 8, Confirm email OFF for the pilot, Site URL and redirect URLs set to the Netlify address. Email templates skipped, because editing them needs a custom SMTP sender.
- Admin account made with an SQL update on public.profiles, then checked with a select.
- New Netlify projects are private by default. Set Project configuration > General > Visitor access > Project visibility to Public.
- The first build failed because NEXT_PUBLIC_SUPABASE_URL ended in /rest/v1/. Fixed by correcting the value, with no code change. The Netlify agent's pull request was not merged.
- Phone smoke test: passed.

Lessons:
- The Netlify "Investigate and fix" agent cost 99 credits. Read the deploy log instead.
- NEXT_PUBLIC_ values are built into the site. Changing one needs a new deploy.
- A push to main is a deploy (15 credits). Push for releases, not for every small change.

Known limitations:
- The sample restaurants and the test orders are still in the production database. A cleanup script is needed before launch.
- Supabase Free has no backups, and pauses projects after a week of inactivity. A weekly export and a keep-awake ping are needed.
- Password reset by the default email link: result not recorded yet. (Edit this line after testing.)
- Pages are served from Ohio, so customers in Pakistan have a long round trip. A paid plan or another host would be needed to change that.

## M25: Backups (part 1 of 2)

- Added `scripts\backup.mjs`. It reads every public table from the PRODUCTION database and saves each one as JSON in `backups\<date-time>\`, with `_summary.json` (row counts) and `_auth-users.json` (ids, emails, phones, dates; no passwords).
- Run: `node --no-warnings --env-file=.env.backup scripts\backup.mjs`
- `.env.backup` holds BACKUP_SUPABASE_URL and BACKUP_SUPABASE_SECRET_KEY (the prod secret key). It is never committed and never goes in Netlify. `backups/` is in .gitignore because it holds customer data.
- The first run failed with 403 42501: service_role had no table permissions on the production database (most likely from the 0015 hardening migration; not re-checked). Fixed in the prod SQL editor with `grant usage on schema public`, `grant select on all tables in schema public` and `alter default privileges ... grant select on tables to service_role`. Read-only; the website never uses this key. Dev was not changed.
- First good backup: 19 tables, 1 auth user.

Not covered:
- Passwords (Supabase does not export them), so after a total loss customers must register again.
- Storage photos.
- Table structure: rebuilt from the 22 migrations.
- Restore is untested. Do a restore test on a throwaway project before launch.

Routine: run the backup once a week, and before any risky change. Keep the folder on this PC only (it holds phone numbers and addresses).

## M25 (part 2): Keep-awake ping

- Added `.github/workflows/keep-awake.yml`. GitHub Actions reads one row from the production `restaurants` table every Monday and Thursday at 06:17 UTC, so Supabase Free never sees a week of inactivity and pauses the project. It can also be run by hand from the Actions tab (Run workflow).
- Repo secrets: SUPABASE_URL (prod root URL) and SUPABASE_PUBLISHABLE_KEY (prod publishable key). Never the secret key. The repo is public, so the workflow file is public; the values are not.
- Pushed with `[skip ci]` in the last commit, so Netlify did not run a 15-credit deploy for non-site files.
- First manual run: green.
- Costs nothing: GitHub Actions is free for public repos, and no Netlify credits are used.

Watch out:
- GitHub disables scheduled workflows in a public repo after 60 days with no repo activity. The Actions tab shows a warning; click Enable workflow to restart it. Check once a month.
- A failed run emails the repo owner. If you get that email, the database is refusing the ping or the project is paused. Look at the Supabase dashboard.
- I have not confirmed that API reads count as activity for the pause timer. After a week, check the Supabase dashboard to make sure the project is still Active.

Backup routine (weekly): `node --no-warnings --env-file=.env.backup scripts\backup.mjs`
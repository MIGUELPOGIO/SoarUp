# SoarUp
## 1 · Product and flows
Athletes open Today, personalize a sample week via Profile, review energy estimates and rearrange sessions. Check readiness before logging sets. Add meals and track performance over time. Coaches share their account ID. Athletes explicitly connect to grant access to their training journal and can revoke access.
## 2 · Screen map
Desktop uses a horizontal navigation bar and two columns. Phones stack the same cards above a bottom tab bar in Expo.
- Today pairs a weekly date picker and illustrated workout with daily progress, readiness and meals.
- Profile groups sport and schedule above body measurements. Results show energy, macros, water and calculation notes.
- Training shows session movements and inline set entry. Calendar places focus and move controls beside each date.
- Nutrition pairs daily targets with a food picker. Progress lists records and measurements.
- Team shows connected athletes, assignments and feedback. Account contains sync and privacy controls.
## 3 · PostgreSQL
Apply schema.sql to a fresh Supabase project. Auth owns identities. Journals hold versioned athlete state. Links grant read access and coach messages are separate. Sports, positions, exercises and foods ship with the client.
## 4 · API
Supabase Auth handles email and Google. PostgREST exposes /rest/v1/journals (GET, POST, PATCH), /links (GET, POST, DELETE), /notes (GET, POST) and /rpc/delete_account (POST). All use the authenticated user's JWT.
## 5 · Design
DM Sans 700 for headings, 600 for buttons and labels, 400?500 for body copy. Inter 600 with tabular figures for statistics and workout durations. Bone #F7F5F0 surrounds white cards with #E6E2D8 edges. Ink #1C1B18, muted #6E6A63, workout #D95D39, recovery #3B6E5C, tracks #EAE6DF, small accent labels #B5472A. Label every ring. Use large buttons, visible focus and native form controls.
## 6 · Code and setup
- web/app/engine.ts contains sport rules, energy estimates, session scaling and recovery-aware scheduling. profile.tsx handles onboarding and results. page.tsx renders the journal. store.ts queues local writes and uses optimistic version checks. account.tsx covers authentication, coaching and export.
- The Expo Router screen in mobile/src/app/index.tsx embeds the same HTTPS origin. It requires connectivity to open. Use email for mobile. Google OAuth is web-only.
- Use Node 24. From web run npm ci --legacy-peer-deps and npm run dev. Open http://localhost:3000. Select the initials and Start fresh to replace sample records. Leaving both Supabase variables unset enables device-only use.
- For staging, run schema.sql once in a fresh Supabase SQL editor. Enable email and Google, configure provider credentials, site URL and allowed callbacks. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in web/.env.local and the web host before building. Never ship service keys. Run npm run build and npm start or deploy web as a Next.js project behind HTTPS.
- From mobile run npm ci. Set EXPO_PUBLIC_STRIDE_URL=https://your-host in mobile/.env. Run npx expo start and open with a matching Expo Go client. Configure unique Android package and iOS bundle identifiers, replace starter icons, then use npx eas-cli@latest build --platform all with your signing accounts.
## 7 · Test and release checklist
- Run npm run lint and node --test engine.test.mjs in web. Start the built web server with npm start -- -H 127.0.0.1 -p 3124. Run node smoke.mjs with Microsoft Edge installed. From mobile run npx tsc --noEmit and npx expo lint.
- Check both unit systems, body fat formula, adult and minor profiles, activity overrides, injury warnings, sleep and soreness changes, rest weeks, drag and keyboard rescheduling, time zones, reminder snooze and ICS imports.
- In staging use two athlete accounts and one coach. Verify denied access before consent, read-only access after linking, feedback delivery, revocation, deletion and backup retention. Test two devices editing one version, offline sets and reconnect. Export before resolving a conflict.
- Verify assistive technology, contrast, zoom, touch sizes and keyboard focus. Test real iOS and Android sessions including file input, downloads, dialogs, app suspension and loss of connectivity.
- Release gates include clinical review of all heuristics, verified guardian consent, security and privacy review, encrypted device storage, retention and deletion policy, monitoring and restore tests. Do not use real health data before these checks. Estimates use adult formulas and illustrative activity, food and load assumptions. No individual safety guarantee.
- Remaining scope includes server notifications, continuous calendar subscriptions, native offline launch, video demos and review, photo recognition, admin permissions, named teams and challenges, PDF reports, more detailed progress summaries and normalized journal tables. Keep local changes on one tab at a time.

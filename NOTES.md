# Development Log

A running record of what I asked the AI and what changed as a result.
---

## Entry 1 — 2026-10-10 — Initial build (Artifact 1)

**Tool:** Claude

**What I asked:**
Build a portfolio website for the Artifact 1 assignment based on my old portfolio
(`portfoliov4`). Keep the same style, layout, accessibility and responsive design.
Remove the Skills section (may be re-added later). Show five project cards inside the
same carousel as the old site: card 1 is this artifact, cards 2–5 are empty shells.
Make the design slightly more professional and clean.

**What changed:**
- Rebuilt the home page with the same sections as the old site: hero, Projects
  carousel, About, Contact and footer. Skills section removed.
- Kept the brand colors (navy `#23376b`, blue `#37679f`), the Montserrat font, the
  AND logo hero background and the hero's staggered fade-in and title reflection.
- Carousel keeps the dark inset container, white cards and side arrow buttons, but now
  uses native scrolling with scroll-snap, so it also works with touch, trackpad,
  keyboard and without JavaScript. Arrows move below the carousel on phones.
- Five cards: Artifact 01 (Portfolio Website) links to `views/artifact-1.html`;
  Artifacts 02–05 are placeholders with commented instructions for editing.
- New `views/artifact-1.html` project page in the style of the old project pages
  (navy nav bar with logo and Projects dropdown, navy text blocks).
- Accessibility: skip link, semantic landmarks, one `h1` per page, visible focus
  outlines, `aria-expanded` menus that close with Escape, labelled carousel buttons,
  a polite live region announcing visible cards, decorative text hidden from screen
  readers, and `prefers-reduced-motion` support.
- Cleaner design: consistent spacing, fluid type with `clamp()`, rounded corners,
  softer shadows, section heading accents.

**Where the AI misread me / what I adjusted:**
- Removed some paragraphs that were not necessary.

---

## Entry 2 — 2026-10-10 — Filling in cards 2 and 5

**Tool:** Claude

**What I asked:**
Fill in two of the four placeholder cards with real projects of mine, styled to match
card 1 instead of the gray "Coming Soon" shells. Card 2 is a tower defense game I have
been building; card 5 is Pebble Town, the web MMO I keep working on. Cards 3 and 4 stay
empty for now. I pointed the AI at my local `towerdefense` and `pebble-town` folders
rather than describing the projects from memory.

**What changed:**
- Cards 02 and 05 on the home page are now full cards: a real image, title, a short
  description and a working **View Project** link, same markup as card 01.
- New `views/artifact-2.html` (Tower Defense) and `views/artifact-5.html` (Pebble Town),
  built on the existing project page template — same navy nav bar, title block and
  footer as artifact 1.
- Both pages are deliberately minimal: the label reads "Temporary Idea", and the body is
  just a preview image of the game. Neither artifact is actually built for this course
  yet, so a full write-up would be claiming work I have not done.
- New `.project-preview` rule in `project.css` for that image-only layout, with a comment
  saying to swap it for `.project-block` sections once an artifact is real.
- The Projects dropdown on every project page now lists 01, 02 and 05.
- Four new images in `assets/img/`, generated from the games themselves rather than
  mocked up:
  - `tower-defense-card.jpg` / `tower-defense-board.jpg` — rendered by importing the
    game's own `GameMap` class so the path tiles are exactly what the game produces,
    then drawing enemies, towers and the base with the colors from their `draw()`
    methods.
  - `pebble-town-card.jpg` / `pebble-town-map.jpg` — the real `town.png` with each
    building sprite sliced out of `buildings.png` and placed at its actual footprint
    from `server/config.js`, the same way the game client draws them.
- Checked that all 50 local links and images across the four pages resolve.

**Where the AI misread me / what I adjusted:**
- It first laid the cards out as I originally described them — a messenger app on card 2
  and tower defense on card 4. I changed my mind partway through and moved tower defense
  to card 2, dropped the messenger app, and left cards 3 and 4 empty. It deleted the
  messenger mockups it had already generated.
- It asked before building the extra project pages instead of assuming, which was the
  right call — I did want them.
- Its first draft of those two pages was a full write-up of each game: overview, build
  details, lessons learned. That was more than I wanted, and more than is honest for
  artifacts I have not started for this class. I had it cut both pages back to a preview
  image labelled "Temporary Idea".

---

## Entry 3 — 2026-10-10 — Trimming artifact 1 and adding outbound links

**Tool:** Claude

**What I asked:**
Drop the "How It's Built" block and the blue HTML/CSS/JS tile from the artifact 1 page,
and give both the Overview block and card 01 on the home page a link to the live site
and a link to the GitHub repo. I do not have the URLs yet.

**What changed:**
- `views/artifact-1.html` is now a single Overview block with the logo image beside it.
  The "How It's Built" section and its gradient tile are gone.
- Two outbound links at the bottom of the Overview block, styled as outlined buttons
  against the navy (new `.project-links` / `.project-link` in `project.css`).
- Card 01 keeps its **View Project** button and gains a compact **Live Site** / **GitHub**
  row underneath (new `.card-links` / `.card-link` in `home.css`).
- Both link pairs are `href="#"` placeholders, each marked with a
  `<!-- TODO: replace both href="#" below with the real URLs -->` comment. Searching the
  project for `href="#"` finds all four.
- The `.project-panel` rule in `project.css` is now unused, since nothing references it
  any more. Left in place in case artifact 3 or 4 wants that tile later.

---

## Entry 4 — 2026-10-10 — Renaming the site and clearing out dead CSS

**Tool:** Claude

**What I asked:**
Change every "Andrew Narlock Design" to "Andrew Narlock Portfolio", then delete any CSS
that nothing uses — including the `.project-panel` rule left over from the entry above.

**What changed:**
- Seven renames: the hero `h1` and its reflection shadow, the nav bar logo text on all
  three project pages, and two image `alt` attributes. The page titles and the
  "Designed by Andrew Narlock" footers were left alone — different wording, still true.
- Scanned all three stylesheets for class selectors and custom properties with no
  reference in any HTML or JS file, then removed what came back:
  - `.project-block--reverse` — no page alternates sides any more.
  - `.detail-list` and its four child rules — went away with the "How It's Built" lists.
  - `.project-panel` — the gradient tile, now gone from every page.
  - `--blue-light` and `--shadow-sm` — defined in `:root`, never read.
  - The `max-width: 900px` media query lost its references to the two deleted classes.
- `project.css` went from 384 lines to 346. A re-scan reports zero unused classes and
  zero unused custom properties across all three files; braces balance in each.

**Where the AI misread me / what I adjusted:**
- Nothing this round. It checked each rule against the HTML and JS before deleting, and
  pointed out that the AND logo and favicon still spell out the old name — worth deciding
  on separately.


---

## Entry 5 — 2026-10-18 — Artifact 2 becomes Infection; temporary artifacts unlinked

**Tool:** Claude

**What I asked:**
Make artifact 2 feature my web game Infection
([infection-game](https://github.com/AndrewNarlock/infection-game)), focusing on the
new updates: optimizations, leaderboards built with what I've learned in my algorithms
class, and features like new characters and game length options. My professor also said
the temporary artifacts (3–5) should not link to a page yet.

**What changed:**
- `views/artifact-2.html` rewritten from the Tower Defense placeholder into a full
  write-up: a gameplay image, then Overview, Optimizations, Leaderboards and New Features
  blocks, with a GitHub link. All numbers and claims come from the game repo's README,
  `LOG.md` and `game/leaderboard.js`.
  - Optimizations: send-only-what-changed networking (6,454 → 0 bytes/sec idle, 87% less
    while moving), drawing only on-screen map tiles and scenery, one-time setup work.
  - Leaderboards: sorted array + hash map, binary search for re-insertion and for rank,
    cached top 50, compared against a per-view `O(n log n)` database sort.
  - Features: animated characters replacing colored circles, the Pebble Town map,
    host-chosen game lengths (30 s / 1 / 5 / 10 min).
- Card 02 on the home page is now Infection, with a new image, description and a GitHub
  link under **View Project**.
- Card 05 (Pebble Town) keeps its image and text, but its button is now the disabled
  "In progress" label used by cards 03 and 04. No card or menu links to artifacts 3–5.
- The Projects dropdown on artifacts 1 and 2 lists only 01 and 02.
- Two new images, `infection-card.jpg` and `infection-match.jpg`, rendered in headless
  Edge using the game's own `assets.js` and `avatar.js` with the renderer's draw order,
  so the town, buildings and characters are what the game actually draws.
- New list styles in `project.css` (`.project-text ul`, `li`, `strong`) for the bullet
  lists in the write-up.

**Cleanup (follow-up request):**
After the changes above, three files were left with nothing pointing to them. I asked
for them to be removed:
- `views/artifact-5.html`, the Pebble Town placeholder page.
- `assets/img/tower-defense-card.jpg` and `assets/img/tower-defense-board.jpg`.

A search of every HTML, CSS and JS file confirmed nothing else referenced them before
they were deleted. The `.project-preview` comment in `project.css` described placeholder
pages; it now describes the rule's current use as a lead image on artifact 2.

`assets/img/pebble-town-map.jpg` is also unreferenced now, since only the deleted page
used it. It is kept on purpose for artifact 5's page later.

**Where the AI misread me / what I adjusted:**
- It noticed the unused page and images but asked before deleting them, rather than
  deleting on its own.

---

## Entry 6 — 2026-10-18 — Shortening the artifact 2 page

**Tool:** Claude

**What I asked:**
The artifact 2 page only needs what the assignment asks for: a link to what I built and a
short reflection (a few sentences on how it went and what I learned). The four-section
write-up from Entry 5 was too in-depth for the professor to go over quickly.

**What changed:**
- `views/artifact-2.html` is now a single Reflection block with the GitHub link and the
  gameplay image beside it, the same layout as artifact 1. The Overview, Optimizations,
  Leaderboards and New Features sections are gone.
- The reflection is two short paragraphs: what each of the three sessions did, and the
  main lesson (measure and test before trusting a change).
- Removed CSS that no longer had any users: the list styles added in Entry 5
  (`.project-text ul`, `li`, `ul+p`, `strong`) and `.project-preview`.

**Where the AI misread me / what I adjusted:**
- Its first version of the page (Entry 5) was a detailed write-up. That was more than the
  assignment asks for, so I had it cut down to a short reflection.

---

## Entry 7 — 2026-10-25 — Artifact 3 page: Deadline Widget

**Tool:** Claude

**What I asked:**
Add my Deadline Widget (a Python app built with Claude) as Artifact 3. First make sure the
local code matches GitHub. Keep the page concise: about one paragraph on how it meets the
Artifact 3 assignment, plus a section on using Claude to build an app in Python, a language
I had barely used. Use my two PNG screenshots.

**What changed:**
- The local `deadline-widget` repo was one commit behind GitHub (a README update). The
  working tree was clean, so it was fast-forwarded and now matches `origin/main`.
- New `views/artifact-3.html`: a Reflection block (how the model does real work every run,
  what the code checks, the README and LOG.md) and a "Building in Python with Claude" block,
  each with one screenshot beside it.
- Screenshots renamed to `assets/img/deadline-widget-calendar.png` and
  `deadline-widget-email.png` (lowercase, since GitHub Pages is case-sensitive). They stay PNGs.
- The Artifact 3 card on the home page is filled in (it was the "Dev Log Writer" placeholder),
  with links to the page and the GitHub repo. New `.card-img--top` rule in `home.css` crops the
  tall screenshot from the top.
- The Projects menu on artifact pages 1 and 2 now links to artifact 3.

---

## Entry 8 — 2026-10-26 — Redesign for job applications

**Tool:** Claude

**What I asked:**
Make the site a general portfolio I can submit with job applications. Nothing in the header
or hero should mention the class, but the five artifact cards can still reference it. Remove
the AND logo images and replace the bland blue design with a dark/black one with green
Matrix-style accents, plus a hero animation (3D if possible) that makes people say "wow".
Keep the current version so I can go back to it.

**What changed:**
- Version safety first: this folder was not a git repo, so it was connected to the GitHub
  `Portfolio` repo (its files already matched `main` exactly). The class version is saved on
  a `class-version` branch, and the redesign was built on a `redesign` branch.
- New hero: "Andrew Narlock" with a short tagline and no course references. Behind it,
  `scripts/matrix-rain.js` draws 3D digital rain in WebGL: columns of glyphs at different
  depths, a fly-in on load, a camera that turns toward the pointer, a light around the
  pointer that reveals hidden glyphs, and a pulse on click. All per-glyph work runs in the
  vertex shader. It pauses off-screen, draws one still frame with reduced motion, and falls
  back to a CSS background without WebGL.
- New `scripts/home.js`: the name decodes from random glyphs, an "I build ..." line types
  out web apps / multiplayer games / AI-powered tools, sections slide in on scroll, and
  cards tilt toward the pointer. Screen readers get the plain text.
- New look on every page: near-black background, green accents, and Space Grotesk with
  JetBrains Mono in place of Montserrat. A fixed nav bar with a text logo
  (`> andrew narlock`) is shared by all pages, so its styles moved into `base.css`.
- About: the round logo image became a terminal window that types out a recap of the text
  beside it. Contact became a panel with Email and GitHub buttons.
- The card 04 placeholder (GPS Map App) is now a map grid with a pulsing location ping.
- The four `AND*.jpg` logos were deleted. Card 01 and the artifact 1 page now use
  screenshots of the new hero (`portfolio-card.jpg`, `portfolio-preview.jpg`), and the
  favicon is a new `assets/favicon.svg`.
- The page title, description and link-preview (Open Graph) tags describe a web developer
  portfolio instead of the course.
- Checked in headless Edge at desktop and phone sizes and with reduced motion: no console
  errors, no horizontal scrolling, and the phone menu closes after following a link.

---

## Entry 9 — 2026-11-01 — Artifact 4 progress page: Open Source Contribution

**Tool:** Claude

**What I asked:**
Add a page for Artifact 4. It is not due yet, but the page needs a progress update. So far we
have formed a group of three and talked through different ideas, and we decided to build
something for an open source project on GitHub and submit it as a pull request. We have not
picked the project yet. Follow the format of the earlier artifact pages.

**What changed:**
- New `views/artifact-4.html` on the same template as artifacts 2 and 3. The label reads
  "Artifact 04 · In progress", and the page is one "Progress So Far" block: a short paragraph
  on where the group is, then a checklist (done: form the group, decide on an open source
  contribution; next: choose a project; to do: build it, open the pull request). There is no
  screenshot or GitHub link yet, since nothing has been built. A comment marks the block to
  swap for a Reflection and a pull request link once the artifact is finished.
- New `.project-status` checklist styles in `project.css`. The `[x]` / `[>]` / `[ ]` marks
  are visual only; screen readers hear "Done:", "Next:" and "To do:" instead.
- Card 04 on the home page is now "Open Source Contribution" instead of the GPS Map App
  placeholder. Its **View Progress** link opens the new page and keeps the yellow in-progress
  dot (new `.card-btn--progress` class).
- The card's map grid and location ping became a git graph drawn in inline SVG: a solid
  `main` line, a dashed "pull request" branch with hollow (not yet made) commits, and a ping
  where the branch will start. The unused `.map-ping` rules were removed; the `ping` keyframes
  are reused.
- The About terminal's `ls projects/` lists `open-source-pr` instead of `gps-map-app`.
- The Projects menu on every artifact page now lists 04. Its comment now reads "each time an
  artifact gets a page", since this one has a page before it is finished.
- Checked in headless Edge at desktop width and at a true 390px phone width (the pages loaded
  in a 390px iframe, since headless Edge will not shrink its window that far): no horizontal
  scrolling, and all 59 local links and images across the five pages resolve.

**Where the AI misread me / what I adjusted:**
- Nothing yet. The page only states what the group has actually done, so it does not
  describe a project or a contribution we have not chosen.

**Follow-up: black git graph on the live site:**
After pushing, the card 04 graph looked right locally, but on GitHub Pages its dots and lines
were black. The live files were correct; my browser had loaded the new `index.html` with an
old cached `home.css` (Pages lets browsers cache files for 10 minutes), and SVG shapes with no
styles default to black. Two fixes:
- The SVG shapes now carry their colors as `fill` / `stroke` attributes. `home.css` still
  overrides them, but the graph stays green even if an old stylesheet loads. Checked by
  rendering the graph with no CSS at all.
- Every stylesheet link now ends in `?v=2`, so browsers fetch the new CSS. Raise the number
  on all five pages whenever a stylesheet changes.

---

## Entry 10 — 2026-11-08 — Artifact 4 page: pandas contribution

**Tool:** Claude

**What I asked:**
Update the Artifact 4 page now that the group project is done. It should briefly explain how we
formed a group, brainstormed ideas, picked an open source project (pandas) and used Claude to
resolve an open issue. I gave Claude the session log from the pandas work (`LOG.md`) to draw
the facts from.

**What changed:**
- `views/artifact-4.html` no longer says "In progress". The progress block and checklist were
  replaced by two short blocks: forming the group and picking pandas, and fixing issue #71819
  (`DataFrame.merge` raising a bare `KeyError`) with Claude Code. The facts come from the log:
  the fix lives in `merge.py` instead of the shared helper in `generic.py`, it names the side
  that is missing the key and lists the available columns and index levels, there are nine new
  tests plus one updated test and a release note, and the full reshape and join suite passed
  (3,062 passed, 0 failed) along with pre-commit. It links to the GitHub issue.
- Card 04 on the home page now reads as a finished project: new description, a **View Project**
  button (no more yellow in-progress dot) and a "GitHub issue" link, the same layout as cards
  02 and 03. The git graph on the card is unchanged.
- There is no pull request link yet, because the log shows nothing committed or pushed when it
  was written. Add one to the page and the card once the pull request is open.
- The `.project-status` checklist styles in `project.css` are no longer used by any page. They
  are left in place in case a later artifact needs a progress update.

**Follow-up: tidying before the push:**
I asked Claude to make sure the log and README were up to date before pushing.
- Card 04 still had the `card--placeholder` class, which dims a card's title. The "How to edit
  a card" comment in `index.html` says to remove it once a card is filled in, so it is gone and
  the title now matches cards 01–03. The git graph's code comment no longer calls the branch
  "planned work". No stylesheet changed, so the `?v=2` links stay as they are.
- `README.md` gained a Projects table (all five artifacts with their page, repo or issue link,
  and status) and a "Changing a stylesheet" section explaining the `?v=` number, which was only
  written down here before.

---

## Entry 11 — 2026-11-14 — Artifact 5 progress page: LiftBoard

**Tool:** Claude

**What I asked:**
Update the Artifact 5 section with the first part of my final project, LiftBoard: an app where
people post PRs at local gyms and compete for a spot on the leaderboard. We have done the
scaffolding and the first phase, and the page should reflect that. I also gave Claude the
assignment page, which asks for the portfolio link with the Artifact 5 card "showing where you
are" at the end of each of Weeks 6 to 9.

**What changed:**
- New `views/artifact-5.html`, on the in-progress format the artifact 4 page used before it was
  finished. The label reads "Artifact 05 · In progress". "The Idea" explains the app in one
  paragraph, and "Progress So Far" covers the scaffolding (a build plan split into nine phases,
  0 to 8, a `CLAUDE.md` with working agreements, a folder layout by feature) and what Phase 0
  built. It ends with a checklist: plan, scaffold and Phase 0 done, Phase 1 (accounts and
  profiles) next, Phases 2 to 8 to do. All facts come from the liftboard repo's README,
  `CLAUDE.md`, `docs/PLAN.md` and git history.
- Card 05 on the home page is now LiftBoard instead of the Pebble Town placeholder, with a
  **View Progress** link and the yellow in-progress dot. Its image is an inline SVG gym
  leaderboard in the style of card 04's git graph: three ranked bars and a dashed "you" bar
  with a ping. Its colors are also set as `fill` / `stroke` attributes, so an old cached
  stylesheet still shows it green.
- The About terminal's `ls projects/` lists `liftboard` instead of `pebble-town`.
- The Projects menu on every artifact page now lists 05.
- `home.css` changed, so every stylesheet link went from `?v=2` to `?v=3`.
- No link to the repo yet: `github.com/AndrewNarlock/liftboard` is private, so a link would
  404 for visitors. Add one (or a demo video) once it is public.
- `assets/img/pebble-town-card.jpg` and `pebble-town-map.jpg` were no longer used by any page
  (a search of every HTML, CSS and JS file found no references), so they were deleted.
- Checked in headless Edge at desktop width and in a 390px iframe: no horizontal scrolling.

---

## Entry 12 — 2026-11-22 — Artifact 5 update: most of Phase 1

**Tool:** Claude

**What I asked:**
Update the Artifact 5 page with what I got done this week. I only got through most of Phase 1,
and the update can be very concise.

**What changed:**
- `views/artifact-5.html`: the Phase 0 paragraph is shortened to two sentences, and a new
  paragraph covers Phase 1 (accounts and profiles): the security model written first, then the
  backend (email sign-up, login, Apple and Google sign-in, refresh-token rotation, password
  reset, profiles, avatars, data export, account deletion) and the app screens. The test counts
  (313 backend, 130 app) come from the liftboard commit messages.
- The checklist marks Phase 1 done and makes "finish Phase 1" the next item, since two pieces are
  still open: Google sign-in in the app (it needs OAuth client ids) and a test on a real phone.
- `README.md` Projects table status updated. No stylesheet changed, so the `?v=3` links stay.

---

## Entry 13 — 2026-11-28 — Artifact 5 update: Phases 2 to 4, phone check and screenshots

**Tool:** Claude

**What I asked:**
Update the Artifact 5 page for this week: Claude built up to Phase 4. Add my screenshots from the
app (the `mobilepics` folder) to the page as a carousel. My professor's note on the last version
was: "You wrote the security model before building accounts, and 313 backend tests cover token
theft, brute force and access to other users' data. Next week, note on the card how the check on a
real phone goes."

**What changed:**
- New "On a Real Phone" block on `views/artifact-5.html`: a carousel of seven screenshots (gym
  map, gym panel, gym leaderboard, profile, records and progress, edit profile, settings). It is a
  native scroll-snap list, so it works with touch, trackpads, the keyboard and without JavaScript.
  The new `scripts/screenshot-carousel.js` adds the arrow buttons, a "1–3 of 7" counter and a polite
  screen reader announcement after the visitor moves it. It shows three screens on wide screens,
  two on tablets and one on phones, with the arrows below on phones. Each image has alt text that
  describes the screen.
- The screenshots were resized from 1080×2340 to 540×1170 (3.1 MB down to about 480 KB) and saved
  as `assets/img/liftboard-*.jpg`. `login.jpg` actually shows the Edit profile screen, so it is
  named and captioned that way.
- "Progress So Far" now covers Phases 0 to 4. Phases 0 and 1 are shortened, keeping the security
  model and the 313 tests the professor pointed out. A "Real-phone check" paragraph reports the
  result: Phase 1 passed on 25 November and Phases 2 and 3 on 27 November, the app now needs its
  own development build, and Google sign-in is still missing from the app (it needs OAuth client
  ids). New paragraphs cover Phase 2 (gym map), Phase 3 (lifts and leaderboards, with the
  1,000,000-lift load test: board p95 34 ms at 8 clients) and Phase 4 (feed and social, built and
  passing its automated tests, feed p95 68 ms at 20 clients against a 250 ms target, waiting for
  its phone check). The facts come from the liftboard commit messages, `README.md`, `CLAUDE.md`,
  `mobile/README.md` and `tools/loadtest/README.md`.
- The checklist marks Phases 1 to 3 done, makes the Phase 4 phone check the next item, and lists
  Phases 5–6 and 7–8 as to do.
- Card 05 on the home page now says how the phone check went, as the professor asked. It keeps
  the in-progress dot, since the artifact is not finished.
- `project.css` changed, so every stylesheet link went from `?v=3` to `?v=4`. `README.md` Projects
  table status and the `?v=` example were updated to match.
- "The Idea" no longer compares LiftBoard to Strava segments, matching the liftboard plan, which
  dropped that comparison on 25 November.
- Phase 4 is not committed in the liftboard repo yet (it is all in the working tree), so the page
  calls it built but not done, the same way the repo's own `CLAUDE.md` does.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 14 — 2026-12-06 — Artifact 5: ready for beta, a second carousel and a card thumbnail

**Tool:** Claude

**What I asked:**
LiftBoard is mostly finished. The next step would be the Play Store, but it costs too much, so I am
not doing it for now. Update the Artifact 5 page to show the project is mostly complete and ready for
a beta release, make another carousel from my new screenshots (the `mobileupdate` folder), and use
one of them as the thumbnail for the Artifact 5 card.

**What changed:**
- `views/artifact-5.html` now reads "Artifact 05 · Ready for beta". The sections are:
  - **The Idea**, updated for the current app: squat, bench, deadlift and total boards (overhead
    press was dropped), division filters, the feed and "passed you" notifications.
  - **The Beta Build**, a new carousel of all 14 screenshots from 4 December: the map in both
    themes, the squat, deadlift and total boards, "Beat this", logging a lift, the feed, a post with
    comments, the inbox, the profile in both themes, people search and settings. Each has alt text
    describing the screen.
  - **Where It Stands**: Phases 0 to 5 done and checked on my phone; this week's Phase 6 work (the
    redesign, ranking by weight, photo posts removed, scanner findings cleared, the admin page
    limited to approved IP addresses, runbooks, legal and store drafts); and the release paused
    before anything paid (Play developer account, server, domain). Still open: store listing and
    deployment, a penetration test, Google sign-in in the app, and one slower leaderboard load test.
    The checklist ends with the Play beta as "next (paused)" and Phases 7–8 as to do.
  - **How It Was Built**: the scaffolding paragraph, the stack, the security model and 313 tests,
    a phone check at the end of each phase, and the large test database. This replaces last week's
    phase-by-phase paragraphs.
  - **The Earlier Build**: last week's seven screenshots, kept for comparison.
- The carousels now have their own track ids (`beta-track`, `early-track`).
  `scripts/screenshot-carousel.js` already handled more than one carousel on a page. Screenshots
  after the first few load lazily.
- The 14 screenshots were resized from 1080×2340 to 540×1170 (about 800 KB in all) and saved as
  `assets/img/liftboard-beta-*.jpg`.
- Card 05 on the home page shows a real image now: `assets/img/liftboard-card.jpg`, a crop of the
  blue first-place card from the squat board screenshot. The text says the app is mostly complete,
  checked on my phone and ready for a beta. The button is a plain **View Project**, with no
  in-progress dot. There is still no repo link, because the repo is private.
- The card's drawn leaderboard SVG is gone, along with its `.lb-*` rules in `home.css`.
  `.card-btn--progress` (the yellow dot) is no longer used by any card. It is left in place in case a
  later card needs it.
- `home.css` changed, so every stylesheet link went from `?v=4` to `?v=5`. The README Projects
  table and `?v=` example were updated to match.
- The facts come from the liftboard commit messages, `CLAUDE.md`, `README.md` and
  `docs/store-checklist.md`.

**Follow-up: the design iteration:**
I asked for the page to cover the design round: Claude Design made prototype designs, I picked one,
and Claude Code built it.
- A new **Design Iteration** block sits just before "The Earlier Build", so the two carousels read as
  before and after. It covers why the old app felt clunky (screens reached through map buttons,
  titles shown twice), the three prototypes from Claude Design, the design I picked ("map first, plate
  colors"), what Claude Code built (map home screen, bottom tabs with a round Log button, plate
  colors, light and dark themes), and the round of board changes that came from testing it on my
  phone.
- "Where It Stands" now points to that block instead of repeating the redesign details.
- The liftboard repo records the chosen design (ADR 0019 and `CLAUDE.md`), but not how many
  prototypes there were. Claude Design made three, in a separate chat in the Claude desktop app, so
  the page says three.

**Where the AI misread me / what I adjusted:**
- I forgot to mention the design iteration in my first request, so it was added in a follow-up.

---

## Entry 15 — 2026-12-12 — Artifact 5 final page: LiftBoard is finished

**Tool:** Claude

**What I asked:**
This is the last update to Artifact 5. The app is finished, and we added extra features:
achievements, levels and a routine tracker. Put my new screenshots in a carousel. The page should
summarize the final artifact and the process of how it was built and designed, and mention that it
is not published or hosted yet but will be at some point.

**What changed:**
- `views/artifact-5.html` now reads "Artifact 05 · Final". The sections, in order:
  - **The Finished App**: what the app does, what surrounds the core (profiles and privacy, the
    social side, moderation, notifications, themes), and the three final features: levels and XP
    (up to level 999), more than 50 achievement badges with three shown on your profile, and a
    private workout tracker (routines, workouts logged set by set, a month calendar).
  - **The Final Features**: a new carousel of the 7 screenshots from 12 December (profile with
    level and badges, achievements and XP, strength badges, routines, a new routine, logging a
    workout, the calendar), resized to 540×1170 as `assets/img/liftboard-final-*.jpg`.
  - **How It Was Built**: the scaffolding, Claude Code building one phase at a time, the stack,
    tests and the large test database, and how phone checks changed the plan. The final features
    followed the same loop: I approved the badge list and XP rules first, then tried them on my
    phone.
  - **How It Was Designed**: the three Claude Design prototypes and the chosen design, plus how the
    badges carry the plate colors and get flashier with each tier.
  - **The Beta Build** and **The Earlier Build**: the two earlier carousels, now introduced as
    after and before the redesign.
  - **Publishing and Hosting**: not published or hosted yet, because the Play developer account,
    a server and a domain cost money. The free launch work is done (legal drafts, store
    checklist, support address). It will be published and hosted at some point, with lift videos
    and Premium after that.
- The "Where It Stands" block and its checklist are gone. The three final features reuse the
  `.project-status` list style with a `[+]` mark.
- Card 05 on the home page now says the app is finished, with levels, achievements and a workout
  tracker, and that the store release is to come. Its thumbnail is unchanged.
- `README.md` Projects table status updated. No stylesheet changed, so the `?v=5` links stay.
- The app shows 53 badges you can earn now. The server defines 59, and the rest are Premium badges
  switched off until Premium exists, so the page says "more than 50". The facts come from the
  liftboard commit messages and `CLAUDE.md`.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 16 — 2026-12-12 — Artifact 5 reflection and the public repo

**Tool:** Claude

**What I asked:**
Add a short Reflection section at the top of the Artifact 5 page with text I wrote, and link the
liftboard repo, which I have now made public.

**What changed:**
- `views/artifact-5.html` opens with a **Reflection** block (before "The Finished App") holding my
  paragraph as written. The only edit: "ai" became "AI" to match "AI tools" earlier in the paragraph.
  It ends with a link to the code on GitHub (`github.com/AndrewNarlock/liftboard`). The link was
  checked: it answers 200 to a visitor who is not signed in.
- Card 05 on the home page gained a **GitHub** link under **View Project**, the same layout as
  cards 01–04. Entry 11 left this for when the repo went public.
- `README.md`: the LiftBoard row links the repo instead of saying it is private.
- No stylesheet changed, so the `?v=5` links stay.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 17 — 2026-12-12 — Extra 01: Real Map Game

**Tool:** Claude

**What I asked:**
Add a card for my Real Map Game (the Unity project in `Desktop\RealMapGame`, which builds the whole map
from lidar) as the first extra artifact, with a page that says I have fun driving around and exploring
it, and that the data it takes limits the map's size although I would like to make it huge. Put my
screenshots (`assets/img/realmapgameshots/`) on the page in a carousel. I first asked for a second
carousel on the home page for extras, then changed that to one more card in the projects carousel.

**What changed:**
- `index.html`: a sixth card, **Extra 01 · Real Map Game**, after card 05. Its thumbnail
  (`assets/img/realmapgame-card.jpg`) is cropped from the Narrows Bridge screenshot, without the
  Unity editor bar and the on-screen help. No GitHub link, since the game folder is not a git repo.
  `real-map-game` added to the `ls projects/` line in the About terminal.
- New page `views/extra-1.html`: What It Is, a Screenshots carousel (all seven shots), How the Map Is
  Built (OpenStreetMap, lidar ground heights, lane paint read from lidar brightness, 512 m chunks
  streamed around the player), and The Size Problem. The figures come from the game folder: about
  10 by 12 miles (the box in `MapArea.cs`), 1,254 chunks and 1.2 GB baked, a 367 MB Washington map
  download, about 1.5 GB of memory per lidar tile read (`Tools/ReadLidar.py`).
- `styles/project.css`: a `.shots--wide` variant that shows one landscape screenshot at a time,
  since the existing carousel is sized for three phone screens. The counter script needed no change.
- Every page's Projects menu has an **Extra 01 · Real Map Game** link.
- Stylesheet links raised from `?v=5` to `?v=6` on all seven pages. `README.md` lists the extra and
  says to raise the number on the `views/extra-*.html` pages too.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 18 — 2026-12-12 — Real Map Game play link

**Tool:** Claude

**What I asked:**
I hosted the Real Map Game on Cloudflare Pages (`https://realmapgame.pages.dev/`). Link it from the
card and the page so people can try it.

**What changed:**
- Card Extra 01 on the home page gained a **Play It** link under **View Project**, the same layout
  as the GitHub links on cards 01–05.
- `views/extra-1.html`: What It Is ends with a line saying the game runs in the browser and needs a
  keyboard and mouse, and a **Play it in your browser** link styled like artifact 1's live-site link.
- `README.md`: the Extra 01 row links the game. No stylesheet changed, so the `?v=6` links stay.
- The link was checked: it answers 200 with the Unity Web Player page for RealMapGame.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 19 — 2026-12-13 — Extra 02: Lead Finder

**Tool:** Claude

**What I asked:**
Make an Extra 02 card and page for Lead Finder (the app in `Desktop\LeadFinder`), with a section on
what the project is, what it was made with, the screenshot I added (`assets/img/leadFinder.PNG`), and
a reflection paragraph at the top.

**What changed:**
- `index.html`: a seventh card, **Extra 02 · Lead Finder**, after Extra 01. Its thumbnail
  (`assets/img/leadfinder-card.jpg`) is cropped from my screenshot: the sidebar and the top of the
  results, without the Windows title bar. No links under it, since Lead Finder has no repo or
  hosted version. `lead-finder` added to the `ls projects/` line in the About terminal.
- New page `views/extra-2.html`: **Reflection** (my paragraph as written, with two spelling fixes:
  "too look" to "to look" and "alot" to "a lot"), **What It Is**
  (search, scores, New openings mode, chains, CSV export, with the screenshot) and **How It Was
  Built** (Java 17 and Swing with no outside libraries, Google Places API (New), Pierce County and
  Tacoma public records, the website checker, 27 tests, and splitting the search area into
  squares). The facts come from the app's `README.md` and source.
- `styles/project.css`: a `.project-figure` style for one wide screenshot with a caption.
- Every page's Projects menu has an **Extra 02 · Lead Finder** link.
- Stylesheet links raised from `?v=6` to `?v=7` on all eight pages. `README.md` lists Extra 02.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 20 — 2026-12-13 — Lead Finder repo link

**Tool:** Claude

**What I asked:**
Put the Lead Finder repo (`https://github.com/AndrewNarlock/Lead-Finder`) on the card and the page.

**What changed:**
- Card Extra 02 gained a **GitHub** link under **View Project**, the same layout as the other cards.
  (Entry 19 left it without links because there was no repo yet.)
- `views/extra-2.html`: **How It Was Built** has a **View the code on GitHub** link after its first
  paragraph, styled like the links on the artifact pages.
- `README.md`: the Extra 02 row links the repo. No stylesheet changed, so the `?v=7` links stay.
- The link was checked: it answers 200 to a visitor who is not signed in.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 21 — 2026-12-13 — Links to other sites open in a new tab

**Tool:** Claude

**What I asked:**
Make links to other websites, like GitHub or the hosted Real Map Game, open in a new tab instead of
replacing the page.

**What changed:**
- All 16 links to other sites (9 on the home page, one on each project page) now have
  `target="_blank" rel="noopener"`. `rel="noopener"` stops the new page from reaching back into
  this one.
- Each ends with a hidden "(opens in a new tab)" for screen readers. The ↗ arrow already shows it
  to sighted visitors.
- Left alone: links within the site, the two Live Site links back to this portfolio, and the email
  links.
- `README.md` has a **Links to other sites** section saying how to add new ones.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

---

## Entry 22 — 2026-12-16 — LiftBoard demo video

**Tool:** Claude

**What I asked:**
Make the LiftBoard demo video (which Claude made in the liftboard repo) playable on the Artifact 5
page, with a link on the card to the video file in the repo.

**What changed:**
- `views/artifact-5.html` has a **Demo Video** section with a player, right after the Reflection. The
  Reflection's demo video link, added in an earlier session, now jumps to it instead of going to GitHub.
- The player uses a copy of the video in this repo (`assets/video/liftboard-demo.mp4`, 3.8 MB, 1:09),
  because GitHub serves the original as a download. If the video in the liftboard repo changes, copy
  it here again. Its captions are part of the picture, so there is no separate caption track.
- `assets/img/liftboard-demo-poster.jpg` is the video's title screen, shown before it plays.
- Card 05 on the home page has a **Demo Video** link to the file in the liftboard repo.
- `styles/project.css`: `.project-figure` also styles a video. Stylesheet links raised from `?v=7` to
  `?v=8` on all eight pages. `README.md`: the LiftBoard row links the demo video.

**Where the AI misread me / what I adjusted:**
- Nothing yet.

# Andrew Narlock Portfolio

Personal portfolio of Andrew Narlock: <https://andrewnarlock.github.io/Portfolio/>

The home page opens on 3D "digital rain" drawn with WebGL (`scripts/matrix-rain.js`), followed by a carousel of project cards (the five course artifacts plus extra side projects), an About section and contact links. Each finished card links to a short write-up in `views/`.

Built with plain HTML, CSS and JavaScript, with no build step: open `index.html` in a browser to run it.

The site started as Artifact 1 for TCSS 490 (Autumn 2026), and the five project cards are that course's artifacts. See `NOTES.md` for the development log.

## Projects

| # | Project | Page | Status |
|---|---------|------|--------|
| 01 | Portfolio Website: this site | `views/artifact-1.html` | Done |
| 02 | Infection: a multiplayer tag game in the browser ([repo](https://github.com/AndrewNarlock/infection-game)) | `views/artifact-2.html` | Done |
| 03 | Deadline Widget: a Python desktop widget built with Claude ([repo](https://github.com/AndrewNarlock/deadline-widget)) | `views/artifact-3.html` | Done |
| 04 | Open Source Contribution: a group fix for pandas issue [#71819](https://github.com/pandas-dev/pandas/issues/71819) | `views/artifact-4.html` | Done (pull request link to come) |
| 05 | LiftBoard: a mobile app with per-gym lifting leaderboards ([repo](https://github.com/AndrewNarlock/liftboard), [demo video](https://andrewnarlock.github.io/Portfolio/views/artifact-5.html#demo)) | `views/artifact-5.html` | Finished (not yet on the Play Store or hosted; that needs paid accounts) |
| Extra 01 | Real Map Game: a Unity driving game set in Tacoma, built from OpenStreetMap data and lidar (side project, not a course artifact; [play it](https://realmapgame.pages.dev/)) | `views/extra-1.html` | Playable in the browser; map size limited by data |
| Extra 02 | Lead Finder: a Java desktop app that finds local businesses that need a website and exports them to a CSV (side project, not a course artifact; [repo](https://github.com/AndrewNarlock/Lead-Finder)) | `views/extra-2.html` | Done |

## Links to other sites

Links to other websites (GitHub, the hosted Real Map Game) open in a new tab. Give each one `target="_blank" rel="noopener"` and end it with `<span class="visually-hidden"> (opens in a new tab)</span>` so screen readers say so too. Links within this site, including the Live Site links back to it, open in the same tab.

## Changing a stylesheet

GitHub Pages lets browsers cache files for 10 minutes, so a visitor can get a new page with an old stylesheet. Every stylesheet link ends in a version number (`styles/home.css?v=8`). When a stylesheet changes, raise that number on every page (`index.html`, the `views/artifact-*.html` pages and the `views/extra-*.html` pages) so browsers fetch the new file.

## Versions

The original course version of the site (the blue AND-logo design) is kept on the `class-version` branch.

```
git switch class-version   # the original course version
git switch main            # back to the current site
```

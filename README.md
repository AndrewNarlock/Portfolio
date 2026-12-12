# Andrew Narlock Portfolio

Personal portfolio of Andrew Narlock: <https://andrewnarlock.github.io/Portfolio/>

The home page opens on 3D "digital rain" drawn with WebGL (`scripts/matrix-rain.js`), followed by a carousel of five project cards, an About section and contact links. Each finished card links to a short write-up in `views/`.

Built with plain HTML, CSS and JavaScript, with no build step: open `index.html` in a browser to run it.

The site started as Artifact 1 for TCSS 490 (Autumn 2026), and the five project cards are that course's artifacts. See `NOTES.md` for the development log.

## Projects

| # | Project | Page | Status |
|---|---------|------|--------|
| 01 | Portfolio Website: this site | `views/artifact-1.html` | Done |
| 02 | Infection: a multiplayer tag game in the browser ([repo](https://github.com/AndrewNarlock/infection-game)) | `views/artifact-2.html` | Done |
| 03 | Deadline Widget: a Python desktop widget built with Claude ([repo](https://github.com/AndrewNarlock/deadline-widget)) | `views/artifact-3.html` | Done |
| 04 | Open Source Contribution: a group fix for pandas issue [#71819](https://github.com/pandas-dev/pandas/issues/71819) | `views/artifact-4.html` | Done (pull request link to come) |
| 05 | LiftBoard: a mobile app with per-gym lifting leaderboards ([repo](https://github.com/AndrewNarlock/liftboard)) | `views/artifact-5.html` | Finished (not yet on the Play Store or hosted; that needs paid accounts) |

## Changing a stylesheet

GitHub Pages lets browsers cache files for 10 minutes, so a visitor can get a new page with an old stylesheet. Every stylesheet link ends in a version number (`styles/home.css?v=5`). When a stylesheet changes, raise that number on all six pages (`index.html` and the five `views/artifact-*.html` pages) so browsers fetch the new file.

## Versions

The original course version of the site (the blue AND-logo design) is kept on the `class-version` branch.

```
git switch class-version   # the original course version
git switch main            # back to the current site
```

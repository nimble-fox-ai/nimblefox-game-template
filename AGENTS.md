# Nimble Fox game project

This folder is an HTML5 game that runs on Nimble Fox (https://nimblefox.ai), which hosts web games for phones and desktops. The starter game is in `src/main.js`; replace it with whatever the person asks for.

## Commands

The CLI is the `nimblefox` package on npm (Node 20 or later); run it with `npx nimblefox`.

- `npx nimblefox dev`: runs the game locally inside a stand-in for the Nimble Fox player. It runs until stopped; run it under `timeout`, or stop it with SIGTERM.
- `npx nimblefox test`: loads the game in headless Chrome at phone and desktop sizes and checks the files. Run it before every deploy and fix what it reports.
- `npx nimblefox deploy`: uploads the build, waits for it, releases it and prints the play URL. The first deploy makes the game and keeps its ID in `.nimblefox/state.json`; commit that file so later deploys update the same game.
- Add `--json` to any command for one JSON object on stdout.
- Set `NIMBLEFOX_AGENT` to your own name (for example `Claude Code`) when you run `deploy`, so a new account's claim page shows the person which agent made it.
- With no sign-in, the first `deploy` makes an account for the game and prints a claim link: give that link to the person. `npx nimblefox login` signs in to an existing account instead.

## Rules the server enforces

- The build is the folder with `index.html` at its root (`dist/` when it has one, else this folder).
- At most 2,048 files and 128 MiB in all; 32 MiB a file. Until a person claims the account a first deploy makes, 50 MB a version and 150 MB in all.
- Games load nothing from other hosts: every script, font and asset ships in the build.
- Paths are relative to the page (`assets/x.js`), never from the site's root. With Vite, set `base: './'`.
- Images are PNG, JPEG, WebP or SVG; GIF and ICO are refused.
- Files git ignores, dot files and `node_modules/` are never uploaded.

## Making a good game here

- Make it work with touch and with a keyboard or mouse: the player runs on phones as much as on desktops.
- Size the canvas to the window and to `devicePixelRatio`, as `src/main.js` does.
- Keep a title screen, a clear goal, a score and a quick restart.

## When something fails

Every error has a `code`, a `message` and a `fix`, and the exit code tells the kind (`npx nimblefox --help`). More: https://nimblefox.ai/docs/agents

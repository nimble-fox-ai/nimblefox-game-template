# Nimble Fox game template

**Make a web game with your AI coding agent, then put it online with one command.**

![Ember Orbit, the starter game in this template](.github/screenshot.png)

This is a complete HTML5 game, *Ember Orbit* (tap to switch orbits, catch the sparks, dodge the rocks), with no build step and no dependencies: a starting point for whatever you want to build, from an evening's game to a massive one. It's set up so that Claude Code, Cursor, Codex or any other coding agent can turn it into *your* game and publish it on [Nimble Fox](https://nimblefox.ai), which hosts it with a play link and a QR code for phones.

```bash
npx nimblefox deploy
```

That's the whole deploy: it checks the files, uploads them and prints a link anyone can play. No account needed for the first one: the CLI makes one for you and gives you a link to claim it.

## Start

1. Click **Use this template** (top right), or:
   ```bash
   npx degit nimble-fox-ai/nimblefox-game-template my-game && cd my-game
   ```
2. Open the folder in your coding agent and ask it for a game, for example:
   > Turn this into a one-button cave flyer with procedurally generated tunnels, a combo meter and screen shake. Keep it playable on phones.
3. Try it and publish it:
   ```bash
   npx nimblefox dev      # play it locally, inside the same sandbox as the real player
   npx nimblefox test     # headless Chrome at phone and desktop sizes; catches errors before players do
   npx nimblefox deploy   # upload, release, get the play link
   ```

Run `npx nimblefox deploy` again whenever you change it: the same game gets a new version, and the link stays the same.

## With your agent

[`AGENTS.md`](AGENTS.md) tells any agent the rules the server enforces, and `CLAUDE.md` points Claude Code at it, so you can just say:

| Agent | Say |
| --- | --- |
| Claude Code | "Make this a top-down zombie survival game, test it, and deploy it to Nimble Fox." |
| Cursor | "Rewrite `src/main.js` into a match-3 with a 60-second timer, then run `npx nimblefox deploy`." |
| Codex | "Add a level select and three levels, run `npx nimblefox test`, fix what it reports, deploy." |
| ChatGPT or Claude (web) | Paste the single-file game it gives you into `index.html`, then run `npx nimblefox deploy` yourself. |

Agents can also use Nimble Fox's MCP server (`https://nimblefox.ai/mcp`, listed in the official MCP Registry as `ai.nimblefox/nimblefox`) and the [Claude Code plugin](https://github.com/nimble-fox-ai/nimble-fox-plugin). Full docs for agents: [nimblefox.ai/docs/agents](https://nimblefox.ai/docs/agents).

## What you get on Nimble Fox

- A play link and QR code that work on phones and desktops
- New versions under the same link, every time you deploy
- Every upload checked for crypto miners and phishing
- Multiplayer rooms and leaderboards when your game wants them ([docs](https://nimblefox.ai/docs/agents))
- Listing in Nimble Fox's Explore page, when you choose to make it public

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page; its `<title>` is the game's title unless `nimblefox.json` sets one |
| `src/main.js` | The whole game: about 230 lines of commented canvas code |
| `nimblefox.json` | The game's title, description and orientation |
| `AGENTS.md`, `CLAUDE.md` | Instructions for coding agents |

Using Vite, Phaser, Three.js or anything else that builds to a `dist/` folder works too: `deploy` uploads `dist/` when there is one. With Vite, set `base: './'`.

## License

MIT. Make anything you like with it.

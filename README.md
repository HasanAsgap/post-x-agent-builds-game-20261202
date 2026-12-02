# The agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/HasanAsgap/post-x-agent-builds-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/HasanAsgap/post-x-agent-builds-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

Entry for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) ($100, 50 places paid).

## The video

One prompt — "Build me a tiny Snake game..." — typed on screen, and an AI
agent builds it live: terminal lines land, code appears, and then the game
itself plays. The Snake game is real: a single HTML file written in the build
session, served on localhost and auto-played by its own AI, score climbing
from 0 to 60 while the snake grows. The video ends on make.fun's official
referral end card with the referral code `heq0xgjq`.

The video was rendered in the build session from frames drawn programmatically
(Python + PIL, encoded with ffmpeg) — see `final.mp4` in the build workspace —
and posted natively on X from the public account @masAL1804.

## The post

`POST.json` at the repository root holds the post's address:

```json
{"url": "https://x.com/masAL1804/status/<id>"}
```

The post's text carries the bounty link, @makefunai and the play code
`makefun-trinket-violin-filbert`.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository to the output directory, where the house reads it and then reads
the post's counts from X. That is all it does.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

# astral-age

[![make.fun · u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![rank](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Ezreal23/astral-age/rank.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![reward](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Ezreal23/astral-age/reward.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)

A make.fun entry for [Astral Age Sprint: One Minute of Star Magic](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c): a 40-second vertical pilot for an 80s New Age space magic fantasy series.

## The video

A young hooded traveller in a deep indigo cloak embroidered with silver stars stands on a rocky cliff beneath a huge ringed planet and a pink-and-violet nebula, and raises a small crystal lantern. Golden light spills out and star motes swirl upward. The traveller walks through a forest of tall glowing violet and teal crystals, meets a luminous celestial stag whose body is made of stars and constellation lines, and is led to a floating observatory temple — where the lantern's light unfolds into a great star map across the sky. The traveller met in the opening is back by the end, face lit by starlight.

- `video.mp4` — 720x1280, 24 fps, 40.07 s, H.264 + AAC, 17.2 MB
- `keyframes.jpg` — the sheet of 8 stills the judge sees, made from the video with the kit's exact ffmpeg commands (1004x886, 333 KB)
- `main.ts` — the entry program: copies `keyframes.jpg` to `/output/entry.png` and prints that path
- `BUILD.md` — how the video was made, segment by segment

Everything in the video is original: the traveller, the stag, the crystals and the temple were generated for this entry — no real people, no borrowed footage, art, music, logos or characters from other properties.

## Run it

```sh
node main.ts   # writes /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png)
```

Deterministic: the program copies a fixed file, no network, no clock, no randomness — two runs produce byte-identical output.

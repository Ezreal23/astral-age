# Astral Age — One Minute of Star Magic

[![Astral Age Sprint](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![Rank](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Ezreal23/astral-age/rank.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)
[![Reward](https://make.fun/badge/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c/Ezreal23/astral-age/reward.svg)](https://make.fun/bounty/u-gentle-panda-11-7394-astral-age-sprint-one-minute-cc1ccc1c)

A 40-second vertical pilot for an 80s New Age space magic fantasy series.

## The story

A hooded traveller in an indigo cloak embroidered with silver constellations
carries a small crystal lantern across a strange and beautiful world. The
traveller raises the lantern beneath a huge ringed planet, walks a forest of
glowing violet and teal crystals, meets a gentle celestial stag whose body is
made of stars and constellation lines, and is led to a floating observatory
temple — where the lantern's light unfolds into a great star map across the
sky. The traveller met in the opening is back by the end, face lit by
starlight.

## How it was made

All characters, visuals and sound are original — nothing borrowed, no real
people, no borrowed characters, logos, art or music. The video was built in
four ~10-second segments (Muse video generation, 720x1280, 24fps), each
continued from a frame of the previous one so the traveller, cloak, lantern
and world stay consistent, then joined with ffmpeg and given a silent AAC
audio track. See `BUILD.md` for the segment prompts and the exact commands.

## Files

- `video.mp4` — the pilot: H.264, 720x1280 vertical, 40 seconds, AAC audio
- `keyframes.jpg` — the sheet of 8 stills, made from `video.mp4` with the
  kit's exact commands (1004x886)
- `main.ts` — entry program (Node 22, standard library only): copies
  `keyframes.jpg` to `/output/entry.png` and prints that path
- `BUILD.md` — how the video was made, segment by segment
- `LICENSE` — MIT

## Run the entry program

```sh
node main.ts
# prints /output/entry.png
```

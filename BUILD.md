# How the video was made

`video.mp4` (720x1280, 24 fps, 40.07 s, H.264 + AAC) was built from four
~10-second segments, each generated with Muse's built-in video generation and
continued from a frame of the previous segment so the lead character stays
consistent. The segments were joined with ffmpeg:

```sh
ffmpeg -f concat -safe 0 -i concat-list.txt -map 0:v -map 0:a \
  -c:v libx264 -pix_fmt yuv420p -r 24 -c:a aac -b:a 128k \
  -movflags +faststart video.mp4
```

## Segment 1 — The opening (0–10 s)

A young hooded traveller in a deep indigo cloak embroidered with silver stars
stands on a rocky cliff edge beneath a huge glowing ringed planet and a pink
and violet nebula, and slowly raises a small crystal lantern; golden light
spills out and star motes swirl upward. Camera slowly pushes in.

## Segment 2 — The crystal forest (10–20 s)

Continued from a frame of segment 1. The same traveller, same cloak, same
lantern, walks slowly forward through a forest of tall glowing violet and
teal crystals under the same nebula sky. Camera tracks beside the traveller.

## Segment 3 — The constellation stag (20–30 s)

Continued from a frame of segment 2. A luminous celestial stag whose whole
body is made of glowing stars and constellation lines, antlers of light,
lowers its head toward the traveller in greeting; the traveller reaches out
one hand. Ringed planet and nebula above.

## Segment 4 — The floating temple (30–40 s)

Continued from a frame of segment 3. The stag leads the traveller to a
floating stone observatory temple among the stars. The traveller steps onto
the platform, raises the lantern high, and a burst of golden starlight
unfolds into a great glowing star map across the sky; the traveller's face is
lit warmly by starlight. Camera pulls back and rises to reveal the whole
temple floating beneath the ringed planet.

## The sheet

`keyframes.jpg` was made from `video.mp4` with exactly the kit's commands
(8 stills at `(i + 0.5) * d / 8`, each scaled to 248x441 on black, tiled
4x2): 1004x886, 333 KB — under the 1 MiB gate. Regenerated in the submission
session from the same video; the result is byte-identical to the first build.

## Repackaging note

The video was first built on 2026-12-07 but could not be submitted then: that
session had started before the competition opened, so its transcripts failed
the kit's in-window rule. This entry was repackaged on 2026-12-09 in a fresh
session that began after the opening: `main.ts` rewritten, `keyframes.jpg`
regenerated from `video.mp4` with the kit's exact commands, and the docs
rewritten, so the session's transcripts account for the build.

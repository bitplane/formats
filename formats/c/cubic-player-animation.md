---
id: cubic-player-animation
name: "Cubic Player animation (CPANI)"
also_known_as: ["Würfel animation"]
kinds: ["animation"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS", "Linux"]
developers: ["Niklas Beisert", "Tammo Hinrichs", "Felix Domke"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Cubic Player animation (CPANI)

Short films in 240 colours that the music player Cubic Player shows while it plays, such as a turning cube. "Würfel" is German for cube. The files have names such as `CPANI000.DAT`.

## How to recognise it

`CPANI` and the bytes `1A 00 00` at the start

## Versions and variants

Small films have 160 × 100 pixels. Large ones with 320 × 200 came with a later version of the program.

## What opens it

| Program | What it does |
|---|---|
| [Open Cubic Player](https://github.com/mywave82/opencubicplayer) (C) | shows the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the makers.

- [Open Cubic Player: `cpikube.c`](https://github.com/mywave82/opencubicplayer/blob/4fb20a7a3fa20b8514b0b26bba60716a53ff8a78/cpiface/cpikube.c), source of a reader

## Samples

None recorded yet.

## Original software

- [Cubic Player](https://www.cubic.org/player/)

## Related formats

None known.

## Technical specification

From the source of Open Cubic Player. Numbers have 2 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `CPANI`, `1A 00 00` |
| 8 | 32 | not read |
| 40 | 2 | number of pictures that are repeated (N) |
| 42 | 2 | number of pictures at the start that are shown once (S) |
| 44 | 2 | flags: 1 runs, 2 only changes are stored, 4 large film |
| 46 | 2 | not read |
| 48 | 2 | length of the list of times (T) |
| 50 | 2 | length of the palette (P), up to 720 |
| 52 | 2 × (S + N) | length of each picture |
| | T | how long each picture stays, 2 bytes each, in 1/100,000 of a second; only used for large films |
| | P | palette: red, green and blue for colour 16 and up |
| | | the pictures, first the S and then the N |

Small films show 25 pictures in a second. A small picture is shown with double width and height.

Pixels have one byte each, from left to right and from the top down. Colours below 16 aren't used in pictures, so these values are free for codes.

**Runs** (flag 1). A byte of 0 to 15 is a code: the next byte is repeated (code + 3) times. Any other byte is a pixel.

**Changes** (flag 2, before flag 1):

| Byte | Meaning |
|---|---|
| 0–14 | the next byte is repeated (code + 3) times; if it is 15, that many pixels stay as they were |
| 15 | one pixel stays as it was |
| 16–255 | a pixel |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the mark and the ending
- [Open Cubic Player: `cpikube.c`](https://github.com/mywave82/opencubicplayer/blob/4fb20a7a3fa20b8514b0b26bba60716a53ff8a78/cpiface/cpikube.c)

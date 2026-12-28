---
id: klondike-moon-vid
name: "VID film (Klondike Moon)"
also_known_as: ["Klondike Moon FMV"]
kinds: ["animation"]
extensions: ["vid"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["TerraForm Software"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# VID film (Klondike Moon)

Small films of the building game Klondike Moon (1997). The file is a palette, a whole picture, and then the pixels that change.

## How to recognise it

There is no signature. The file has at least 64,768 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/kmvid.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Klondike Moon](https://archive.org/details/msdos_Klondike_Moon_1997), DOS, 1997, runs in the browser; the disc is inside as `KlonMoon/CD/KMOON.iso`

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The picture has 320 × 200 pixels.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 768 | palette, red, green, blue up to 63 |
| 768 | 64,000 | first frame |
| 64,768 | | changes |

The changes are pieces of pixels. Each piece starts with its place in the picture (2 bytes, row × 320 + column) and goes on until its end mark:

| Bytes | Meaning |
|---|---|
| 0x00–0xFE | one pixel with this colour |
| 0xFF, c, n | n pixels with colour c, which isn't 0xFF |
| 0xFF, 0xFF | end of the piece |

Pieces of one frame come in rising order. There is no mark between frames: **a new frame starts where the place of a piece lies before the end of the last piece.**

The tool shows 10 frames in a second. The file has no value for it.

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- The sound of the game is said to be in files of its own, with the endings `.sfx` and `.seq`. They weren't looked into.

## Sources

- Date and maker: [Wikipedia: Klondike Moon](https://en.wikipedia.org/wiki/Klondike_Moon)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

---
id: eagle-eye-mysteries-fnt
name: "Eagle Eye Mysteries font (FNT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Stormfront Studios"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Eagle Eye Mysteries font (FNT)

The font of Eagle Eye Mysteries (1993), a detective game for children by Stormfront Studios, on DOS. The letters have one bit for a pixel, and each its own size.

## How to recognise it

There is no signature. The first two bytes are the number of letters, at most 256.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/eem/font.cpp)

## Samples

- [CD-ROM with Peter Pan](https://archive.org/details/eagle-eye-mysteries-peter-pan-cd): `FONT.FNT` and `TINY.FNT`
- [Eagle Eye Mysteries in London](https://archive.org/details/msdos_Eagle_Eye_Mysteries_in_London_1994): `eagle2/FONT.FNT`
- [CD-ROM with Scooter's Magic Castle](https://archive.org/details/SCOOTCD): `FONT.FNT` and `TINY.FNT`

## Original software

- [Eagle Eye Mysteries, with Peter Pan](https://archive.org/details/eagle-eye-mysteries-peter-pan-cd), the CD-ROM of 1994, for DOS
- [Eagle Eye Mysteries](https://archive.org/details/eagle-eye-mysteries), 1993, for DOS
- [Eagle Eye Mysteries in London](https://archive.org/details/msdos_Eagle_Eye_Mysteries_in_London_1994), 1994, for DOS
- [Eagle Eye Mysteries, with Scooter's Magic Castle](https://archive.org/details/SCOOTCD), the CD-ROM of 1994, for DOS

## Related formats

None known.

## Technical specification

The file starts with the number of letters in 2 bytes, low byte first. Then comes for each letter:

| Size | Meaning |
|---|---|
| 1 | height |
| 1 | width in pixels |
| 1 | size of the picture in bytes |
| | the picture |

The picture has one bit for a pixel, by rows from the top, highest bit left. A row is filled up to a whole byte.

The letters are not sorted by character code alone. Letters 0 to 0x3A are the characters from the space to `Z`, and 0x3B to 0x54 are `a` to `z`. The program knows this; the file doesn't say it. The height of the first letter is taken as the height of a line.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- The Macintosh version uses the system's own `FONT` resources instead.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Eagle_Eye_Mysteries>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/eem/font.cpp)

---
id: the-sims-sprite
name: "The Sims sprite"
also_known_as: ["SPR#", "SPR2"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr#", "spr2"]
mime_types: []
platforms: ["Windows"]
developers: ["Maxis"]
first_released: "2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# The Sims sprite

The pictures of furniture and other objects in the first The Sims game. They are not loose files: they sit as resources named `SPR#` and `SPR2` inside the game's `.iff` archives, one resource with several frames.

## How to recognise it

There is no fixed text at the start. The first number (4 bytes, little-endian) is a version: 502 to 505 for `SPR#`, 1000 for `SPR2`. The `.iff` archive around it starts with `IFF FILE 2.5:TYPE FOLLOWED BY SIZE`. The extensions `.spr#` and `.spr2` are the resource names, which Game Extractor uses when it unpacks them.

## Versions and variants

| Variant | Version number | What differs |
|---|---|---|
| `SPR#` | 502 to 505 | colours only |
| `SPR2` | 1000 | can also hold depth and transparency for each pixel |

What separates versions 502 to 505 from each other is not known. The reader treats them alike.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows all frames of both kinds; does not write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No document yet. [Game Extractor's source](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IFF_SPR.java) is the description used here; no other was looked for yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known. The `.iff` archive has only its name in common with the Amiga's IFF.

## Technical specification

All numbers are little-endian.

### Start of the resource

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | number of frames |
| 8 | 4 | number of the palette resource |
| 12 | 4 each | place of each frame, from the start of the resource |

The colours are in another resource of the same archive, of type `PALT`, with the number given at 8. It holds a version (4 bytes), the number of colours (4 bytes), 8 bytes of zero, then red, green and blue for each colour, one byte each.

### SPR# frame

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | zero |
| 4 | 2 | height |
| 6 | 2 | width |
| 8 | 2 | not known |
| 10 | | rows |

Each row starts with a code byte and a count byte.

- Code 9: this row and the ones after it, *count* rows in all, are transparent.
- Code 4: the row has pixels. *Count* is the length of the row in bytes, with these two bytes included.

A code 4 row is made of runs, each again a code byte and a count byte:

| Code | Meaning |
|---|---|
| 1 | *count* transparent pixels |
| 2 | *count* pixels of one colour: its palette number follows, then a byte of unknown meaning |
| 3 | *count* palette numbers follow, with one more byte if the count is odd |

What is left of the row after the last run is transparent.

### SPR2 frame

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | flags, meaning not known |
| 6 | 2 | zero |
| 8 | 2 | number of the palette again |
| 10 | 2 | palette number that counts as transparent |
| 12 | 2 | vertical place |
| 14 | 2 | horizontal place |
| 16 | | rows |

Rows and runs start with one 16-bit number: the top 3 bits are the code, the other 13 the count. Row code 4 means *count* transparent rows. Row code 0 means a row with pixels, and the count is its length in bytes with these two included. The runs are:

| Code | Each pixel holds |
|---|---|
| 1 | a depth byte, a palette number |
| 2 | a depth byte, a palette number, an alpha byte; one more byte at the end if the count is odd |
| 3 | nothing: *count* transparent pixels |
| 6 | a palette number; one more byte at the end if the count is odd |

Game Extractor skips the depth bytes.

## Open questions and notes

- The meaning of the flags in `SPR2`, and how the depth values are scaled, was not found.
- The reader accepts at most 50 frames. That is its own guess, not a known limit.

## Sources

- Date: [Wikipedia: The Sims](https://en.wikipedia.org/wiki/The_Sims_(video_game)) (4 February 2000, the game's release)
- [Game Extractor: `Viewer_IFF_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IFF_SPR.java)
- [Game Extractor: `Plugin_IFF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IFF.java), the archive

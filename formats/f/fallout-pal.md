---
id: fallout-pal
name: "Fallout palette (PAL)"
also_known_as: ["color.pal", "NEWC"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pal"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Interplay Productions"]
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
needs: ["date", "samples", "original software"]
---

# Fallout palette (PAL)

The palettes of Fallout (1997) and Fallout 2. Besides the 256 colours a file has a table that finds the nearest palette number for any colour, and sometimes ready-made tables for light and mixing.

## How to recognise it

There is no signature. A short file has 33,536 bytes (0x8300), a long one 229,636 (0x38304). A long one has the letters `CWEN` at 0x8300.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce) | new engine for the game, reads both sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FOnline development, PAL file format](https://fodev.net/files/fo2/pal.html): the layout, checked by its authors against the source of the engine

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Fallout FRM animation](../f/fallout-frm.md): the pictures that use these colours
- [Fallout AAF font](../f/fallout-aaf.md): the fonts of the game

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 768 | 256 colours: red, green, blue, one byte each, 0 to 63 |
| 768 | 32768 | palette number for each colour of 15 bits |
| 33536 | 4 | `CWEN`; may be missing with all that follows |
| 33540 | 65536 | table for light: palette number × 256 + strength |
| 99076 | 65536 | table for adding two colours: first × 256 + second |
| 164612 | 65536 | table for multiplying two colours, in the same order |

The place in the table of 15-bit colours is red × 1024 + green × 32 + blue, each from 0 to 31.

A colour with a part above 63 isn't used: the game takes black for it. Pictures treat the number 0 as see-through.

In the table for light the first 128 strengths make a colour darker, the other 128 lighter, up to white. If the tables are missing, the game works them out.

## Open questions and notes

- The mark is `NEWC` as a number with the low byte first, so the file has `CWEN`. The document warns that files with the letters the other way round seem to load, because the game then makes the tables itself.

## Sources

- Date: <https://en.wikipedia.org/wiki/Fallout_(video_game)>
- [FOnline development, PAL file format](https://fodev.net/files/fo2/pal.html)

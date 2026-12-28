---
id: horned-rat-bop
name: "Shadow of the Horned Rat sprite (.bop, .fol, .pal)"
also_known_as: ["BOP", "FOL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bop", "fol", "pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Mindscape"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Shadow of the Horned Rat sprite (.bop, .fol, .pal)

Sprites, portraits and backgrounds of the strategy game Warhammer: Shadow of the Horned Rat (1995). A set of pictures is spread over up to three files with the same name: `.fol` has the list of pictures, `.bop` the pixels and `.pal` the colours for sprites with 4 bits per pixel. The main palette is in `STANDARD.PAL`.

## How to recognise it

None of the files has a signature. In a normal `.fol` file the length is a multiple of 16 and the byte 0x40 stands at the end of every 16 bytes.

## Versions and variants

| Low half of the kind | Pixels |
|---|---|
| 1 | 8 bits per pixel, plain |
| 2 | 4 bits per pixel, plain |
| 4 | 4 bits per pixel, clear parts packed |

A few files left over from the development have older lists: 12 bytes for each picture (x, y, width and height with 2 bytes each, then the place) or 8 bytes (2 unknown, width and height with 1 byte each, then the place). Their pixels are plain with 8 bits.

## What opens it

| Program | What it does |
|---|---|
| [openHornedRat](https://github.com/pgrudzien12/openHornedRat) | a rebuild of the game with scripts that draw the sprites; its repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`), and about half of the commits are marked as written with one |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | tries to show the pictures, but the reader is switched off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [openHornedRat, `FORMATS.md`](https://github.com/pgrudzien12/openHornedRat/blob/a9d27b5905eb62755b63045111a047b10b08768e/FORMATS.md): all three files. Written with AI help, but the author says that the rules were checked against every picture of the game
- [Game Extractor, `Viewer_BOP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BOP.java): an older attempt with other rules

## Samples

None recorded yet.

## Original software

- [Warhammer: Shadow of the Horned Rat (Classic)](https://store.steampowered.com/app/4280870/Warhammer_Shadow_of_the_Horned_Rat_Classic/), sold on Steam since 13 April 2026; openHornedRat names it as one of the editions that it can use
- [the game for the PlayStation](https://archive.org/details/psx_warhmrat), 1996, American release; whether it has the same files is not known

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**`.fol`:** 16 bytes for each picture.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | a position; its meaning depends on the picture: for units the byte at 3 is the x of the anchor and the byte at 2 its row, counted from the bottom; for the mouths and eyes of portraits x and y with 2 bytes each |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | place of the pixels in the `.bop` file |
| 12 | 1 | low half: kind; high half: number of the colour map |
| 13 | 3 | meaning not known; the last byte is 0x40 |

**`.bop`:** no header, only the pixels. The top row comes first. With 4 bits per pixel the high half of a byte is the left pixel, and each row takes a whole number of bytes. The colour 0 is clear.

**Packing of kind 4:** the rows are joined to one line of bytes with two pixels each, and only zeros are packed:

| Bytes | Meaning |
|---|---|
| 0, then n (1 to 255) | n bytes of 0, so 2 × n clear pixels; they can run on into the next row |
| 0, 0 | end of the picture |
| any other byte | two pixels as they are |

**`.pal` with colours:** 4 bytes for each colour: its number, red, green, blue. `STANDARD.PAL` has the numbers 10 to 245, because Windows keeps the first and last ten for itself.

**`.pal` with colour maps:** one or more maps of 512 bytes. A map has 2 bytes for each of the 256 values of a byte with two pixels: the colour number for the left pixel and the one for the right.

The number of the map in the `.fol` file has only 4 bits. The pictures stand in the order of their maps, so whenever the number gets smaller than that of the picture before, 16 more must be added from there on.

## Open questions and notes

- Game Extractor takes the 512 bytes for 256 colours with 5 bits for each part, and the packed data for pairs of a clear run and a coloured run. openHornedRat describes the same idea as an earlier mistake of its own.
- The bytes 13 and 14 of a list entry are 2 and 4 for sprites, 4 and 0 for portraits, and 2 and 0 for moving floor tiles.

## Sources

- <https://en.wikipedia.org/wiki/Warhammer:_Shadow_of_the_Horned_Rat>
- [openHornedRat, `FORMATS.md`](https://github.com/pgrudzien12/openHornedRat/blob/a9d27b5905eb62755b63045111a047b10b08768e/FORMATS.md)
- [Game Extractor, `Viewer_BOP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BOP.java)

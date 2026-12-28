---
id: vpx1-biing
name: "VPX1 video (BIING!)"
also_known_as: ["VPX1 video package", "reLINE VPX1"]
kinds: ["animation"]
extensions: ["vpx"]
mime_types: []
platforms: ["DOS"]
developers: ["reLINE"]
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
needs: ["date", "samples"]
---

# VPX1 video (BIING!)

Films of the game BIING!. The picture is divided into squares of 8 × 8 pixels. A square stays as it was, gets one colour, or is given in half the resolution. The name has nothing to do with the later codecs VP8 and VP9 by Google.

## How to recognise it

The file starts with the text `VPX1  video interflow packing exalter  video/audio codec` (56 letters, with two spaces after `VPX1` and after `exalter`). `HEAD` stands at offset 110.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/vpx1.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Biing! Sex, Intrigue and Scalpels](https://archive.org/details/msdos_Biing_Sex_Intrigue_and_Scalpels_1995), reLINE, 1995, DOS
- [Biing! Sex, Intrigen und Skalpelle](https://archive.org/details/biing-sex-intrigen-und-skalpelle), the German game, version 4, disc image

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 56 | the text above |
| 56 | 54 | unknown |
| 110 | 4 | `HEAD` |
| 114 | 6 | unknown |
| 120 | 2 | width, a multiple of 16 below 1024 |
| 122 | 2 | height, a multiple of 16 below 1024 |
| 124 | 2 | frames in a second |
| 126 | 2 | samples in a second |

From 128 on, blocks follow up to the end of the file. Each starts with a name of 4 letters:

| Block | Data |
|---|---|
| `COLS` | palette, 768 bytes without a size in front, red, green, blue up to 255 |
| `SOUN` | size (4 bytes) and samples of 8 bits without a sign, one channel |
| `CODE` | kinds of the squares, width × height / 128 bytes without a size in front |
| `VIDE` | size (4 bytes) and colours; with this block the frame is complete |

A `CODE` stands before each `VIDE`. Each byte of it holds the kinds of two squares, the left one in the upper half. The squares go from left to right and from top to bottom. The colours are taken from `VIDE` one after another:

| Kind | Square of 8 × 8 pixels |
|---|---|
| 0 | stays as it was |
| 1 | 16 colours, row by row, each for 2 × 2 pixels |
| 2 | 32 colours, each for two pixels side by side. First the rows 0, 2, 4 and 6 of the square, then the rows 1, 3, 5 and 7 |
| 4 | one colour for the whole square |

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Biing!](https://archive.org/details/msdos_Biing_Sex_Intrigue_and_Scalpels_1995), 1995, on archive.org
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

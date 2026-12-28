---
id: castles-2-byon
name: "BYON film (Castles II)"
also_known_as: ["BYON PIZZA"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Quicksilver Software"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the CD version of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension", "samples"]
---

# BYON film (Castles II)

Films in 64 shades of grey from the strategy game Castles II: Siege and Conquest. Frames are made of squares of 2 × 2 pixels that have one colour, four colours or stay as they were.

## How to recognise it

The file starts with the 10 letters `BYON PIZZA`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/byon.rs`

## Samples

None recorded yet.

## Original software

- [Castles II: Siege and Conquest](https://archive.org/details/Castles-II-Siege-and-Conquest) (CD, a version of 1997)
- [Demo](https://archive.org/details/CastlesIiSiegeConquest) (DOS, 1992). By its list it holds no file that is surely such a film.

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | `BYON PIZZA` |
| 10 | 2 | height, even, up to 200 |
| 12 | 2 | width, even, up to 320 |
| 14 | 2 | unknown |

From 16 on come the frames up to the end of the file. Each has the size of its data (2 bytes) and the data. The picture is made of squares of 2 × 2 pixels. They go from left to right and from top to bottom:

| Byte | Square |
|---|---|
| 0x00–0x3F | the byte is the top left pixel. Three more bytes follow: top right, bottom left, bottom right |
| 0x40–0x7F | all four pixels have the value byte − 0x40 |
| 0x80–0xFF | this square and the next byte − 0x80 squares stay as they were |

The pixels are shades of grey: 0 is white and 63 is black. The tool calculates (63 − value) × 65 / 16 for a range of 0 to 255, and shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Castles_II:_Siege_and_Conquest>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

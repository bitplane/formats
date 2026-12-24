---
id: argonaut-avs
name: "Argonaut AVS (Creature Shock)"
also_known_as: ["AVS"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["avs"]
mime_types: []
platforms: ["DOS"]
developers: ["Argonaut Games"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "official document"]
---

# Argonaut AVS (Creature Shock)

The films of the DOS game Creature Shock. All have the same size, 318 × 198 pixels. Each picture brings its own table of 256 small squares.

## How to recognise it

The letters `wW` and the bytes 0x10, 0 at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`avs.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/avs.c) and [`avs.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/avs.c): reader

## Samples

None recorded yet.

## Original software

- Creature Shock (1994)

## Related formats

- [Argonaut BRP](../a/argonaut-brp.md), a later format by the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | signature |
| 4 | 2 | width, 318 |
| 6 | 2 | height, 198 |
| 8 | 2 | bits of a pixel |
| 10 | 2 | pictures in a second |
| 12 | 4 | number of pictures |
| 16 | | pictures |

**Picture:** a number (2), 0 ends the film; size with these 4 bytes (2); blocks. A **block** has its second kind (1), kind (1), size with these 4 bytes (2), data.

| Kind | Data |
| --- | --- |
| 1 | pixels |
| 2 | sound, laid out as the blocks of a VOC file |
| 3 | palette: first colour (2), number (2), red, green, blue from 0 to 63 |
| 4 | data for the game |

**Pixels.** The second kind tells the size of the small squares:

| Second kind | Square | Meaning |
| --- | --- | --- |
| 0 | 3 × 3 | whole picture |
| 1 | 3 × 3 | changes |
| 2 | 2 × 2 | changes |
| 3 | 2 wide, 3 high | changes |

1. 256 squares, each with its pixels row by row, one byte each.
2. Only for changes: a bit for each square of the picture, 1 for a new one. Bits go from the highest one. Each row of squares starts with a new byte.
3. A byte for each new square, row by row: its number in the table.

Squares without a new one stay as they are.

## Open questions and notes

None recorded yet.

## Sources

- [`avs.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/avs.c)
- [`avs.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/avs.c)

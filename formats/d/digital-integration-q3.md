---
id: digital-integration-q3
name: "Q3 animation (Digital Integration)"
also_known_as: ["Hind animation"]
kinds: ["animation"]
extensions: ["q3"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Digital Integration"]
first_released: "<=1996"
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

# Q3 animation (Digital Integration)

Animations with 256 colours from the helicopter simulator Hind (1996) by Digital Integration. Frames are stored whole, as single changed pixels, or in blocks of 8 × 8 pixels.

## How to recognise it

The file starts with the letters `ANIM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/q3.rs`

## Samples

- [Hind.ISO](https://archive.org/details/hind_20220713): `ANIMS/AFCITY.Q3`, `AIRPORT.Q3`, `AMMO.Q3`, `APCHE.Q3` and others of August and September 1996 (not opened)

## Original software

- [Hind](https://archive.org/details/hind_20220713), 1996, for DOS and Windows
- [Hind](https://archive.org/details/Hind_Digital_Integration_Ltd._1996), another copy of the disc
- [Hind 1.0, German edition](https://archive.org/details/hind-v10-1997-digital-intergration-de-dos-windows-95), 1997, for DOS and Windows

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANIM` |
| 4 | 2 | number of frames |
| 6 | 2 | width, 320 at most |
| 8 | 2 | height, 200 at most |
| 10 | 2 | unknown |

**Frame:** a byte with flags, then the size of the data (4 bytes). If flag 0x20 is set, 4 more bytes give the size of the palette in bytes; if not, it is 768. The palette is the first part of the data and counts in its size. Colours are red, green and blue from 0 to 63.

The flags say how the rest of the data is stored:

- **0x01:** all pixels one after another, top row first
- **0x02:** a map with one bit for each pixel, top bit first, in width × height / 8 + 1 bytes. Then come the new pixels. A bit that is set takes the next one of them, and one that isn't set leaves the pixel as it was.
- **0x10** without 0x02: blocks of 8 × 8 pixels, see below
- none of these: the frame is the same as the one before

**Blocks** go from left to right and from top to bottom. Each begins with a byte:

| Value | What follows |
|---|---|
| 0 | one colour for the whole block |
| 1 | 2 colours, then 1 byte for each row with 1 bit for a pixel |
| 2 | 4 colours, then 2 bytes for each row with 2 bits for a pixel |
| 3 | 8 colours, then 3 bytes for each row with 3 bits for a pixel |
| 4 | 16 colours, then 4 bytes for each row with 4 bits for a pixel |
| 5 | nothing: the block doesn't change |
| 6 | a byte with one bit for each row (lowest bit for the top row). For each bit that is set a byte with one bit for each column (lowest bit at the left). Then one colour for each pixel that these bytes mark |
| 7 | 8 bytes, one for each row, with one bit for each column (lowest bit at the left), then one colour for each marked pixel |

In 1 to 4 the lowest bits of a row belong to the pixel at the left, and the low byte comes first.

## Open questions and notes

- The reader takes the palette only from frames with flag 0x01. In the other two kinds it steps over the bytes of the palette without using them.
- It shows 12.5 frames a second. The file has no field for the speed that the reader knows of.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Hind_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

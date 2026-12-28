---
id: nightlong-fmv
name: "FMV film (Nightlong, Amiga)"
also_known_as: ["Nightlong FMV2"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Trecision", "ClickBOOM"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the Amiga version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension", "samples", "original software"]
---

# FMV film (Nightlong, Amiga)

Films of the adventure game Nightlong: Union City Conspiracy in its version for the Amiga (2000). There is a small size with 320 × 180 pixels and a large one with twice as many rows and columns, whose frames are packed with PowerPacker.

## How to recognise it

There is no signature. The file starts with the number of frames and the size of each. In the large form each frame starts with `PP20`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both. The user has to choose between `nl-fmv` and `nl-fmv2` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/nl_fmv.rs`: a reader of both

## Samples

None recorded yet.

## Original software

The Amiga version, made by ClickBOOM, was not found; archive.org was searched on 28 December 2026. It has the Windows version, whose films may be of another kind:

- [Nightlong: Union City Conspiracy](https://archive.org/details/DreamCatcher_Nightlong_Win95_1998_Eng), Windows, 1998, English
- [Nightlong: Union City Conspiracy](https://archive.org/details/nightlong-union-city-conspiracy-german-pc), Windows, 1998, German

## Related formats

None known.

## Technical specification

The number of frames (4 bytes) and the size of each frame (4 bytes each) have the low byte first. The frames follow one another.

**Unpacked frame:**

1. If the first byte is 0x80, a palette follows: number of colours − 1 (1 byte), then red, green, blue up to 31, from colour 0 on.
2. If the next byte is 0x20, the picture stays as it was, and the frame is over.
3. Otherwise steps follow up to the end of the data. The picture is made of tiles from left to right and from top to bottom. A tile has 4 × 4 pixels in the small form and 8 × 8 in the large one.

| Byte | Meaning |
|---|---|
| 0x00 | this tile stays as it was |
| 0x21, n | go down and to the first column. n is a multiple of 8. In the large form it is the number of rows of pixels, in the small one twice that number |
| 0x42 | all pixels of the tile follow, row by row |
| 0x43 | the four quarters follow, top left, top right, bottom left, bottom right, each with a byte of its own, see below |

| Byte of a quarter | Small form, 2 × 2 pixels | Large form, 4 × 4 pixels |
|---|---|---|
| 0x42 | all 4 pixels follow | all 16 pixels follow, row by row |
| 0x00–0x0F | a pixel follows for each bit that is 1. The lowest bit is the top left pixel, then top right, bottom left, bottom right | the same with squares of 2 × 2 pixels; for each 1 four pixels follow, upper row first |

A pixel is a number in the palette that counts at this moment. A later palette doesn't change the pixels that are already on the screen.

**PowerPacker.** A frame of the large form is packed from its end:

| Place | Size | Meaning |
|---|---|---|
| start | 4 | `PP20` |
| 4 | 4 | numbers of bits o0 to o3 |
| 8 | | packed data |
| end − 4 | 3 | size after unpacking, high byte first |
| end − 1 | 1 | number of bits to skip first |

Bits are read from the last byte of the packed data back to the first, in each byte the lowest first. A number of several bits starts with its highest one. The data are written from the end of the frame to its start:

1. One bit. If it is 0, plain bytes come: their number is 1 plus numbers of 2 bits that are added up as long as they are 3 (the first one below 3 is the last). Each has 8 bits. If the frame is full after them, it is done.
2. Then comes a copy, without a bit in front. 2 bits k give the length k + 2. For k from 0 to 2 the distance has o<sub>k</sub> bits. For k = 3 one more bit follows: 0 means a distance of 7 bits, 1 one of o3 bits. After the distance come numbers of 3 bits that are added to the length, as long as they are 7.
3. The copy takes bytes that lie distance + 1 behind the place where it writes, towards the end of the frame. Then it goes on with 1.

The tool shows 10 frames in a second.

## Open questions and notes

- A sound belonging to these films isn't known to the reader.
- This rests on one tool. No search for a second reader was made.

## Sources

- Makers: [Wikipedia: Nightlong: Union City Conspiracy](https://en.wikipedia.org/wiki/Nightlong:_Union_City_Conspiracy)
- Date: <https://en.wikipedia.org/wiki/Nightlong:_Union_City_Conspiracy>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

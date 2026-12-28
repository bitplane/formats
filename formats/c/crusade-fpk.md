---
id: crusade-fpk
name: "FPK film (Crusade)"
also_known_as: []
kinds: ["animation"]
extensions: ["fpk"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "platform", "samples", "original software"]
---

# FPK film (Crusade)

Films with 256 colours and 320 × 200 pixels from the game Crusade. They lie in archives with the ending `.vdf`. A frame can cover only a part of the screen, and colour 0 is transparent.

## How to recognise it

The file starts with the 8 letters `FPK_V1.0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures. The film has to be taken out of the archive first |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fpk.rs`

## Samples

None recorded yet.

## Original software

The game was not found. Which game named Crusade is meant is not said; one web search and the items of the Internet Archive gave no answer.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first, if nothing else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `FPK_V1.0` |
| 8 | 2 | number of frames |
| 10 | 2 | time for each frame in 1/200 of a second, 1 to 60 |
| 12 | | frames until the end of the file |

**Frame:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags |
| 2 | 2 | place on the screen: row × 320 + column |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | size of the first list, the lengths |
| 10 | 2 | size of the second list, the colours |
| 12 | 765 | only with flag 4: colours 1 to 255, red, green, blue from 0 to 63 |
| | | first list, second list |

| Flag | Meaning |
|---|---|
| 0x01 | the second list is packed with LZSS |
| 0x02 | the first list is packed with LZSS |
| 0x04 | there is a palette |
| 0x10 | there is no picture and no list, the screen stays as it was |

**LZSS:** the unpacked size (2 bytes), then groups of one byte with 8 flags, lowest bit first, and 8 items. Flag 1: a plain byte. Flag 0: two bytes A and B. Copy (A and 15) + 3 bytes that begin B × 16 + (A >> 4) bytes back. The window has 4,096 bytes that are 0 at the start.

**Runs.** The first list mixes bits and bytes. Bits come in groups of 32 as a number of 4 bytes, highest bit first. A new group is read at the place reached in the list when a bit is needed and the old group is used up. Whole bytes are read from the same place. The bits give the length of a run:

| Bits | Length |
|---|---|
| 0 | 1 |
| 10 | from 4 bits, see below |
| 110 | 2 |
| 1110 | 3 |
| 1111 | 4. If the picture is already full, this is the end |

For `10`, a byte is read and its upper half + 4 is the length. The lower half + 4 is kept for the next `10`, which then reads no byte. If the length comes out as 4, another byte is read, and the length is this byte + 20.

Each run gets one byte from the second list as its colour. If that list has ended, the colour is 0. The runs fill width × height pixels, going on from one row to the next. Then the pixels are put on the screen, except those with colour 0.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

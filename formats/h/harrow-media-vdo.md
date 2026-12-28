---
id: harrow-media-vdo
name: "VDO video (Harrow Media)"
also_known_as: ["Artform", "Harro Media VDO"]
kinds: ["animation"]
extensions: ["vdo", "vd"]
mime_types: []
platforms: ["DOS"]
developers: ["Harrow Media"]
first_released: "<=1997"
date_basis: "sourced limit: the films on the disc of the game are dated January 1997, [archive.org](https://archive.org/details/MILOGAME)"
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

# VDO video (Harrow Media)

Films of the game The Fuel Run. Each frame changes one rectangle of the picture, which is packed row by row. There is no sound in the file.

## How to recognise it

The file starts with the letters `Artform` and a byte 0. The version, up to 3, follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/vdo.rs`: a reader

## Samples

- The disc of the game, linked below, has `CREDITS.VDO` (15,369,218 bytes), `FINAL.VDO` (27,644,775 bytes), `FREEZER.VDO` (7,004,401 bytes), `FUTURE1.VDO` (2,129,646 bytes), `FUTURE2.VDO` (4,532,968 bytes), `GAMEOVR.VDO` (687,535 bytes) and `INTRO.VDO` (10,746,777 bytes)

## Original software

- [The Fuel Run, disc](https://archive.org/details/MILOGAME): 1997, a game to advertise the drink Milo, disc image (102,019,072 bytes)
- [Milo: The Fuel Run](https://archive.org/details/msdos_Milo_the_Fuel_Run_1997): 1997, for DOS, ZIP file (46,242,850 bytes)

## Related formats

None known.

## Technical specification

Numbers have 2 bytes and the low byte first, unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `Artform`, 0 |
| 8 | 2 | version, up to 3 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | unknown |
| 16 | 768 | palette, red, green, blue up to 255 |

From 784 on, the frames follow up to the end of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | left column of the rectangle |
| 2 | 2 | top row |
| 4 | 2 | width of the rectangle |
| 6 | 2 | height |
| 8 | 4 | unknown |
| 12 | 4 | size of the data |
| 16 | | data |

If the size is 0, nothing changes. In version 3 the picture is filled with colour 0 before each frame that has data. In the other versions the old pixels stay.

**Data.** Each row of the rectangle, from the top, has the size of its data (2 bytes) and then steps:

| Byte | Meaning |
|---|---|
| 0x00–0x3F | byte pixels get the colour that follows |
| 0x40–0x7F | byte − 0x40 plain pixels follow |
| 0x80–0xBF | byte − 0x80 pixels stay as they are |
| 0xC0–0xFF | not used |

A row ends when it is full or when its data end. The tool shows 10 frames in a second. The file has no value for it that is known.

## Open questions and notes

- The tool also takes a frame as empty if its width or height is negative. But it reads both numbers without a sign, so this can't happen. It looks like a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [Disc of The Fuel Run](https://archive.org/details/MILOGAME)

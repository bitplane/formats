---
id: wing-nuts-video
name: "Video in the DAT files of Wing Nuts"
also_known_as: ["WinD", "Wing Nuts scenes"]
kinds: ["animation"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Rocket Science Games"]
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
needs: []
---

# Video in the DAT files of Wing Nuts

Scenes of the game Wing Nuts: Battle in the Sky. The files hold data for the course of the game with film frames between them. The frames are built like Cinepak with a palette: two tables of small tiles, and squares of 4 × 4 pixels made from one or four of them.

## How to recognise it

The file starts with the bytes 00 00 00 1C 08 00 00 01. The letters `WinD` stand at offset 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/wingnuts.rs`: a reader

## Samples

From the disc of the game:

- [`OPT3.DAT`](https://archive.org/download/wingnuts-softkey-96/WINGNUTS-SOFTKEY-96.ISO/OPT3.DAT) (1,073,152 bytes)
- [`OPT1.DAT`](https://archive.org/download/wingnuts-softkey-96/WINGNUTS-SOFTKEY-96.ISO/OPT1.DAT) (1,130,496 bytes)
- [`CRED.DAT`](https://archive.org/download/wingnuts-softkey-96/WINGNUTS-SOFTKEY-96.ISO/CRED.DAT) (2,881,536 bytes)
- [`FILM1.DAT`](https://archive.org/download/wingnuts-softkey-96/WINGNUTS-SOFTKEY-96.ISO/FILM1.DAT) (6,414,336 bytes)

## Original software

- [Wing Nuts: Battle in the Sky](https://archive.org/details/wingnuts-softkey-96), Rocket Science Games, SoftKey edition of 1996, disc image

## Related formats

None known.

## Technical specification

Numbers have the **high** byte first. The first 28 bytes are a head; apart from the signature nothing is known of it. Then parts follow:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the part with these 8 bytes |
| 4 | 4 | name. The second to fourth letters `vid` mark a frame |
| 8 | | data |

Other parts aren't known. The data of a frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | unknown |
| 8 | 1 | 0 for a frame with a palette, or 1 |
| 9 | 3 | size, counted from offset 8 |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | unknown, in Cinepak the number of strips |
| 18 | | parts of the frame |

Frames with less than 256 bytes of data have an unknown content; the picture stays. The picture has 288 × 168 pixels, and the tool shows 15 frames in a second.

Each part of the frame has a kind (1 byte), its size with these 4 bytes (3 bytes) and data:

| Kind | Data |
|---|---|
| 0x10, 0x11 | a strip |
| 0x40 | colours from number 0 on, red, green, blue up to 255 |

**Strip:** left column, top row, height, width (2 bytes each, height and width multiples of 4), then parts with a head of the same form:

| Kind | Data |
|---|---|
| 0x20 | large table: 256 tiles of 4 bytes |
| 0x21 | changes of the large table |
| 0x22 | small table: 256 tiles of 4 bytes |
| 0x23 | changes of the small table |
| 0x30 | squares, all new |
| 0x31 | squares, some new |

A tile has four pixels: top left, top right, bottom left, bottom right. The tables stay from strip to strip and from frame to frame.

*Changes of a table.* 32 bits, the highest first, for 32 tiles. For each 1 the four new bytes of this tile follow. Then come the next 32 bits, eight times in all.

*Squares* have 4 × 4 pixels and go from left to right and from top to bottom of the strip. Bits come from numbers of 4 bytes, the highest bit first. A number is read when the next bit is needed, so numbers and tiles stand mixed in one row of bytes.

- **Kind 0x30:** one bit. 0: the number of a tile from the **small** table (1 byte), each of its pixels is drawn as 2 × 2 pixels. 1: four numbers of tiles from the **large** table for the quarters top left, top right, bottom left, bottom right.
- **Kind 0x31:** first a bit that says whether the square is new. 0 leaves it as it was. After a 1 comes the bit of kind 0x30.

## Open questions and notes

- The order "left column, top row" but "height, width" in the head of a strip looks odd. If the strips always start at the left edge at the top, the difference can't be seen.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Wing_Nuts:_Battle_in_the_Sky>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

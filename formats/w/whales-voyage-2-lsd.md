---
id: whales-voyage-2-lsd
name: "LSD film (Whale's Voyage II)"
also_known_as: ["LSDF"]
kinds: ["animation"]
extensions: ["lsd"]
mime_types: []
platforms: ["DOS"]
developers: ["neo Software"]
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
needs: ["date"]
---

# LSD film (Whale's Voyage II)

Films with 256 colours from the game Whale's Voyage II. Each frame is a whole picture packed with runs, in a tree of blocks with names of four letters.

## How to recognise it

The file starts with the letters `LSDF`. `GLBL` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it, without the times of the frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/lsd.rs`: a reader

## Samples

The full game, linked first below, has both films in its folder `WV2/ANIMS`: `INTRO1.LSD` (31,843,574 bytes) and `OUTRO.LSD` (2,458,154 bytes).

## Original software

- [Whale's Voyage II](https://archive.org/details/msdos_Whales_Voyage_II_1995): 1995, the game for DOS
- [Whale's Voyage 2, for MiSTer](https://archive.org/details/whales-voyage-2-0mz): the same game, made ready for a rebuilt PC

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A block has a name (4 letters), its size with these 8 bytes (4 bytes) and data.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LSDF` |
| 4 | 4 | size of the file |
| 8 | 4 | `GLBL` |
| 12 | 4 | 0x78, size of this block |
| 16 | 2 | unknown |
| 18 | 2 | number of frames |
| 20 | 2 | width, up to 320 |
| 22 | 2 | height, up to 200 |
| 24 | 2 | bits of a pixel, 8 |
| 26 | 4 | offset of a table of times |
| 30 | 98 | unknown |

From 128 on come the blocks `FRAM`, one for each frame. A block `TIME` ends the film. `FRAM` holds the time of the frame (2 bytes, unit unknown) and more blocks:

| Block | Data |
|---|---|
| `PALI` | colours from number 0 on, red, green, blue up to 63 |
| `PICT` | 2 unknown bytes and the packed picture |

**Picture.** It is packed from the top left on, over the ends of rows:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | byte + 1 plain pixels follow |
| 0x80–0xFF | 257 − byte pixels get the colour that follows |

The tool shows 10 frames in a second.

## Open questions and notes

- The tool stops at `TIME` and doesn't read the table of times.
- This rests on one reader. No search for a second one was made.

## Sources

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- Date and maker: [Whale's Voyage II on archive.org](https://archive.org/details/msdos_Whales_Voyage_II_1995)

---
id: fable-imx
name: "IMX video (Fable)"
also_known_as: ["IMAX video"]
kinds: ["animation"]
extensions: ["imx"]
mime_types: []
platforms: ["DOS"]
developers: ["Simbiosis Interactive"]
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
needs: ["date", "samples"]
---

# IMX video (Fable)

Films of the adventure game Fable (1996). They have 256 colours and are packed with runs, skips and copies from a store of pixels that came before.

## How to recognise it

The file starts with the letters `IMAX`. The bytes 02 01 stand at offset 10.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/imax.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Fable, USA](https://archive.org/details/Nova_Fable1996_USA): the full game, disc image

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The picture has 320 × 160 pixels.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IMAX` |
| 4 | 4 | number of frames |
| 8 | 2 | frames in a second |
| 10 | 2 | 0x102 |
| 12 | 2 | 0 |
| 14 | 4 | probably the size of the largest frame |
| 18 | 4 | probably a size for the buffer |

From 22 on come the parts up to the end of the file. Each has the size of its data (4 bytes), its kind (4 bytes) and the data:

| Kind | Data |
|---|---|
| 0xAA97 | picture |
| 0xAA98 | palette, 768 bytes, red, green, blue up to 63 |
| 0xAA99 | sound, 8 bits without a sign, one channel, 22,050 samples in a second |

**Picture.** It changes the last one from the top left on, until all pixels are done. The low 6 bits of a byte are n:

| Highest 2 bits | Meaning |
|---|---|
| 00 | n pixels stay as they were |
| 01, n isn't 0 | n plain pixels follow |
| 01, n is 0 | a place (2 bytes) and a length (1 byte): so many pixels are taken from the store at this place |
| 10 | n pixels get the colour that follows |
| 11 | 64 × n + the next byte pixels stay as they were |

**The store** has 32,768 bytes. All plain pixels are written into it one after another, from place 0 on, for the whole film. It is never emptied. If a group of plain pixels doesn't fit in at the end any more, it is left out. Pixels that come from runs or from the store aren't written into it.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Fable_(1996_video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

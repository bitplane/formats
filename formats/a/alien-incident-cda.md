---
id: alien-incident-cda
name: "CDA film (Alien Incident)"
also_known_as: ["CDA2", "CDAH"]
kinds: ["animation"]
extensions: ["cda"]
mime_types: []
platforms: ["DOS"]
developers: ["Housemarque"]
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

# CDA film (Alien Incident)

Films with 256 colours from the adventure game Alien Incident (1996). The frame is cut into fields of 32 × 40 pixels with four ways to store the changes, and everything is packed with LZSS.

## How to recognise it

The first four letters are `CDA2` or `CDAH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ai_cda.rs`

## Samples

- The [demo](https://archive.org/details/ALIEN_20180825): `Alien.cda` in `ALIEN.zip`, 12 May 1996 (not opened)

## Original software

- [Alien Incident, demo](https://archive.org/details/ALIEN_20180825), Housemarque, 1996, for DOS: it only shows the game
- [Alien Incident](https://archive.org/details/alien-incident.-7z), the full game, 1996, for DOS, packed for the MiSTer computer

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CDA2` or `CDAH` |
| 0x04 | 4 | number of frames |
| 0x08 | 2 | unknown |
| 0x0A | 2 | width, a multiple of 32, up to 320 |
| 0x0C | 2 | height, a multiple of 40, up to 200 |
| 0x0E | 2 | ticks in a second × 100 |
| 0x10 | 2 | samples in a second, or 0 |
| 0x12 | 2 | flags |

In a `CDAH` file the last three values aren't used: there are 70 ticks and 22050 samples in a second, and the flags are 0.

After the header come:

1. only if the film has 320 × 200 pixels and the lowest flag is set: a size (4 bytes) and a block of text for subtitles
2. only in `CDA2`: 4 bytes with a check sum for each frame
3. the size of each frame (4 bytes each)
4. the frames

**Frame.** It starts with a byte of flags. The parts follow in this order:

| Flag | Part |
|---|---|
| 0x02 | sound: number of bytes (2 bytes), then samples of 16 bits with a sign, one channel |
| 0x08 | one byte: for how many ticks this frame and those after it stay on the screen. 0 counts as 1 |
| 0x20 | fading: a step for red, green and blue (2 bytes each), a byte with the kind and a byte that isn't used |
| 0x10 | the picture is black, and nothing more follows |
| 0x04 | a picture |
| 0x01 | a palette of 768 bytes, colours up to 63 |

A picture has the number of steps for unpacking (4 bytes in `CDA2`, 2 bytes in `CDAH`) and packed data up to the end of the frame. A new palette is the start of the unpacked data if there is a picture. Without a picture it stands in the frame as it is.

**LZSS.** The window has 4096 bytes, all 0 at the start, and writing begins at 4078. A byte holds 8 flags, the lowest first. 1 is a plain byte. 0 is a copy of 2 bytes: the first byte is the lower part of the place in the window, the upper half of the second byte the upper part (× 256), and the lower half + 3 the length. A step is one flag.

**Unpacked picture.** After the palette, if there is one, comes half a byte for each field of 32 × 40 pixels, from left to right and from top to bottom. The upper half of a byte is the left field. Then the data of the fields:

| Kind | Data |
|---|---|
| 0 | 160 bytes with a bit for each pixel, then the colours of the pixels with a 1 |
| 1 | 40 bytes with a bit for each 2 × 2 pixels, then 4 colours for each 1 |
| 2 | 10 bytes with a bit for each 4 × 4 pixels, then 16 colours for each 1 |
| 3 | 1280 colours, row by row |
| others | the field stays as it was |

The highest bit of a byte comes first. Colours of a small square go row by row.

**Fading.** If the bit 2 of the kind is set, there is no fading. Otherwise the lowest bit tells the direction: 0 fades in, 1 fades out. A value that starts with 0x3F00 (in) or 0 (out) goes down or up by the step in each tick, separately for red, green and blue. What is shown is the colour minus the value / 64, but not less than 0. The tool says that its fading isn't fully right.

## Open questions and notes

- The reader's remark says that the game runs with 70 to 75 ticks in a second and shows a frame for 5 to 8 of them.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Alien_Incident>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

---
id: terminal-velocity-tvi
name: "TVI video (Terminal Velocity)"
also_known_as: []
kinds: ["animation"]
extensions: ["tvi"]
mime_types: []
platforms: ["DOS"]
developers: []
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
needs: ["samples"]
---

# TVI video (Terminal Velocity)

Films of the game Terminal Velocity. Only a band of 120 rows in the middle of the screen is used. The file has no palette. The colours stand in a file of their own.

## How to recognise it

There is no signature. The file starts with the number of frames and the offsets of the parts, all with 4 bytes and the low byte first. The first offset is at least 4 × number + 4, and the offsets rise.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound. For the right colours the file `vga.act` has to lie in the working folder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/tvi.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Terminal Velocity 1.2, shareware](https://archive.org/details/TerminalVelocity): with `STARTUP.POD` and `SHARE.POD`
- [Terminal Velocity](https://archive.org/details/msdos_Terminal_Velocity_1995): the full game, with `STARTUP.POD` and `CDROM.POD`

The films are not visible in the file lists; they are probably inside the `.POD` archives.
None of them was opened for this page.

## Related formats

- [Terminal Reality RAW texture](../t/terminal-reality-raw.md) describes other pictures of the same maker, with palettes in `.act` files.

## Technical specification

Numbers have 4 bytes and the low byte first.

1. number of frames
2. as many offsets in the file
3. at the first offset the parts start and follow without gaps

Each part has the size of its data (4 bytes) and the data. If the first byte of the data is 3, the rest is sound: 8 bits without a sign, one channel, 11,025 samples in a second. Otherwise it is a frame.

**Frame.** The screen has 320 × 200 pixels. Only the rows 40 to 159 are stored. The squares of 8 × 8 pixels go from left to right and from top to bottom, 600 in all. Each starts with a byte:

| Byte | Square |
|---|---|
| 0 | stays as it was |
| 1 | 64 pixels, row by row |
| 2 | packed, see below |
| 4 | 8 colours, then 3 bytes for each row |

*Packed* squares are filled row by row until they have 64 pixels. A byte below 0xFF is one pixel. After a byte 0xFF come a number and a colour: so many pixels get this colour. They can go on in the next row, but not in the next square.

*Eight colours.* Each of the 3 bytes has one bit for each pixel of the row, the left one in the highest bit. The first byte gives the lowest bit of the number of the colour, the second the next, the third the highest.

The tool shows 15 frames in a second. The file has no value for it that is known.

**Palette.** The game takes its colours from the file `vga.act` in the archive `startup.pod`: 768 bytes, red, green, blue up to 255. Without it the tool uses a table of its own for the first 240 colours.

## Open questions and notes

- The first number is called the number of frames in the tool, but it starts to count at 1 and so shows one frame less. If the parts with sound were counted too, it would be too high.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Terminal_Velocity_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

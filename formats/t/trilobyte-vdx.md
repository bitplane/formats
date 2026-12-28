---
id: trilobyte-vdx
name: "VDX video (The 7th Guest)"
also_known_as: ["Trilobyte VDX"]
kinds: ["animation"]
extensions: ["vdx", "gjd"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Trilobyte"]
first_released: "<=1993"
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

# VDX video (The 7th Guest)

The films and still pictures of The 7th Guest. The picture is made of tiles of 4 × 4 pixels, each with two colours and a pattern.

## How to recognise it

The file starts with the bytes 67 92.

## Versions and variants

| Second byte of a part | Meaning |
|---|---|
| another number | the usual form |
| 0x67 | an older form with other data for the tiles |

The game holds many films one after another in files with the ending `.gjd`.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the usual form |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM, `vdx.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/groovie/video/vdx.cpp): a reader
- [ScummVM, `lzss.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/groovie/lzss.cpp): the packing
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/vdx.rs`: a reader of both forms

## Samples

- [The 7th Guest](https://archive.org/details/The_7th_Guest_-_MSDOS_Eng), CD 1: 18 `.GJD` files in the folder `T7G`, such as [`P.GJD`](https://archive.org/download/The_7th_Guest_-_MSDOS_Eng/The_7Th_Guest_Cd1.iso/T7G%2FP.GJD) (11,897,552 bytes) and `INTRO.GJD` (30,611,047)

## Original software

- [The 7th Guest](https://archive.org/details/The_7th_Guest_-_MSDOS_Eng), Trilobyte, 1993, DOS, images of the 2 CDs
- [The 7th Guest 1.2](https://archive.org/details/7-th-guest-1), 1993, DOS, British release, images of the 2 CDs

## Related formats

[RoQ video (id Software, Trilobyte)](../i/id-roq.md): the format of the next game.

## Technical specification

Numbers have the low byte first. After the bytes 67 92 come 6 bytes that aren't known; the last two may be the number of frames in a second. The tool takes 15.

**Part:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind |
| 1 | 1 | unknown, 0x67 in the older form |
| 2 | 4 | size of the data |
| 6 | 1 | mask for the length |
| 7 | 1 | bits of the length b, 0 = not packed |
| 8 | | data |

| Kind | Meaning |
|---|---|
| 0x00 | the picture stays as it was |
| 0x20 | whole picture |
| 0x25 | changes |
| 0x80 | sound, 8 bits without a sign, 22,050 samples in a second, one channel |

**Packing.** The window has 2<sup>16 − b</sup> bytes of 0, and writing starts at place 0. A byte holds eight flags, the lowest first. 1 = a plain byte. 0 = a number of 2 bytes: its low b bits + 3 are the length, the others the distance back in the window. A number of 0 ends the data.

**Whole picture (0x20):** columns of tiles, rows of tiles, bits of a pixel, 8 (2 bytes each), 768 bytes of palette, red, green, blue up to 255. Then for each tile from left to right and from top to bottom: two colours c1 and c0 (1 byte each) and a pattern (2 bytes). The highest bit of the pattern is the top left pixel, and it goes on row by row. 1 = the first colour c1, 0 = c0.

**Changes (0x25).** A number of 2 bytes is the size of the palette data, 0 = none. They start with 16 numbers of 2 bytes, one bit for each colour, the highest first. For each bit that is 1 red, green and blue follow. Then come the steps for the tiles:

| Byte | Meaning |
|---|---|
| 0x00–0x5F | tile with a pattern from the table below. c1 and c0 follow |
| 0x60 | tile with 16 plain pixels |
| 0x61 | end of a row of tiles. It stands after **every** row |
| 0x62–0x6B | byte − 0x62 tiles stay as they were |
| 0x6C–0x75 | byte − 0x6B tiles are filled with the colour that follows |
| 0x76–0x7F | byte − 0x75 tiles are filled, and a colour for each follows |
| 0x80–0xFF | tile with a pattern. This byte is its low byte, the next one its high byte, then c1 and c0 |

Patterns 0 to 95, 16 in a row:

```
C800 EC80 FEC8 FFEC FFFE 3100 7310 F731 FF73 FFF7 6C80 36C8 136C 6310 C631 8C63
F000 FF00 FFF0 1111 3333 7777 6666 CCCC 0FF0 00FF FFCC 0076 FF33 0EE6 CCFF 6770
33FF 6EE0 4800 2480 1248 0024 0012 2100 4210 8421 0042 0084 F888 0044 0032 111F
22E0 4C00 888F 4470 2300 F111 0E22 00C4 F33F FCCF FF99 99FF 4444 2222 CCEE 7733
00F8 00F1 00BB 0CDD 0F0F 0F88 13F1 19B3 1F80 226F 27EC 3077 3267 37E4 38E3 3F90
44CF 4CD9 4C99 5555 603F 6077 6237 64C9 64CD 6CD9 70EF 0F00 00F0 0000 4444 2222
```

**Older form.** The parts aren't packed, and the bottom row of the picture comes first.

- *0x20:* columns and rows of tiles, 2 unknown bytes, palette, then **all** patterns (2 bytes each) and after them all pairs of colours.
- *0x21:* 2 unknown bytes, then 2 bits for each tile, eight tiles in a number of 2 bytes, the highest bits first. 0 = no change, 1 = two new colours follow, 2 = a new pattern, 3 = a new pattern and two new colours. What isn't given stays as it was for this tile. The data follow after all the bits.

## Open questions and notes

- The step 0x62 leaves out no tile in ScummVM and one tile in the NihAV tool.
- For puzzle pieces the game shows whole pictures with the colour 0xFF as clear. This isn't noted in the file but in the script.
- Between two films in a `.gjd` file the NihAV tool expects one or two bytes 0xFF.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_7th_Guest>
- [ScummVM, `vdx.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/groovie/video/vdx.cpp)
- [ScummVM, `lzss.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/groovie/lzss.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

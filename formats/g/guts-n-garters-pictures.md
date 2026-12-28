---
id: guts-n-garters-pictures
name: "Pictures and animations of Guts 'n' Garters"
also_known_as: []
kinds: ["raster", "animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Magic Canvas Entertainment"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extension", "samples"]
---

# Pictures and animations of Guts 'n' Garters

Picture, film and animation files of the game Guts 'n' Garters. All have 15-bit colour, plain or by way of a palette. There are two kinds, and they come packed in an installation archive.

## How to recognise it

There is no signature. The reader tells the two kinds of picture file apart by their first 4 bytes: a number above 0x100000 is the start of a palette, a smaller one a size.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the files into pictures or an AVI (`gg-15` and `gg-ani`) and unpacks the archive (`gg-archive`). It says itself that its guess isn't always right |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/gg.rs` and `src/input/archives/gg.rs`

## Samples

None recorded yet.

## Original software

Guts 'n' Garters in DNA Danger, DOS, 1997:

- [Disc in six languages](https://archive.org/details/guts-n-garters)
- [Image of the disc](https://archive.org/details/guts-n-garters-in-dna-danger)
- [Version that runs in the browser](https://archive.org/details/msdos_Guts_n_Garters_in_DNA_Danger_1997)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. Colours have 2 bytes: 5 bits red, green and blue, red highest.

**Pictures and films.** Frames follow each other to the end of the file. There is no header.

| Kind | Size | Frame |
|---|---|---|
| plain | 640 × 480 | packed size, packed data. It unpacks to 2 bytes for each pixel |
| with palette | 320 × 240 | 256 colours (512 bytes), packed size, packed data. It unpacks to 1 byte for each pixel |

**LZSS:** the window has 4,096 bytes, filled with 0, and writing starts at place 4,078. A byte holds 8 flags, lowest bit first. Flag 1: a plain byte. Flag 0: two bytes A and B. Copy (B and 15) + 3 bytes from place A + (B >> 4) × 256 of the window. The data can give fewer bytes than the picture needs. The rest is then left over from the frame before.

**Animations.** For a screen of 640 × 480 pixels:

1. number of series, 1 to 63
2. for each series its place in the file, divided by 4
3. at each of these places: the number 1, the number of frames, and for each frame an offset. The offset × 4 counts from the number of frames, 4 bytes after the start of the series
4. at each frame: 256 colours (512 bytes), the start position (4: row × 640 + column), the bytes FE 00, and the pixels

| Byte | Meaning |
|---|---|
| 0xFF | end of the frame |
| 0xFE | the next byte says how many pixels to skip |
| other | one pixel with this colour |

The skips lead from one row to the next, too. Each frame starts with an empty screen.

**Installation archive.** A `.cfi` file lists the files in the `.cfl` file of the same name. Each record has 268 bytes: name with its path (260), offset, size. At the offset stand the size of the data, the number of blocks (1 to 15), and for each block the unpacked size, the packed size and the data. If the packed size is negative, that many bytes are stored plainly, otherwise they are packed with the LZSS above.

Single packed files also exist:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x11111111 |
| 4 | 4 | 2, the way of packing |
| 8 | 4 | unknown |
| 12 | 4 | size of the whole file |
| 16 | 4 | 0x22222222 |
| 20 | 32 | name |
| 52 | 64 | path |
| 116 | 16 | unknown |
| 132 | | blocks: 0x33333333, packed size, unpacked size, 2, packed data |

## Open questions and notes

None recorded yet.

## Sources

- Date, maker, platform: [the game at archive.org](https://archive.org/details/guts-n-garters-in-dna-danger)
- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

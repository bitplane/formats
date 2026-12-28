---
id: yo-matias-mxv
name: "MXV video (Yo Matías)"
also_known_as: ["Yo-Matias MXV", "Archivo MXV"]
kinds: ["animation"]
extensions: ["mxv"]
mime_types: []
platforms: ["Windows"]
developers: ["Caiman"]
first_released: "<=1999"
date_basis: "sourced limit: `Logo.MXV` on the disc of Yo Matías: Fantasmas y Calabazas is dated 26 October 1999"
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

# MXV video (Yo Matías)

Films and music of the game Yo Matías. The frames are whole pictures, plain or packed with zlib or LZW, and all of them have an entry in a list. It has nothing to do with the MXV files of MAGIX or with the one by Microsoft.

## How to recognise it

The file starts with the text `Archivo MXV.` and the byte 1A.

## Versions and variants

| Bytes at offset 13 | Form |
|---|---|
| a number of frames | described here |
| `FHDR` | newer one with sound in Vorbis, not described |

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound of the older form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/yo_mxv.rs`: a reader

## Samples

- [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2): `yomatias2.iso`, folder `Videos`, 14 files, for example `Logo.MXV` and `Introduccion.MXV`. They were not opened

## Original software

- [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2) (2001, Windows), the disc of the game. It was not opened for this page.

## Related formats

- [MAGIX MXV](../m/magix-video-mxv.md): another film format with the same ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 13 | `Archivo MXV.`, 0x1A |
| 13 | 4 | number of frames n; 0 for a file with sound only |
| 17 | 2 | width |
| 19 | 2 | height |
| 21 | 1 | bits of a pixel: 8, 16 or 24 |
| 22 | 2 | frames in a second |
| 24 | 4 | number of sound blocks m |
| 28 | 2 | samples in a second |
| 30 | 1 | bits of a sample, 8 or 16 |
| 31 | 1 | channels, 1 or 2 |
| 32 | 1 | flags, unknown |
| 33 | 17 × n | list of frames |
| 33 + 17 × n | 4 × m | offsets of the sound blocks |

In a file without frames, width, height, bits and frames in a second are 0. In a file without sound the numbers for sound are 0.

**Entry of a frame:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset in the file |
| 4 | 4 | size of the data, without the palette |
| 8 | 4 | unknown |
| 12 | 4 | probably the time |
| 16 | 1 | flags |

| Flag | Meaning |
|---|---|
| 1 | a palette stands in front of the data: 768 bytes, red, green, blue up to 255. Only with 8 bits |
| 2 | the data are packed with zlib |
| 4 | the data are packed with LZW. If 2 is set too, it is zlib |

Unpacked there are the pixels, row by row from the top. With 16 bits the lowest 5 bits are red, the next 6 green, the highest 5 blue. With 24 bits the bytes are red, green, blue.

*LZW.* Codes are read from the highest bit of a byte down and start with 9 bits. The codes 0 to 255 are single bytes. There are no codes for clearing or for the end; the data end when no whole code is left. The first code gives a byte. After each further code a new entry is made, from 256 on: the string of the code before and the first byte of the present one. A code equal to the next free number stands for the string before with its own first byte added. The width grows to 10 bits when 511 is the next free number, to 11 bits at 1023 and to 12 bits at 2047, so one code earlier than the number needs it. When 4095 is the next free number, everything starts anew: 9 bits, an empty table, and the next code gives a byte.

**Sound block:** samples for one second, that is samples in a second × channels. 8 bits are without a sign, 16 bits with one.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2), date of `Videos/Logo.MXV`
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)

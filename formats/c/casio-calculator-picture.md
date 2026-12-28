---
id: casio-calculator-picture
name: "Casio calculator picture and animation (C2P, C2B, G3P, G4P)"
also_known_as: ["C2P", "C2B", "G3P", "G4P"]
kinds: ["raster", "animation"]
extensions: ["c2p", "c2b", "g3p", "g4p"]
mime_types: []
platforms: ["Casio calculators"]
developers: ["Casio"]
first_released: "<=2016"
date_basis: "sourced limit: the oldest program found that writes a C2P file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# Casio calculator picture and animation (C2P, C2B, G3P, G4P)

Pictures for the graphing calculators of Casio with a colour screen. A picture lies behind the curves that the calculator draws, so the file also has the settings of the graph window. C2P and C2B belong to the fx-CP400: a C2P file is one picture, a C2B file a series of them for the program Picture Plot. G3P and G4P are their relatives for the fx-CG models.

## How to recognise it

The first bytes are plain text with all bits inverted. C2P and C2B start with `BC BE AC B6 B0`, which is `CASIO`. At offset 8 come `9C CD 8F` (`c2p`) or `9C CD 9D` (`c2b`). G3P and G4P start with `USBPower` in the same way: `AA AC BD AF 90 88 9A 8D`.

At 0x20 stands a name that isn't inverted, see below.

## Versions and variants

| File | Name at 0x20 | Compressed data |
|---|---|---|
| C2P, C2B | `CC0100ColorCP` | plain |
| G3P, first kind | `CP`, then bytes 0 and 1 | scrambled |
| G3P, second kind | `CP0100Ly755` | plain |
| G4P | `CP0100Cy875` | plain |

The notes in img2calc know two more G3P and G4P files that no reader found here can unpack: pictures that the calculator takes of its own screen, and some that Casio supplies. Their compressed data starts in a different way.

## What opens it

| Program | What it does |
|---|---|
| [classpad-image](https://github.com/TAugustL/classpad-image) | turns C2P and C2B files into other pictures and back |
| [Kalkimg](https://github.com/the6p4c/Kalkimg) | writes C2P |
| [img2calc](https://github.com/TI-Planet/img2calc) | writes C2P, G3P and G4P |
| [OmniPlotter](https://github.com/danieletoniolo/OmniPlotter) | the same, made after img2calc |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- classpad-image: [reader and writer of C2P and C2B](https://github.com/TAugustL/classpad-image/blob/b6ab3c3699460eb10e1b5957b3696600b1c8255a/src/lib.rs)
- Kalkimg: [writer of C2P](https://github.com/the6p4c/Kalkimg/blob/224236f6977facf24ed6cc9bea7c6946724648a5/Kalkimg/C2PFile.cs)
- img2calc: [writer of all but C2B](https://github.com/TI-Planet/img2calc/blob/460b775be40a10404b9b14b25727873472b7aea2/index.html)
- OmniPlotter: [the same in Java](https://github.com/danieletoniolo/OmniPlotter/blob/8f7947f6f7992f2073b1894e58c924f012236904/src/main/java/com/github/omniplotter/engine/encoder/CasioPictureEncoder.java)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for ClassPad Manager and the maker's converter for pictures. Only [manuals](https://archive.org/details/manuallib-id-2629648) came up. The maker's site for schools refuses automated readers and was not opened.

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

**Header**

| Offset | Size | C2P | C2B | G3P, G4P |
|---|---|---|---|---|
| 0x00 | 32 | inverted text and size of the file, see below | the same | the same |
| 0x20 | 16 | name, filled up with 0 | the same | the same |
| 0x30 | 4 | size of the file less 0x20 | the same | the same |
| 0x34 | 4 | 9 | 0x92 | 1 in the first kind, otherwise 9 |
| 0x38 | 4 | size from 0xB8 to the end of the compressed data | 0 | as C2P |
| 0x3C | 4 | 0 | size from 0xB8 to the end of the compressed data | 0 |
| 0x44 | 4 | 0x17C, size of the settings | 0 | size of the settings |
| 0x48 | 4 | 0 | 0x17C | 0 |
| 0x54 | 4 | 0 | 0x2C, size of the last block | 0 |
| 0xB8 | 4 | `0100` | `0100` | bytes 0, 1, 0, 0 in the first kind, otherwise `0100` |
| 0xBC | 4 | size of the compressed data with the 4 bytes in front of it | size of all pictures, with 4 bytes in front of each | as C2P |
| 0xC0 | 4 | width | width | width |
| 0xC4 | 2 | height | height | height |
| 0xC6 | 2 | 16: 65536 colours; 3: 8 colours | 16 | as C2P |
| 0xC8 | | `00 FF` four times, `00 01 00 FF`, `FF FF FF FF` | the same, but the byte at 0xD3 is the number of pictures | `01 00 00 00` |
| | 4 | at 0xD8: size of the compressed data | at 0xD8: size of the first picture | at 0xCC: size of the compressed data |
| | | at 0xDC: compressed data | at 0xDC: first picture | at 0xD0: compressed data |

The offsets and sizes of the settings block come from what the programs write. All other bytes of the header are 0.

**The first 32 bytes.** In C2P and C2B 27 bytes are inverted: `CASIO`, three bytes 0, `c2p` or `c2b`, six bytes 0, then 1, 0, 0x10, 0, 1, 0, the size of the file (3 bytes) and a check byte. That is the lowest byte of 0x1D1 less the size, or of 0x1D0 less the size in C2B. In G3P and G4P 21 bytes are inverted: `USBPower}`, 0, 0x10, 0, 0x10, 0, a check byte, 1, the size of the file (4 bytes) and a second check byte. The two are the lowest byte of the size plus 0x41, and plus 0xB8. Two more check bytes stand at 0x1C and 0x1D, not inverted.

**Pixels.** The data is a zlib stream. It holds the rows from top to bottom, left to right. With 65536 colours a pixel has 2 bytes, high byte first: 5 bits red, 6 green, 5 blue. With 8 colours a byte holds two pixels, the left one in the high half. When the width is odd, the last pixel of a row shares its byte with the first of the next.

**Scrambled data.** In the first kind of G3P, each byte of the zlib stream is inverted and then rotated to the left by 3 bits. So the usual start `78 9C` becomes `3C 1B`.

**C2B.** The pictures follow each other, each with its size (4 bytes) in front. All have the same width and height. After the settings comes a last block with the name `PGTime`.

**Sizes.** classpad-image and Kalkimg write no picture larger than 310 × 401, the area for graphs on the fx-CP400. For the whole screen of this calculator, img2calc gives 320 × 528. Its G3P and G4P files are always 384 × 192.

## Open questions and notes

- Only classpad-image also reads. The other programs only write, so what the calculators accept beyond this isn't known from here.
- The settings are copied from existing files by all programs. The readme of classpad-image says that they set the size of the window and the place of the grid.
- G3P and G4P rest on img2calc alone, because OmniPlotter follows it.

## Sources

- Date: <https://github.com/the6p4c/Kalkimg/commit/583c7abfab2f3921d67b1bd4e968ff16992ff24e>
- [Readme of classpad-image](https://github.com/TAugustL/classpad-image/blob/b6ab3c3699460eb10e1b5957b3696600b1c8255a/README.md)
- [reader and writer of C2P and C2B](https://github.com/TAugustL/classpad-image/blob/b6ab3c3699460eb10e1b5957b3696600b1c8255a/src/lib.rs)
- [writer of C2P](https://github.com/the6p4c/Kalkimg/blob/224236f6977facf24ed6cc9bea7c6946724648a5/Kalkimg/C2PFile.cs)
- [writer of all but C2B](https://github.com/TI-Planet/img2calc/blob/460b775be40a10404b9b14b25727873472b7aea2/index.html)
- [the same in Java](https://github.com/danieletoniolo/OmniPlotter/blob/8f7947f6f7992f2073b1894e58c924f012236904/src/main/java/com/github/omniplotter/engine/encoder/CasioPictureEncoder.java)

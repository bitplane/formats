---
id: c64-commodore-grafix
name: "C64 Commodore Grafix"
also_known_as: ["CGFX"]
kinds: ["raster", "animation"]
extensions: ["cgx"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["OpCoders Inc."]
first_released: "2023"
date_basis: "sourced"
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

# C64 Commodore Grafix

A container for one or more pictures of the Commodore 64, made for C64 OS and stored as a RIFF file. The pictures can be a still, an animation, a panorama or views of an object from many sides.

## How to recognise it

The file starts with `RIFF`, with `CGFX` at offset 8. The extension is `.cgx`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| CGFX | the format told here, new in C64 OS 1.04 | [C64 OS weblog](https://www.c64os.com/post/imageformats) |
| `.cgh` | only the headers, as the tool CGFX Creator writes them; the frames are joined on afterwards | as above |
| 3D Koala | an earlier format of the same maker with 5 rows of 8 views in multicolour mode; its layout is not told | as above |

## What opens it

| Program | What it does |
|---|---|
| Image Viewer in C64 OS, from version 1.04 | shows it, moves through the frames and plays animations |
| RECOIL | decodes stills and sets of frames in multicolour mode, as one picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 OS weblog: Image File Formats](https://www.c64os.com/post/imageformats): the maker's description of the whole format
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCgx`

## Samples

- [C64 OS weblog](https://www.c64os.com/post/imageformats): six pictures by the maker (panoramas, animations and an object)

## Original software

- [C64 OS](https://www.c64os.com/store/) (OpCoders Inc.): sold by its maker, also as a download only
- [Image Viewer](https://www.c64os.com/c64os/imageviewer): the maker's page about the program that shows these files

## Related formats

- [KoalaPainter](../k/koalapainter.md): the layout that a frame in multicolour mode follows
- [C64 OS PETSCII picture (.pet)](../c/c64-os-petscii-image.md): the screenshots of the same system

## Technical specification

A RIFF file: a name of 4 letters, a size of 4 bytes with the low byte first, then the data. Inside `RIFF` and `CGFX` come `FRMT` and later `DATA`. `META` may stand before `DATA`. A part `SPRT` for sprites is planned, but not defined.

`META` has 128 bytes: four texts of 32 bytes for artist, source, year or release, and title. Each ends with a byte 0.

`FRMT` has 12 bytes:

| Offset | Meaning |
|---|---|
| 0 | rows of frames, 1 to 128 |
| 1 | columns of frames, 1 to 128 |
| 2 | row of the frame shown first |
| 3 | column of the frame shown first |
| 4 | number of frames, 1 to 255; rows × columns |
| 5 | time between two frames in tenths of a second; 0 for no animation |
| 6 | how many times the animation plays; 0 for without end |
| 7 | 0 still, 1 animation from the start again, 2 animation to and fro, 3 set of views that closes horizontally, 4 one that closes vertically, 5 one that doesn't close |
| 8 | height of a frame in squares of 8 × 8 pixels, 1 to 255 |
| 9 | width of a frame in squares, 1 to 255 |
| 10 | video mode |
| 11 | flags: bit 0 eight colour maps for each picture (FLI), bit 1 four of them, bit 2 frames in pairs that are shown in turn (interlaced), bit 3 the second of a pair is shifted 1 pixel to the right, bit 4 an own background for each line |

`DATA` holds the frames without gaps, all with the same size. Nothing is packed. A frame has these parts in this order; a part that the mode doesn't need is left out:

1. Bitmap: 8 bytes for each square, square by square (modes 3 and 4).
2. Character set: 2,048 bytes in modes 0 and 1, 512 bytes in mode 2.
3. Character map: 1 byte for each square. In modes 0 to 2 it is the number of the character, in modes 3 and 4 two colours. With flag bit 0 there are eight maps, with bit 1 four.
4. Colour map: 1 byte for each square, of which the low half counts (all modes but 3).
5. Border colour, 1 byte, in every mode.
6. Background colours, see the table. With flag bit 4 the first of them becomes a list with one for each line of pixels.

| Mode | Name | Background colours |
|---|---|---|
| 0 | characters | 1 |
| 1 | multicolour characters | 3 |
| 2 | characters with extended background | 4 |
| 3 | bitmap | 0 |
| 4 | multicolour bitmap | 1 |

A full screen of 25 × 40 squares in mode 4 has 8,000 + 1,000 + 1,000 + 1 + 1 = 10,002 bytes.

## Open questions and notes

- RECOIL only reads mode 4 without any flag, and refuses a file with a part other than `FRMT`, `META` and `DATA`.
- An interlaced file must have an even number of frames.

## Sources

- Date: [C64 OS weblog](https://www.c64os.com/post/imageformats) (version 1.04 came out in June 2023)
- [recoil: `recoil.fu` line 11643](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11643)
- [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 6.4.0, 30 October 2023)

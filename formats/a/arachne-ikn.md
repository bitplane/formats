---
id: arachne-ikn
name: "Arachne icon"
also_known_as: ["IKN"]
kinds: ["raster", "icon or cursor"]
extensions: ["ikn"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Arachne Labs"]
first_released: "<=1998"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Arachne icon

The icons of Arachne, a graphical web browser for DOS by Zdenek Harovnik and Michael Polak. The buttons of its screen are such files. There is a form for 16 colours and one for up to 256.

## How to recognise it

No signature. If the third byte is `FF`, it is the form for 256 colours: the first two bytes are the number of colours. Otherwise the file begins with 48 bytes of palette, each from 0 to 63 apart from a mark in the green values.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 16 colours | Fixed palette at the start, pixels as 4 bit planes | [putikonw.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/putikonw.c) |
| Up to 256 colours | Number of colours, then the palette, one byte per pixel | [putikonw.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/putikonw.c) |

## What opens it

| Program | What it does |
|---|---|
| [Arachne](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/putikonw.c) | the browser itself, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [putikonw.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/putikonw.c): the reading and drawing of the icons. The comments are mostly in Czech.
- [bitpix8.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/bitpix8.c): how the four bit planes become pixels.

## Samples

None recorded yet.

## Original software

- [Arachne](https://github.com/sraase/arachne-browser), the source of the DOS version.

## Related formats

- [Arachne screen picture (OBR)](../a/arachne-obr.md), the screen picture of the same program.

## Technical specification

All 16-bit numbers are low byte first.

**Form for 16 colours**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 48 | 16 colours, 3 bytes each |
| 48 | 2 | Width − 1 |
| 50 | 2 | Height − 1 |
| 52 | 2 | Mark of the first block |
| 54 | 2 | Length of the first block |
| 56 | | First block |

**Form for up to 256 colours**, with n colours

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | Number of colours, n |
| 2 | 1 | `FF` |
| 3 | 3 × n | Palette |
| 3 + 3n | 2 | Width − 1 |
| 5 + 3n | 2 | Height − 1 |
| 7 + 3n | 2 | Mark of the first block |
| 9 + 3n | 2 | Length of the first block |
| 11 + 3n | | First block |

**Palette.** Red, green and blue from 0 to 63, as the VGA chip takes them. The highest bit of a green value marks the transparent colour. The program takes the first colour marked this way and clears the bit.

**Blocks.** Mark (2 bytes), length (2 bytes), data. The program goes on with the next block while the mark is greater than 0; a mark of 0 ends the file. What the value of the mark means isn't said. A comment, itself with a question mark, takes the later blocks for further frames.

The data of the picture begins with its width (2) and height (2), this time without the − 1. The rows follow from the top:

- *Up to 256 colours:* one byte per pixel, with no padding.
- *16 colours:* each row is four bit planes of (width + 7) / 8 bytes. The plane for bit 3 of the colour number comes first, the one for bit 0 last. The highest bit of a byte is the left pixel.

Nothing is packed.

## Open questions and notes

- The source says that the icons were also used for a game named "universe", besides the browser. The oldest date in it is 2 February 1998.
- A search of public code found only copies of the same source file.

## Sources

- [putikonw.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/putikonw.c)
- [bitpix8.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/bitpix8.c)

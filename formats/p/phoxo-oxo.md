---
id: phoxo-oxo
name: "PhoXo picture (oXo)"
also_known_as: ["oXo"]
kinds: ["raster"]
extensions: ["oxo"]
mime_types: ["image/phoxo"]
platforms: ["Windows"]
developers: ["PhoXo"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# PhoXo picture (oXo)

Layered pictures of PhoXo, a paint program for Windows. Each layer is stored like a Windows bitmap, together with its name, its place and its opacity.

## How to recognise it

The first four bytes are the text `oXo` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [BGRABitmap](https://github.com/bgrabitmap/bgrabitmap) (Pascal library) | reads and writes the layers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bgraphoxo.pas](https://github.com/bgrabitmap/bgrabitmap/blob/9fcf69f23580f843689752fbcc85ab0720c9632b/bgrabitmap/bgraphoxo.pas), the reader and writer of the BGRABitmap library

## Samples

None recorded yet.

## Original software

- [PhoXo Classic](https://www.phoxo.com/Download.html) (Windows): the maker's page; version 8.4.0 in December 2026
- [PhoXo of 2019](https://archive.org/details/phoxowww.bramjfreee.com): `phoxo.exe` of 14 May 2019
- [PhoXo, source](https://github.com/atphoxo/PhoXo/tree/8a5f6b877fb48df6ab9c2a31fff9b52b238e5eeb): the author's repository

## Related formats

- [PSD](../p/psd.md): the layered format of Photoshop

## Technical specification

From BGRABitmap's source. No second reader was found. Numbers are little-endian, 32 bits.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `oXo` and a space |
| 4 | 4 | version. The reader takes only 1 |
| 8 | | blocks, to the end |

**A block:** 4 bytes kind, 4 bytes size of its data, the data.

| Kind | Data |
|---|---|
| 1 | size of the picture: width, height |
| 2 | a layer |
| 3 | a layer with text. BGRABitmap reads it like a layer |
| 4 | resolution in dots per inch: x, y |
| 5 | name of the layer read last, in UTF-16. The reader drops a first character with code 1 |
| 128 | name of the blend mode, in UTF-16. This is BGRABitmap's own addition |
| 255 | end, without data |

**A layer:**

| Size | Meaning |
|---|---|
| 4 | 1 when the layer is visible |
| 4 | called "limited" in the source, which doesn't explain it. BGRABitmap writes 0 |
| 4 | opacity in percent |
| 40 | header as in a Windows bitmap (BITMAPINFOHEADER) |
| 12 | masks for red, green and blue |
| | pixels |
| 8 | optional: place of the layer, x and y, with sign |

The reader takes only uncompressed pixels. The bottom row comes first, and each row is filled up to a multiple of 4 bytes. The colour depth is 8 bits (grey), 24 bits (blue, green, red) or 32 bits (blue, green, red, alpha). BGRABitmap always writes 32 bits; a note in its source says that 24 bits don't seem to be supported.

## Open questions and notes

- For 8-bit layers the reader goes on by three bytes per pixel. That looks like a mistake, so grey layers may come out wrong there.

## Sources

- Date: no source
- [bgraphoxo.pas](https://github.com/bgrabitmap/bgrabitmap/blob/9fcf69f23580f843689752fbcc85ab0720c9632b/bgrabitmap/bgraphoxo.pas)

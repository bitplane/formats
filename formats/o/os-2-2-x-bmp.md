---
id: os-2-2-x-bmp
name: "OS/2 2.x BMP (Huffman 1D, RLE24)"
also_known_as: []
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM"]
first_released: "1992"
date_basis: "sourced; the year of OS/2 2.0"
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

# OS/2 2.x BMP (Huffman 1D, RLE24)

The kind of [BMP](../b/bmp.md) that came with version 2 of OS/2, IBM's system for PCs. It has a longer header than the first OS/2 bitmaps, and two ways of packing that Windows does not have.

## How to recognise it

Begins with `BM`, like other BMP files. The size of the second header, at byte 14, is up to 64, and in full files it is 64.

## Versions and variants

| Compression value | In OS/2 2.x | Source |
|---|---|---|
| 0 | not packed | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/os2bmp/egff.htm) |
| 1, 2 | runs, for 8 and 4 bits per pixel, as in Windows | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/os2bmp/egff.htm) |
| 3 | Huffman 1D, for black and white | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/os2bmp/egff.htm) |
| 4 | runs, for 24 bits per pixel (RLE24) | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/os2bmp/egff.htm) |

In Windows files the values 3 and 4 mean something else.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes all kinds, also Huffman 1D and RLE24 |
| wuimg | recognises Huffman 1D but refuses it |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OS/2 Bitmap](https://www.fileformat.info/format/os2bmp/egff.htm), Encyclopedia of Graphics File Formats
- [Wikipedia: BMP file format](https://en.wikipedia.org/wiki/BMP_file_format)
- [PM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FOS2BMP%2FPM.TXT): IBM's description of bitmaps and metafiles, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [OS2_CODE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FOS2BMP%2FOS2_CODE.TXT): examples in C that read and write BMP files of Windows and OS/2, by James D. Murray, 1991, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the format in general
- [OS/2 bitmap array](../o/os-2-bitmap-array.md), [icon](../o/os-2-icon.md), [pointer](../o/os-2-pointer.md): files that use the same headers
- [CCITT Group 3](../c/ccitt-group-3.md): the fax method that is like Huffman 1D

## Technical specification

Numbers are little-endian. A file header of 14 bytes is followed by a header of up to 64 bytes with the size, the number of colours, the way of packing and the resolution. Then come the palette and the rows, from the bottom up.

RLE24 works like the other two run methods, but the repeated value is a whole pixel of three bytes.

## Open questions and notes

None recorded yet.

## Sources

- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 303
- [wuimg: `src/lib/dib.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/dib.c)
- Date: <https://en.wikipedia.org/wiki/BMP_file_format>
- <https://www.fileformat.info/format/os2bmp/egff.htm>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996

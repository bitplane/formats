---
id: acorn-ccir601
name: "CCIR 601 picture (Acorn, type &601)"
also_known_as: ["CCIR601"]
kinds: ["raster", "video"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: the date of a ChangeFSI list that has the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software"]
---

# CCIR 601 picture (Acorn, type &601)

One field of a digital television picture as plain samples, with RISC OS file type &601. CCIR 601 is the television standard whose sampling it follows.

## How to recognise it

Nothing in the file marks it. It has 414,720 bytes for PAL and 349,920 for NTSC.

## Versions and variants

| Television system | Size |
|---|---|
| PAL | 720 × 288 |
| NTSC | 720 × 243 |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): sizes and sampling
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): order and range of the samples

## Samples

None recorded yet.

## Original software

The program that wrote these files is not known. [ChangeFSI](https://4corn.co.uk/archive/acornftp/riscos/releases/changefsi.arc) by Acorn, for RISC OS, reads them.

## Related formats

- [Abekas YUV](../a/abekas-yuv.md): raw frames with the same sampling and both fields
- [YUV](../y/yuv.md): other raw files with brightness and colour

## Technical specification

The file has one field, which is every second line of the full picture, so a pixel is drawn half as wide as it is high. Samples are YUV 4:2:2 with 8 bits: every pixel has its own brightness, and two pixels share the two colour values. There is no header. The rows follow each other from the top, 1,440 bytes each, so the length of the file gives the height.

Four bytes hold two pixels, by ChangeFSI's source code:

| Byte | Holds |
|---|---|
| 0 | U (Cb) for both pixels |
| 1 | Y of the left pixel |
| 2 | V (Cr) for both pixels |
| 3 | Y of the right pixel |

Black is Y = 16 and white is Y = 235. U and V have 128 for "no colour".

## Open questions and notes

- Which program or card made these files isn't in the sources.

## Sources

- [ChangeFSI's list of formats](https://archive.org/download/cdrom-riscos-au-cd8/AU_CD8.iso/Boot/NewBoot/Utilities/310/%21ChangeFSI/FSIformats), dated 1 June 1993 on the disc: the date limit
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)

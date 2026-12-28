---
id: dvm-movie-still
name: "DVM movie still"
also_known_as: ["DVM Movie", "Magic Software DVM"]
kinds: ["raster"]
extensions: ["dvm"]
mime_types: []
platforms: ["DOS"]
developers: ["Magic Software"]
first_released: "<=1996"
date_basis: "sourced limit: the maker's description and programs are on a CD of 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dvm"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DVM movie still

DVM is a simple film format by Magic Software of Rotterdam. Each frame is a small picture of up to 256 colours, and the frames follow each other without being compared.

## How to recognise it

Extension `.dvm`. Files begin with `DVM` and a letter: `F`, `Q` or `V`.

## Versions and variants

| Kind | Difference | Source |
|---|---|---|
| 1.0, `DVMF` | full size, 320 by 200 | the maker's text |
| 1.0, `DVMQ` | quarter size, 160 by 100 | the maker's text |
| 2.0 and later, `DVMV` | a version byte and a flag byte | the maker's text |
| 3.0 | the number of colours can be chosen: 16 or 256 | the maker's text |
| 3.1 | text | the maker's text |
| 4.0 | also 2 and 4 colours, and one palette for the whole file | the maker's text |

wuimg gives the sizes as 320 by 240 and 160 by 120.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: every frame |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DVM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FDVMMOVIE%2FDVM.TXT): the maker's description of versions 1.0 to 4.0, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [DVMPALET.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FDVMMOVIE%2FDVMPALET.TXT) and [DVMPAL.BIN](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FDVMMOVIE%2FDVMPAL.BIN): the standard palette, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: dvm](https://sembiance.com/fileFormatSamples/image/dvm/)
- [WATER.DVM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FDVMMOVIE%2FWATER.DVM), [SINUS.DVM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FSINUS.DVM), [TRAFFIC.DVM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FTRAFFIC.DVM), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

The DVM Development Kit, free for everybody, for DOS, on the companion CD of the Encyclopedia of Graphics File Formats, 1996. The programs were not run:

- [DVME.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FDVME.TXT) and [CONTENTS.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FCONTENTS.TXT): texts of the kit
- [DVM2DVM.EXE](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FDVM2DVM.EXE): converter
- [SDA.EXE](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FSDA.EXE), [SDC.EXE](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FSDC.EXE), [SDP.EXE](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FDVMMOVIE%2FDEVKIT%2FSDP.EXE): viewers, with source

## Related formats

None recorded yet.

## Technical specification

Little-endian. From wuimg: `DVM` and the kind. Kind `V` then has a version byte and a flag byte: quarter or full screen, plain or packed, 1, 2, 4 or 8 bits per pixel, a palette for each frame or for the whole file, and whether there is text. Then the time per frame in milliseconds (2 bytes), the text if any, the palette if there is only one, and the frames. Palette values run from 0 to 63.

The flag byte, by the maker's text:

| Bit | Meaning |
|---|---|
| 7 | full or quarter size |
| 6 | packed |
| 5 | the file has its own palette |
| 4 and 2 | colours: 11 is 2, 01 is 4, 00 is 16, 10 is 256 |
| 3 | text, from version 3.1 on |
| 1 | one palette for the whole file, from version 4.0 on |

In the version byte the high four bits are the number before the point.

## Open questions and notes

None recorded yet.

## Sources

- Date and maker: [DVM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FDVMMOVIE%2FDVM.TXT)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- [wuimg: `src/lib/dvm.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/dvm.c)

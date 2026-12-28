---
id: fm-towns-mvb
name: "MVB film (FM Towns)"
also_known_as: []
kinds: ["video"]
extensions: ["mvb"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Fujitsu"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the manual of Ugoku Zansu"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fmTownsMVBVideo"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# MVB film (FM Towns)

A film without packing for the FM Towns, a computer by Fujitsu. Fujitsu's film editor LiveMovie V1.1 uses it for the pictures as they come from the video card.

## How to recognise it

The file starts with `BMAP` and the bytes 14 00 00 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |
| VDSYS by Hiroshi Toda (FM Towns), from V2.1 L10 on | records, plays and edits the films, and packs them to [V02](../f/fm-towns-v02.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/mvb.rs`: a reader
- [`MVBSLX.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FVDSYS%2FMVBSLX.C), source code of VDSYS by Hiroshi Toda: writes the head of the file

## Samples

- [dexvert samples: fmTownsMVBVideo](https://sembiance.com/fileFormatSamples/video/fmTownsMVBVideo/), 4 files

## Original software

- LiveMovie V1.1 by Fujitsu, sold separately. No copy was found
- VDSYS is a free program in the folder `T_OS/TOOL/UGOKU` of [FM Towns Free Software Collection 11](https://archive.org/details/fm-towns-free-software-collection-11): [`VDSYS.EXP`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FVDSYS.EXP). It was not opened

## Related formats

- [LiveMovie film](../f/fm-towns-livemovie-mve.md): the packed films of the same program
- [V02](../f/fm-towns-v02.md), [V00](../f/fm-towns-v00.md) and [MOV2](../f/fm-towns-mov2.md): other films of this computer

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BMAP` |
| 4 | 4 | 20, the size of the head |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | number of frames |
| 20 | 4 | time of a frame in thousandths of a second |
| 24 | | frames |

Each frame has width × height pixels of 2 bytes, the top row first. The lowest 5 bits are blue, the next 5 **red**, the next 5 **green**. This is the order of the computer's own memory.

## Open questions and notes

- EOFDEC and the source code of VDSYS agree on the head.

## Sources

- Date: [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-7/FM%20Towns%20Free%20Software%20Collection%207.iso/T_OS%2FUGOKU%2FUGOKU.DOC), manual of Ugoku Zansu V2.1 L10, November 1993, in Japanese: MVB is the file of unpacked pictures of LiveMovie V1.1
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)

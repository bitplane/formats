---
id: iff-yuvn
name: "IFF YUVN"
also_known_as: ["YUVN", "VLAB"]
kinds: ["raster"]
extensions: ["yuvn"]
mime_types: []
platforms: ["Amiga"]
developers: ["MacroSystem"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffYUVN"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# IFF YUVN

YUVN keeps pictures for television work on the Amiga. It stores brightness and colour apart, as TV systems do. It comes from MacroSystem in Germany, who made the VLab, a card that catches pictures from video.

## How to recognise it

An IFF file with `FORM` at the start and `YUVN` at offset 8. The VLab's own form has `VLAB` there. TrID's 3 files begin with `FROM`, not the usual `FORM`.

## Versions and variants

| At offset 8 | What it is |
|---|---|
| `YUVN` | the public form, with values as digital television has them |
| `VLAB` | the private form of the VLab, with the same chunks. Its values must be converted, which `vlab.library` does |

The mode in the header tells how much colour there is. See below.

## What opens it

| Program | What it does |
|---|---|
| dexvert | depth unclear |
| ShowYUVN (Amiga, source code) | shows both forms, except the modes 444 and 222 |
| yuvn.datatype (Amiga, closed) | lets Amiga programs read both forms, except the modes 444 and 222 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AmigaOS wiki: YUVN](https://wiki.amigaos.net/wiki/YUVN_IFF_YUV_Image_Data): the text `yuvn.doc` by MacroSystem, which describes the whole file
- [YUVN.datatype 43.0a](https://aminet.net/package/util/dtype/YUVNdt) at Aminet: `showyuvn_src/yuvn.h` and `main.c` in the package are a reader in C

## Samples

None recorded yet. There are none in the package of YUVN.datatype.

## Original software

- [YUVN.datatype 43.0a](https://aminet.net/package/util/dtype/YUVNdt) (1999) at Aminet, for the Amiga. The package has the source code of a viewer, a text about it, and `vlab.library` 10.0 (1996) of the VLab card

## Related formats

- [ILBM](../i/ilbm.md): the family

## Technical specification

From `yuvn.doc` in the AmigaOS wiki. The C source of ShowYUVN has the same header. Numbers are big-endian, as in every IFF file. The chunk `YCHD` comes first. It has 24 bytes:

| Offset | Bytes | What it is |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height |
| 4 | 2 | width of the page the picture was taken from |
| 6 | 2 | height of that page |
| 8 | 2 | place on the page, from the left |
| 10 | 2 | place on the page, from the top |
| 12 | 1 | shape of a pixel, width |
| 13 | 1 | shape of a pixel, height |
| 14 | 1 | packing: 0 is none, and no other is defined |
| 15 | 1 | flags: bit 0 is set for a full picture of two interlaced fields |
| 16 | 1 | mode |
| 17 | 1 | television system: 0 unknown, 1 PAL, 2 NTSC |
| 18 | 6 | zero |

| Mode | Name | Colour values in a row |
|---|---|---|
| 0 | 400 | none, a grey picture |
| 1 | 411 | a quarter of the width |
| 2 | 422 | half the width |
| 3 | 444 | the width |
| 8 | 200 | none, low resolution |
| 9 | 211 | half the width, low resolution |
| 10 | 222 | the width, low resolution |

Then come the chunks `DATY` (brightness), `DATU` and `DATV` (colour), in this order. A grey picture has only `DATY`. Each value is one byte. Brightness goes from 16 (black) to 235 (white), and colour from 16 to 240, where 128 is no colour. The rows follow each other from top to bottom with nothing between them, also in an interlaced picture.

## Open questions and notes

- A published chunk description exists, so this is a reader to write and not a puzzle
- How the values of the form `VLAB` differ isn't described. ShowYUVN leaves the conversion to `vlab.library`

## Sources

- Date: `yuvn.doc` of 18 April 1992, in the [AmigaOS wiki](https://wiki.amigaos.net/wiki/YUVN_IFF_YUV_Image_Data)
- [dexvert: `SUPPORTED.md`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md)
- [AmigaOS wiki: YUVN](https://wiki.amigaos.net/wiki/YUVN_IFF_YUV_Image_Data)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF YUVN bitmap)
- [YUVN.datatype 43.0a](https://aminet.net/package/util/dtype/YUVNdt)

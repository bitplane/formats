---
id: reqattack-image
name: "ReqAttack image"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga", "AROS"]
developers: ["Morgoth", "Jaca"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "documentation"]
---

# ReqAttack image

Pictures for ReqAttack, an Amiga program that gives a new look to the small windows in which programs ask a question.

## How to recognise it

`RAIM` at the start, by a TrID definition made from 10 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ReqAttack (Amiga, AROS) | the program itself |

## Documentation

- [TrID: `raim`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/raim.trid.xml): the first bytes
- [Source code of ReqAttack in AROS](https://github.com/aros-development-team/contrib/blob/ae57ac530e8995054da1a935f5e6918f8ab705c6/aminet/util/misc/reqattack/imageloader.c): how a file is loaded

## Samples

- The package of [ReqAttack](https://aminet.net/package/util/misc/ReqAttack) has pictures for logos and buttons with it

## Original software

- [ReqAttack](https://aminet.net/package/util/misc/ReqAttack) for AmigaOS 3.0, on Aminet since 12 October 2003

## Related formats

None known.

## Technical specification

No description was found. This is the header in the [source code of ReqAttack](https://github.com/aros-development-team/contrib/blob/ae57ac530e8995054da1a935f5e6918f8ab705c6/aminet/util/misc/reqattack/imageloader.h). Numbers have the high byte first.

| Offset | Size in bytes | Meaning |
|---|---|---|
| 0 | 4 | `RAIM` |
| 4 | 4 | length of the file |
| 8 | 2 | version |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | width of one frame |
| 16 | 2 | height of one frame |
| 18 | 2 | number of colours |
| 20 | 2 | number of frames |
| 22 | 2 | speed of the animation |
| 24 | 4 | flags: 1 no transparency, 2 animation runs to and fro, 4 packed, 8 one byte per pixel |
| 28 | 16 | reserved |
| 44 | 4 | place of the palette in the file |
| 48 | 4 | place of the picture in the file |

Without flag 8 each row is stored as bit planes, with the width rounded up to 16 pixels. Packed rows use [run lengths](https://github.com/aros-development-team/contrib/blob/ae57ac530e8995054da1a935f5e6918f8ab705c6/aminet/util/misc/reqattack/pack.c): a count of 0 to 127 is followed by one more byte than the count, and a negative count by one byte, which is repeated one time more than the count without its sign.

## Open questions and notes

- That the pictures in the package are of this kind was not tested.

## Sources

- Date: no source
- [TrID: `raim`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/raim.trid.xml)
- [imageloader.h](https://github.com/aros-development-team/contrib/blob/ae57ac530e8995054da1a935f5e6918f8ab705c6/aminet/util/misc/reqattack/imageloader.h) and [myimage.c](https://github.com/aros-development-team/contrib/blob/ae57ac530e8995054da1a935f5e6918f8ab705c6/aminet/util/misc/reqattack/myimage.c) of ReqAttack

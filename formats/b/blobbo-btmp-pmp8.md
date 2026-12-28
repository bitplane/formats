---
id: blobbo-btmp-pmp8
name: "Blobbo pictures (BTMP and PMP8)"
also_known_as: ["BTMP", "PMP8"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Glenn Andreas"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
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

# Blobbo pictures (BTMP and PMP8)

Pictures of the Macintosh game Blobbo, in black and white (`BTMP`) and in colour (`PMP8`). Each one is a bitmap record of the Macintosh drawing library QuickDraw, written out as it stood in memory, with the pixels right after it.

## How to recognise it

A resource of the type `BTMP` or `PMP8` in the resource fork of the game. There is no signature. In `PMP8` the highest bit of the 16-bit number at 4 is set, as in every QuickDraw record with colour.

## Versions and variants

| Resource type | Contents |
|---|---|
| `BTMP` | 1 bit per pixel, QuickDraw `BitMap` record |
| `PMP8` | colour, QuickDraw `PixMap` record |

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--BTMP` or `--PMP8` saves a picture, and `blobbo_render` draws the levels with the tiles of `PMP8` 128 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `Blobbo-BTMP-PMP8.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Blobbo-BTMP-PMP8.cc): both decoders

## Samples

None recorded yet.

## Original software

- [Blobbo](https://www.macintoshrepository.org/6199-blobbo), 1995, Classic Mac OS

## Related formats

- [PICT](../p/pict.md): the usual Macintosh picture, which also contains these records
- [MECC Imag picture sets](../m/mecc-imag.md), [Swamp Gas PPic pictures](../s/swampgas-ppic.md), [DinoPark Tycoon pictures (BMap, XMap, XBig)](../d/dinopark-tycoon-bmap-xmap-xbig.md): other games that store QuickDraw records

## Technical specification

Numbers have the high byte first.

**BTMP.** The record has 14 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | address of the pixels when the record was in memory. Meaningless in the file |
| 4 | 2 | bytes per row |
| 6 | 8 | rectangle: top, left, bottom, right, 16 bits each |

The pixels follow, row by row from the top. The highest bit of a byte is the leftmost pixel, and 1 is black.

**PMP8.** A `PixMap` record, then the pixels. The record starts like the one above, with the highest bit of the bytes per row set. Then come version, packing, resolution, pixel type and size and an address for the colour table, which is also meaningless in the file. The pixels are numbers in a colour table that the resource doesn't contain.

## Open questions and notes

- According to the README of resource_dasm, the game has no colour table and uses the [256-colour one of the System file](../m/mac-icon-resources.md).
- Two rebuilt versions, `ucosty/blobbo` and `deifemu/Blobbopy`, don't seem to read these resources, going by their lists of files.

## Sources

- Date: [Macintosh Repository: Blobbo](https://www.macintoshrepository.org/6199-blobbo), 1995. Also the maker
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource types, colour table, `blobbo_render`
- [resource_dasm, `Blobbo-BTMP-PMP8.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Blobbo-BTMP-PMP8.cc)

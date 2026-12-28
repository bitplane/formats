---
id: c64-zoomatic
name: "C64 Zoomatic"
also_known_as: []
kinds: ["raster"]
extensions: ["zom"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Olav Mørkrid"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# C64 Zoomatic

A packed picture for the Commodore 64 from the drawing program Zoomatic.

## How to recognise it

There is no signature. The extension is `.zom`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: multicolour bitmap packed from the end |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeZom`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout and the packing

## Samples

None recorded yet.

## Original software

- [Zoomatic](https://archive.org/details/d64_Zoomatic_19xx_Panoramic_Designs), Panoramic Designs, without a year, for the Commodore 64
- [Zoomatic 2](https://archive.org/details/Zoomatic_V2_19xx_Panoramic_Design), without a year

None of them was opened for this page.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the picture after unpacking

## Technical specification

The load address is `$6000`. The file is packed and is read from the end towards the start; the picture is written from its end as well. In the file a run is the byte to repeat, the count (0 means 256) and the mark, in this order. Other bytes stand for themselves. RECOIL takes the last byte of the file as the mark. The C64 format list says that the mark is always `03`.

Unpacked there are 10,001 bytes, with the layout of a [KoalaPainter](../k/koalapainter.md) picture without its load address:

| Place | Memory | Content |
|---|---|---|
| 0 | `$6000` | bitmap, 8,000 bytes |
| 8,000 | `$7F40` | screen memory, 1,000 bytes |
| 9,000 | `$8328` | colour memory, 1,000 bytes |
| 10,000 | `$8710` | background; the list has a question mark here |

The picture has 160 × 200 pixels with 2 bits each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 10851](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10851)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)

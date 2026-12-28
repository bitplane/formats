---
id: keroq-cbm
name: "KeroQ CBM picture"
also_known_as: ["CBM"]
kinds: ["raster"]
extensions: ["cbm"]
mime_types: []
platforms: ["Windows"]
developers: ["KeroQ"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# KeroQ CBM picture

A plain picture with 256 colours from the visual novel maker KeroQ. The palette is in a file of its own.

## How to recognise it

The file starts with `CBM` and a zero, and the number at offset 0x0C is the file length less 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; needs the palette file for the right colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KeroQ/ImageCBM.cs): header, and where the palette is looked for

## Samples

None recorded yet.

## Original software

No game is linked yet: archive.org and the old copies of the maker's site were searched for Nijuubako and Moekan, games by KeroQ, without finding them.

## Related formats

- [KeroQ KGD picture](../k/keroq-kgd.md), [KeroQ KGD1 picture](../k/keroq-kgd1.md): other formats of this maker

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `CBM`, 0 |
| 0x04 | width |
| 0x08 | height |
| 0x0C | length of the pixels |
| 0x10 | pixels, 1 byte each, the top row first |

**Palette file.** It has the ending `.pal` and holds 256 colours of blue, green, red, 3 bytes each. GARbro looks for these names in turn: the name of the picture; its first three letters; the name with `_2` or `_1` added. Without a palette it shows greys.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageCBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KeroQ/ImageCBM.cs)

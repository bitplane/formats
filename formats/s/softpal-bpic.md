---
id: softpal-bpic
name: "Softpal BPIC picture"
also_known_as: ["BPIC"]
kinds: ["raster"]
extensions: ["bpic"]
mime_types: []
platforms: ["Windows"]
developers: ["Softpal"]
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
needs: ["date", "samples", "documentation"]
---

# Softpal BPIC picture

A plain picture without packing, from the Japanese visual novel engine of Softpal, later named Amuse Craft.

## How to recognise it

The file starts with `BPIC`.

## Versions and variants

| Bytes per pixel | Contents |
|---|---|
| 1 | grey |
| 3 | 24-bit colours |
| 4 | 32-bit with alpha |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBPIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Softpal/ImageBPIC.cs)

## Samples

None recorded yet.

## Original software

- [Nanatsuiro Drops Pure!!](https://archive.org/details/nanatsuiro-drops-pure-japan-shokai-genteiban-ps2), PlayStation 2, Japan, a game of Softpal's brand Unison Shift for all ages. Whether it has the format is unproven

## Related formats

- [Softpal PGD picture](../s/softpal-pgd.md) and [Softpal PIC picture](../s/softpal-pic.md): packed pictures of the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `BPIC` |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 4 | bytes per pixel: 1, 3 or 4 |
| 0x10 | | pixels, the top row first |

The colours are in the order red, green, blue, and alpha is last.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBPIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Softpal/ImageBPIC.cs)

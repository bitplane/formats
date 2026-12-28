---
id: herb-grp
name: "Herb Soft GRP picture"
also_known_as: ["GRP"]
kinds: ["raster"]
extensions: ["grp"]
mime_types: []
platforms: ["Windows"]
developers: ["Herb Soft"]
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

# Herb Soft GRP picture

A picture packed with zlib from the visual novel maker Herb Soft. It has 256 colours, 15 bits per pixel, or full colour.

## How to recognise it

There is no signature. The first three numbers of 4 bytes are 8, 24 or 32 (hex 08, 18, 20), then 0, then 1.

## Versions and variants

| First number | Pixels |
|---|---|
| 08 hex | 8 bits with a palette |
| 18 hex | 16 bits |
| 20 hex | 24 bits |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Herb/ImageGRP.cs): header, palette and pixels

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for programs by Herb Soft, by title and by maker. The maker's site, herbsoft.net, is gone, and the web archive's list of it has no program.

## Related formats

- [BOM GRP picture](../b/bom-grp.md), [Cherry Soft GRP picture](../c/cherry-soft-grp.md), [Leaf GRP, C16 and MSK picture](../l/leaf-grp-c16.md), [NeXAS GRP picture](../n/nexas-grp.md): other formats with this ending

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | kind, see the table above |
| 0x04 | 0 |
| 0x08 | 1 |
| 0x0C | length of a row in bytes |
| 0x20 | width |
| 0x24 | height |
| 0x28 | 256 colours of red, green, blue and an unused byte |
| 0x428 | zlib stream with the pixels |

The bytes at 0x10 to 0x1F aren't known. The pixels are blue, green, red; 16 bits per pixel are 5 bits each with blue in the lowest ones. The top row comes first.

## Open questions and notes

- The first number looks like the bits per pixel, but GARbro reads 18 hex as 16 bits and 20 hex as 24.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Herb/ImageGRP.cs)

---
id: palette-pga
name: "Palette PGA picture"
also_known_as: ["SysAdv PGA"]
kinds: ["raster"]
extensions: ["pga"]
mime_types: []
platforms: ["Windows"]
developers: ["Palette"]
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

# Palette PGA picture

A [PNG](../p/png.md) file with a changed start, used in the visual novels of the Japanese maker Palette. arc_unpacker calls the engine SysAdv.

## How to recognise it

The file starts with `PGAPGAH` and the byte 0x0A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes it |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePGA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Palette/ImagePGA.cs)
- [arc_unpacker, `pga_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/sysadv/pga_image_decoder.cc)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org were searched for the known game, Moshimo Ashita ga Harenaraba. The web archive's list for palette-soft.com has no program.

## Related formats

- [PNG](../p/png.md): the real format

## Technical specification

To get the PNG file back, take off the first 11 bytes and put these 16 in front of the rest:

| Bytes | Meaning |
|---|---|
| 89 50 4E 47 0D 0A 1A 0A | signature of PNG |
| 00 00 00 0D 49 48 44 52 | length and name of the first block, `IHDR` |

The 11 bytes are made like this: the first five bytes of the PNG signature are left out, the other three are `PGA`, and the eight bytes after them, the length and the name of the first block, are combined with the letters `PGAECODE` with exclusive or. That gives `PGAH`, 0x0A, 0x07, 0x00, 0x17. Nothing after them is changed.

## Open questions and notes

- A PNG file always starts its first block in the same way, so the 11 bytes are the same in every file.

## Sources

- Date: no source
- [GARbro, `ImagePGA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Palette/ImagePGA.cs)
- [arc_unpacker, `pga_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/sysadv/pga_image_decoder.cc)

---
id: vnengine-zaw
name: "GEM/vnengine ZAW picture"
also_known_as: []
kinds: ["raster"]
extensions: ["zaw"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# GEM/vnengine ZAW picture

A picture with zlib packing for the visual novel engine that GARbro calls GEM/vnengine.

## How to recognise it

The file starts with `ZAW` and a zero byte. The CRC-32 of the header can be checked as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageZAW.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/VnEngine/ImageZAW.cs)

## Samples

None recorded yet.

## Original software

Not found. GARbro names the game Natsunone -Ring-. A search of the titles of archive.org for Natsunone found only an earlier game, [Natsunone -Overture-](https://archive.org/details/disk_natsunone_overture) of 2003. Whether it uses the same engine is not known.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ZAW` 00 |
| 0x04 | 4 | CRC-32 of the 64 bytes of the header, with this field as 0 |
| 0x08 | 4 | not known |
| 0x0C | 1 | kind of pixel, see below |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x18 | 4 | x |
| 0x1C | 4 | y |
| 0x40 | | zlib stream |

| Kind | Bytes of a pixel |
|---|---|
| 1 | red, green, blue |
| 2 | grey, alpha |
| 3 | red, green, blue, alpha |
| other | grey |

Numbers have the low byte first. The top row comes first, without filling. Alpha goes from 0 to 0x80, and 0x80 is solid.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageZAW.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/VnEngine/ImageZAW.cs)

---
id: chase-cold-case-cvt
name: "CVT texture (Chase: Cold Case Investigations)"
also_known_as: []
kinds: ["texture"]
extensions: ["cvt"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Arc System Works"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# CVT texture (Chase: Cold Case Investigations)

The textures of the detective game Chase: Cold Case Investigations on the Nintendo 3DS. One file is one picture with a name, compressed with ETC1 and an alpha block.

## How to recognise it

Begins with the letter `n` and a zero byte. That is weak, so look at the format number 0x1006 at offset 6 too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/ArcSystemWorks/plugin_arc_system_works/Images/Cvt.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Cvt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/ArcSystemWorks/plugin_arc_system_works/Images/Cvt.cs): the only reader found

## Samples

None recorded yet.

## Original software

No copy of the game was found. The items of the Internet Archive were searched by title and maker. In Japan it was sold only as a download for the Nintendo 3DS.

## Related formats

- [picaRg texture (Jake Hunter)](../a/arc-system-works-picarg.md): another texture in the same part of Kuriimu2

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `n` and zero |
| 0x02 | 2 | width |
| 0x04 | 2 | height |
| 0x06 | 2 | format: 0x1006 |
| 0x08 | 4 | not known |
| 0x0C | 32 | name |
| 0x2C | 8 | not known |
| 0x50 | | picture data |

The one format known is ETC1 with alpha: blocks of 4 × 4 pixels in 16 bytes, 8 bytes with 4 bits of alpha for each pixel and then 8 bytes of ETC1. The blocks are in the tile order of the console, four to a tile of 8 × 8.

## Open questions and notes

- What is between 0x34 and 0x50 isn't known. The reader jumps over it.

## Sources

- Date: <https://en.wikipedia.org/wiki/Chase:_Cold_Case_Investigations_-_Distant_Memories>
- [Kuriimu2, `Cvt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/ArcSystemWorks/plugin_arc_system_works/Images/Cvt.cs)

---
id: arc-system-works-picarg
name: "picaRg texture (Jake Hunter)"
also_known_as: ["LZB"]
kinds: ["texture"]
extensions: ["lzb"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Arc System Works"]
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
needs: ["date", "samples", "original software"]
---

# picaRg texture (Jake Hunter)

A texture from the Jake Hunter detective games by Arc System Works on the Nintendo 3DS. A short header is followed by one picture without compression.

## How to recognise it

Begins with the text `picaRg`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/ArcSystemWorks/plugin_arc_system_works/Images/PicaRg.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `PicaRg.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/ArcSystemWorks/plugin_arc_system_works/Images/PicaRg.cs): the only reader found

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Jake Hunter, also by its Japanese name, on the Nintendo 3DS. On the front page of the maker's site, arcsystemworks.jp, no download was seen.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the console
- [CVT texture (Chase: Cold Case Investigations)](../c/chase-cold-case-cvt.md): the texture of a detective game by another maker

## Technical specification

All numbers are two bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `picaRg` (6 bytes) |
| 0x06 | format: 0x1401 or 0x8034 |
| 0x08 | width |
| 0x0A | height |
| 0x0C | stored width |
| 0x0E | stored height |
| 0x10 | pixels |

The stored size is the next power of two. The picture sits at the bottom left of the stored area.

- 0x1401: 32 bits for a pixel. In the file the bytes are alpha, blue, green, red
- 0x8034: 16 bits for a pixel, low byte first: from the top 5 bits of red, 5 of green, 5 of blue, 1 of alpha

The two numbers are the ones OpenGL uses for the type of a pixel. The pixels are in the order of the console: tiles of 8 × 8 pixels, one row of tiles after the other. Inside a tile the place of a pixel is made by mixing the bits of x and y, with x in the lowest bit.

## Open questions and notes

- The name of the ending suggests a packed file, but the reader expects the plain header.

## Sources

- Date: no source
- [Kuriimu2, `PicaRg.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/ArcSystemWorks/plugin_arc_system_works/Images/PicaRg.cs)

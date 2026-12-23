---
id: lazpaint
name: "LazPaint"
also_known_as: ["LZP"]
kinds: ["raster"]
extensions: ["lzp"]
mime_types: []
platforms: []
developers: []
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: "LazPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# LazPaint

The layered picture file of LazPaint, a free painting program.

## How to recognise it

LZP files start with ASCII "`LazPaint`", followed by `0x00 0x00 0x00 0x00`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old files | not found | No header; just one compressed picture | [LZP format](https://wiki.freepascal.org/LazPaint_LZP_Format) |
| Current | not found | Header, small preview, finished picture, layers | [LZP format](https://wiki.freepascal.org/LazPaint_LZP_Format) |

## What opens it

| Program | What it does |
|---|---|
| LazPaint | reads and writes, layers included |

The finished picture is there so that other programs can show the file without reading layers.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lazarus and Free Pascal wiki: LazPaint LZP Format](http://wiki.freepascal.org/LazPaint_LZP_Format)

### More links

- [LazPaint SourceForge page](http://sourceforge.net/projects/lazpaint/)
- [LazPaint Facebook page](https://www.facebook.com/LazPaint)
- [LazPaint blog](http://lazpaint.blogspot.com/)
- [Lazarus and Free Pascal wiki: LazPaint](http://wiki.freepascal.org/LazPaint)
- [LazPaint](https://en.wikipedia.org/wiki/LazPaint)

## Samples

None recorded yet.

## Original software

- [LazPaint](https://lazpaint.github.io), free, for Windows, Mac and Linux. It writes the format.

## Related formats

- [PNG](../p/png.md): used for the preview

## Technical specification

From the project's own description. Little-endian, 32-bit numbers:

| Offset | Field |
|---|---|
| 0 | `LazPaint` and four zero bytes |
| 12 | header size, 48 or more |
| 16, 20 | width, height |
| 24 | number of layers |
| 28 | where the finished picture starts |
| 36 | compression: 1 "ZStream", 2 run lengths; add 256 if there is a PNG preview |
| 44 | where the layers start, or 0 |

The PNG preview comes right after the header. The layer block starts with `TBGRALayeredBitmap`. Each layer has a position, opacity, blend mode and its own picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LazPaint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LazPaint), CC0
- <https://github.com/bgrabitmap/lazpaint>
- <https://wiki.freepascal.org/LazPaint_LZP_Format>
- <https://github.com/bgrabitmap/lazpaint/blob/master/README.md>

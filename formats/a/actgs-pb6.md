---
id: actgs-pb6
name: "ACTGS PB6"
also_known_as: ["PB6"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["ActGS"]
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

# ACTGS PB6

A bitmap with a changed signature and packed pixels, from PlayStation 2 versions of games with the ACTGS engine. The files are called `.bmp` but no bitmap viewer reads them.

## How to recognise it

Starts with `PB6`. The rest of the header is laid out like that of a Windows bitmap.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePB6.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Actgs/ImagePB6.cs): the whole layout, with notes on how the game treats the palette.
- [Verviewer, `ACTRESS PB6.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/ACTRESS%20PB6.cs): the same layout. The project's own README says that GPT-5 wrote it in imitation of GARbro

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "ACTGS" and the names of three games with this engine. The address of the maker's site was not found.

## Related formats

- [BMP](../b/bmp.md): where the header comes from

## Technical specification

Little-endian. Only these fields are read:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `PB6` |
| 18 | 2 | width |
| 22 | 2 | height |
| 28 | 2 | bits a pixel: 8, 24 or 32 |
| 54 | 1,024 | palette, only with 8 bits |

The pixels follow at 54, or at 1,078 after a palette. Rows have no padding and the bottom row comes first.

- **8 bits:** plain bytes. Palette entries are blue, green, red and an unused byte. An entry that is all zero stands for a clear pixel.
- **24 bits:** packed; red, green, blue
- **32 bits:** packed; alpha, red, green, blue

**Packing:** a control byte, whose low 7 bits are a number of pixels. With the high bit set, one pixel follows and is repeated that often. Without it, that many plain pixels follow. Runs may cross from one row to the next.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePB6.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Actgs/ImagePB6.cs)
- [Verviewer, `ACTRESS PB6.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/ACTRESS%20PB6.cs)

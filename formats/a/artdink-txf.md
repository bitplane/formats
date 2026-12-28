---
id: artdink-txf
name: "Artdink TXF"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["txf"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Artdink"]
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

# Artdink TXF

A picture with 256 colours from PlayStation 2 games by Artdink. GARbro and Verviewer both call the part that describes the picture "glyph", so it probably holds letters.

## How to recognise it

No signature. The 4-byte number at offset 0x30 leads to the header of the picture, whose byte at 14 is 0x13 or 0x1B.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTXF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageTXF.cs)
- [Verviewer, `Artdink TXF.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20TXF.cs): the same layout. Its README says that GPT-5 wrote it in imitation of GARbro.

## Samples

None recorded yet.

## Original software

- [A-Train 6](https://archive.org/details/ps-2-c-00000-a-train-6-europe-ps-2-classic), Artdink, the European version for the PlayStation 2, packed for the PlayStation 3

Which games hold such files is not known to us, and whether this one holds files of the kind was not checked. On the front page of the maker's site, artdink.co.jp, no download was seen.

## Related formats

- [Artdink AGI](artdink-agi.md), [TEX](artdink-tex.md), [TAG](artdink-tag.md) and [FAC](artdink-fac.md)

## Technical specification

Little-endian. The number at 0x30 (4 bytes) is the place of a header:

| Offset in this header | Size | Meaning |
|---|---|---|
| 4 | 2 | a count that must not be 0 |
| 8 | 4 | place of the pixels, counted from this header |
| 14 | 1 | kind of pixel; 0x13 and 0x1B both mean 8 bits with palette |
| 0x18 | 2 | width |
| 0x1A | 2 | height |

Pixels are one byte each, top row first. The palette is the last 1,024 bytes of the file: 256 colours of red, green, blue and transparency (0 to 128, where 128 is solid). The entries 8 to 15 and 16 to 23 of every 32 have changed places.

## Open questions and notes

- What the count at 4 counts, and what stands before offset 0x30, isn't known.

## Sources

- Date: no source
- [GARbro, `ImageTXF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageTXF.cs)
- [Verviewer, `Artdink TXF.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20TXF.cs)

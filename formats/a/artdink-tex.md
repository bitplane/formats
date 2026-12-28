---
id: artdink-tex
name: "Artdink TEX"
also_known_as: []
kinds: ["raster"]
extensions: ["tex"]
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

# Artdink TEX

A picture made of one or more strips that lie one below the other, from PlayStation 2 games by Artdink. Each strip has its own kind of pixel.

## How to recognise it

Starts with `TEX` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTEX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageTEX.cs)
- [Verviewer, `Artdink TEX.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20TEX.cs): the same layout. Its README says that GPT-5 wrote it in imitation of GARbro.

## Samples

None recorded yet.

## Original software

- [A-Train 6](https://archive.org/details/ps-2-c-00000-a-train-6-europe-ps-2-classic), Artdink, the European version for the PlayStation 2, packed for the PlayStation 3

Which games hold such files is not known to us, and whether this one holds files of the kind was not checked. On the front page of the maker's site, artdink.co.jp, no download was seen.

## Related formats

- [Artdink AGI](artdink-agi.md), [TAG](artdink-tag.md), [FAC](artdink-fac.md) and [TXF](artdink-txf.md)

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEX ` |
| 0x14 | 4 | width |
| 0x18 | 4 | height |
| 0x20 | 4 | start of the data |
| 0x24 | 2 | number of strips |
| 0x26 | 2 | not 0 if there is a palette |
| 0x28 | 20 each | one entry for each strip |
| after the entries | 4 | place of the palette, counted from the start of the data; only if there is one |

An entry:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the pixels, counted from the start of the data |
| 6 | 1 | kind of pixel |
| 16 | 2 | width |
| 18 | 2 | height |

| Kind | Pixels |
|---|---|
| 0x00 | 32 bits: red, green, blue, transparency |
| 0x01 | 24 bits: red, green, blue |
| 0x02 | 16 bits: 5 bits each, red lowest |
| 0x13 | 8 bits with palette |
| 0x14 | 4 bits with palette, left pixel in the low half |

The palette takes 1,024 bytes: red, green, blue and transparency for 256 colours. The entries 8 to 15 and 16 to 23 of every 32 have changed places. Strips with 4 bits use the first 16 entries as they stand. Transparency goes from 0 to 128 everywhere, and 128 is solid.

## Open questions and notes

- The bytes not listed are skipped by the readers.

## Sources

- Date: no source
- [GARbro, `ImageTEX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageTEX.cs)
- [Verviewer, `Artdink TEX.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20TEX.cs)

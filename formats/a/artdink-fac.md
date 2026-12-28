---
id: artdink-fac
name: "Artdink FAC"
also_known_as: []
kinds: ["raster"]
extensions: ["fac"]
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
needs: ["date", "samples", "documentation", "original software", "specification"]
---

# Artdink FAC

A picture with 256 colours from PlayStation 2 games by Artdink. The two readers don't follow the file from its start. They search it for a fixed row of 16 bytes and take the picture that stands around it.

## How to recognise it

No signature at the start. Somewhere in the file stand the 16 bytes `00 00 00 00 01 00 00 00 00 00 00 00 10 00 10 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageFAC.cs)
- [Verviewer, `Artdink FAC.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20FAC.cs): the same method. Its README says that GPT-5 wrote it in imitation of GARbro.

## Samples

None recorded yet.

## Original software

- [A-Train 6](https://archive.org/details/ps-2-c-00000-a-train-6-europe-ps-2-classic), Artdink, the European version for the PlayStation 2, packed for the PlayStation 3

Which games hold such files is not known to us, and whether this one holds files of the kind was not checked. On the front page of the maker's site, artdink.co.jp, no download was seen.

## Related formats

- [Artdink AGI](artdink-agi.md), [TEX](artdink-tex.md), [TAG](artdink-tag.md) and [TXF](artdink-txf.md)

## Technical specification

The 16 bytes named above end a header. Counted from 64 bytes before their start, the header has:

| Offset | Size | Meaning |
|---|---|---|
| 0x38 | 2 | width |
| 0x3A | 2 | height |
| 0x40 | 16 | the fixed bytes |
| 0x50 | width x height | pixels, one byte each, top row first |
| after the pixels | 1,024 | palette |

Numbers are little-endian. The palette has 256 colours of red, green, blue and transparency, one byte each. Transparency goes from 0 to 128, where 128 is solid. The entries 8 to 15 and 16 to 23 of every 32 have changed places.

## Open questions and notes

- What stands before this header, and what the fixed bytes mean, isn't known.

## Sources

- Date: no source
- [GARbro, `ImageFAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageFAC.cs)
- [Verviewer, `Artdink FAC.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20FAC.cs)

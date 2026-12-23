---
id: tg4-image-machines
name: "TG4 (Image Machines)"
also_known_as: []
kinds: ["raster"]
extensions: ["tg4"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "TG4 (Image Machines)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "samples", "reverse engineering"]
---

# TG4 (Image Machines)

TG4 is a bi-level raster image format associated with Image Machines Corporation of Herndon, VA. It is used by their IMageCenter (often written with a capital M) product, and maybe other products. It uses [CCITT Group 4](../c/ccitt-group-4.md) compression. TG4 stands for "Tiled CCITT Group 4".

It is similar, but generally not identical, to [JEDMICS C4](../j/jedmics-c4.md) format, which was also designed by Image Machines.

## How to recognise it

More research needed. Some files begin with (hex) `80 00 00 00`, like [JEDMICS C4](../j/jedmics-c4.md), but others do not.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TG4 File Format](https://hwiegman.home.xs4all.nl/fileformats/tg4/tg4.doc) - Apparently an excerpt from IMageCenter User's Guide (MS Word format)

- Notes: TG4 File Format, an extract from the IMageCenter User's Guide (Word file)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- JEDMICS C4
- Compression: tiled CCITT Group 4; close to JEDMICS C4

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS's Tg4 entry uses a made-up "TG4" header
- not credited

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TG4_(Image_Machines)), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 436
- <https://hwiegman.home.xs4all.nl/fileformats/tg4/tg4.doc>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Tg4`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tg4)

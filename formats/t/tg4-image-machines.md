---
id: tg4-image-machines
name: "TG4 (Image Machines)"
also_known_as: []
kinds: ["raster"]
extensions: ["tg4"]
mime_types: []
platforms: []
developers: ["Image Machines Corporation"]
first_released: "<=1993"
date_basis: "sourced limit: ImageCenter 2.2"
registry_ids:
  just_solve: "TG4 (Image Machines)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# TG4 (Image Machines)

TG4 is a bi-level raster image format associated with Image Machines Corporation of Herndon, VA. It is used by their IMageCenter (often written with a capital M) product, and maybe other products. It uses [CCITT Group 4](../c/ccitt-group-4.md) compression. TG4 stands for "Tiled CCITT Group 4".

It is similar, but generally not identical, to [JEDMICS C4](../j/jedmics-c4.md) format, which was also designed by Image Machines.

## How to recognise it

More research needed. Some files begin with (hex) `80 00 00 00`, like [JEDMICS C4](../j/jedmics-c4.md), but others do not.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TG4 File Format](http://web.archive.org/web/20221211212122/http://hwiegman.home.xs4all.nl/fileformats/tg4/tg4.doc): from the IMageCenter User's Guide (Word file, archived)
- [Computerworld, 6 September 1993](https://archive.org/details/sim_computerworld_1993-09-06_27_36): a short note on ImageCenter 2.2 for Windows, which shows, scans, edits and prints pictures

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JEDMICS C4](../j/jedmics-c4.md): from the same company; TG4 files need only a new header and index to become one, says the guide
- [CCITT Group 4](../c/ccitt-group-4.md): the packing inside
- [TIFF](../t/tiff.md): tiled TIFF 6.0 files can hold the same tiles

## Technical specification

Low byte first. The picture is cut into tiles of 512x512 pixels. Each tile is packed with CCITT Group 4, or stored as 32,768 plain bytes when packing would make it larger. The header has 128 bytes, with the place of the index, the height, the width in bytes and the resolution. The index has four bytes for each tile: its number and its size. A smaller copy of the picture may follow, with its own header.

## Open questions and notes

- PNGCrushCS has a "Tg4" format too, with a header that starts with `TG4`. The guide's header has no such letters.

## Sources

- Date: [Computerworld, 6 September 1993](https://archive.org/details/sim_computerworld_1993-09-06_27_36), on version 2.2 of ImageCenter
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TG4_(Image_Machines)), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 436
- <https://web.archive.org/web/20210610121243/http://hwiegman.home.xs4all.nl/fileformats/tg4/tg4.doc> (archived copy)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Tg4`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tg4)
- TG4 File Format, IMageCenter User's Guide: <http://web.archive.org/web/20221211212122/http://hwiegman.home.xs4all.nl/fileformats/tg4/tg4.doc>

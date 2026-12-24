---
id: szi
name: "SZI (Smart Zoom Image)"
also_known_as: ["Smart Zoom Image"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["szi"]
mime_types: []
platforms: []
developers: ["Smart In Media"]
first_released: "<=2018"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# SZI (Smart Zoom Image)

A very large picture, cut into tiles at many sizes and put into one ZIP file. It was made for scanned microscope slides, and is Microsoft's Deep Zoom layout with a fixed way to pack it.

## How to recognise it

It is a ZIP file, so it begins with `PK`. Inside is one folder, named after the picture, with a file of the same name and the ending `.dzi`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.2, 24 November 2018 | the version described here; earlier texts weren't found | the format description |

## What opens it

| Program | What it does |
|---|---|
| libvips (C) | `dzsave` writes the files; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SZI format description, version 1.2](https://github.com/smartinmedia/SZI-Format/blob/367096dc48e53877c6d36d668d0f24ffbb955c86/SZI%20format%20description%20-%202018-11-24.pdf) (PDF), by Martin Weihrauch with John Cupitt: the whole format.
- [libvips: dzsave.c](https://github.com/libvips/libvips/blob/e5f525ece33bbb5fc17f7d8f45ae2a032281e5e8/libvips/foreign/dzsave.c): a writer.

## Samples

- [SZI-Format on GitHub](https://github.com/smartinmedia/SZI-Format), the makers' own, with the file `CMU-1.szi`

## Original software

None recorded yet.

## Related formats

- [MIRAX slide (MRXS)](../m/mirax-mrxs.md) and [Hamamatsu VMS](../h/hamamatsu-vms.md), formats of the slide scanners themselves.

## Technical specification

**ZIP.** The files inside are stored without packing, so that a server can send any tile straight from the file. ZIP64 is used when the file is too large for plain ZIP.

**Files inside the folder**

| Name | What it is |
| --- | --- |
| `<name>.dzi` | XML with the picture's `Width` and `Height`, the `TileSize`, the `Overlap` and the `Format` of the tiles. The description asks for a tile size of 256 and an overlap of 0 |
| `scan-properties.xml` | XML with a list of names and values about the scan. `ImageWidth`, `ImageHeight`, `MicronsPerPixel`, `MicronsPerPixelX` and `MicronsPerPixelY` have to be there |
| `<name>_files/<level>/<column>_<row>.jpeg` or `.png` | the tiles |
| `associated_images/` | optional: pictures of the whole slide, its label and a small preview |
| `vendor/` | optional: the scanner maker's own data |

**Levels.** Level 0 is one pixel. Each next level is twice as large in both directions, and the highest is the full picture. The number of levels is log2 of the longer side, rounded up, plus 1. Columns and rows are counted from 0 at the upper left.

## Open questions and notes

None recorded yet.

## Sources

- [SZI format description, version 1.2](https://github.com/smartinmedia/SZI-Format/blob/367096dc48e53877c6d36d668d0f24ffbb955c86/SZI%20format%20description%20-%202018-11-24.pdf)
- [libvips: dzsave.c](https://github.com/libvips/libvips/blob/e5f525ece33bbb5fc17f7d8f45ae2a032281e5e8/libvips/foreign/dzsave.c)

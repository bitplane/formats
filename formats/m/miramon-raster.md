---
id: miramon-raster
name: "MiraMon raster"
also_known_as: ["MiraMon IMG", "MiraMonRaster"]
kinds: ["scientific or geospatial"]
extensions: ["img", "rel"]
mime_types: []
platforms: ["Windows"]
developers: ["Xavier Pons", "CREAF"]
first_released: "~1995"
date_basis: "unsourced estimate"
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

# MiraMon raster

Maps and satellite pictures from MiraMon, a map program by Xavier Pons. The pixels are in one file and everything else is in a second one.

## How to recognise it

There is no signature. The pixels are in `.img`. The description has the same name, but with `I.rel` at the end: `Mallorca.img` goes with `MallorcaI.rel`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First kind | not found | `.img` with a small `.doc` text, as in the program Idrisi | [MiraMon](https://www.miramon.cat/new_note/eng/notes/MiraMon_raster_file_format.pdf) |
| Present kind | not found | `.rel` in place of `.doc`; can be packed | [MiraMon](https://www.miramon.cat/new_note/eng/notes/MiraMon_raster_file_format.pdf) |

## What opens it

| Program | What it does |
|---|---|
| MiraMon | the original program |
| GDAL, from version 3.12 | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MiraMon raster file format](https://www.miramon.cat/new_note/eng/notes/MiraMon_raster_file_format.pdf), by the makers, 2009, version 1.3 of July 2025
- [GDAL: MiraMon raster](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/miramon.rst)

## Samples

None recorded yet.

## Original software

- [MiraMon](https://www.miramon.cat/)

## Related formats

None recorded yet.

## Technical specification

**The `.rel` file** is text in the style of Windows INI files, in ANSI letters. It gives the size, the kind of numbers, the packing, the bands and links to tables (DBF) with colours or names.

**The `.img` file** has nothing but the values, row by row. They can be bits, bytes, 16- or 32-bit whole numbers, or floating-point numbers of 32 or 64 bits. Every band has a file of its own.

Packed files use run lengths within each row. A stronger kind also marks stretches that are not packed. A list at the end of the file can tell where every row begins.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/miramon.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/miramon.rst)
- [MiraMon raster file format](https://www.miramon.cat/new_note/eng/notes/MiraMon_raster_file_format.pdf)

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

- [MiraMon map](../m/miramon-map.md): the list of layers that shows these files as a map.

## Technical specification

**The `.rel` file** is text in the style of Windows INI files, in ANSI letters. It gives the size, the kind of numbers, the packing, the bands and links to tables (DBF) with colours or names.

**The `.img` file** has nothing but the values, row by row. They can be bits, bytes, 16- or 32-bit whole numbers, or floating-point numbers of 32 or 64 bits. Every band has a file of its own.

Packed files use run lengths within each row: a count of 1 byte, then the value, in as many bytes as the kind of numbers has. A stronger kind also marks stretches that are not packed. There the count is 0, and the next byte says how many plain values follow. A run never goes on into the next row. Single bits are never packed.

A list at the end of the file can tell where every row begins:

| Part | Size | Content |
|---|---|---|
| Start | 32 | `IMG 1.0` and a zero byte; the number 2; the size of an entry (1, 2, 4 or 8); 8 reserved bytes; 8 bytes for the place of another part, or 0 |
| List | one entry for each row | place of the row, from the start of the file |
| End | 32 | 16 zero bytes; `IMG 1.0` and a zero byte; the place of the start part, 8 bytes |

The numbers 2 and the size of an entry have 4 bytes each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/miramon.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/miramon.rst)
- [gdal: `frmts/miramon/miramon_band.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/miramon/miramon_band.cpp)
- [MiraMon raster file format](https://www.miramon.cat/new_note/eng/notes/MiraMon_raster_file_format.pdf)

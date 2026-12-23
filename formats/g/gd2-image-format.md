---
id: gd2-image-format
name: "GD2 image format"
also_known_as: []
kinds: ["raster"]
extensions: ["gd2"]
mime_types: []
platforms: []
developers: []
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "GD2 image format"
  pronom: []
  wikidata: ["Q105856786"]
  loc: []
  dexvert: ["gd2"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# GD2 image format

GD2 image format is a raster graphics file format associated with the GD graphics library (a.k.a. LibGD), originally developed by Thomas Boutell. Refer to [GD image format](../g/gd-image-format.md) for more information about the GD library. GD2 format was introduced in GD v1.5.

GD2 image format is a special purpose format, and a companion to the older [GD image format](../g/gd-image-format.md). GD2 is more advanced, and supports efficiently reading a portion of a large image. Some GD2 files use [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression.

## How to recognise it

A GD2 file starts with signature bytes `'g' 'd' '2' 0x00`.

Names other tools give it: `GDLib Image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libgd | decodes the picture: the library the format comes from; plain and zlib-packed, indexed and full colour |
| gd2topng | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- LibGD: Refer to [GD image format](../g/gd-image-format.md) (v1.5+).

## Documentation

- Refer to the source code comments in modern versions of the [gd_gd2.c](https://github.com/libgd/libgd/blob/master/src/gd_gd2.c) file.

### More links

- [LibGD page about the GD2 image format](https://libgd.github.io/manuals/2.3.0/files/gd_gd2-c.html)
- Refer to [GD image format](../g/gd-image-format.md).

## Samples

- [dexvert samples: gd2](https://sembiance.com/fileFormatSamples/image/gd2/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GD2_image_format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GD2_image_format), CC0
- `sources/p3/misc/gd_gd2.c` (survey file; public link needed) (github.com/libgd/libgd)
- [dexvert: `src/format/image/gd2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gd2.js)

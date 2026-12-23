---
id: gd-image-format
name: "GD image format"
also_known_as: []
kinds: ["raster"]
extensions: ["gd"]
mime_types: []
platforms: []
developers: ["Thomas Boutell"]
first_released: "~1994"
date_basis: "sourced"
registry_ids:
  just_solve: "GD image format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gd"]
opened_by: "library"
status: researched
needs: []
---

# GD image format

GD image format is a raster graphics file format associated with the GD graphics library (a.k.a. LibGD), originally developed by Thomas Boutell.

The GD image format is a special purpose format that can be read very quickly. It is not GD's preferred format -- standard formats like [GIF](../g/gif.md) and [PNG](../p/png.md) are preferred.

There are several versions of GD format.

See also [GD2 image format](../g/gd2-image-format.md).

## How to recognise it

GD 1.x: There's no easy way to identify this format version.

GD 2.x palette color: Starts with bytes `0xff 0xff`, and has `0x00` at offset 6.

GD 2.x truecolor: Starts with bytes `0xff 0xff` (v2.0.0-2.0.11) or `0xff 0xfe` (v2.0.12+), and has `0x01` at offset 6.

## Versions and variants

| Version | Colours | Source |
|---|---|---|
| GD 1.x | 256, no signature | ArchiveTeam wiki |
| GD 2.x | 256 | ArchiveTeam wiki |
| GD 2.x truecolor | full colour | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| LibGD | the library the format comes from: reads and writes |
| Pillow | only when asked for by name, not in `Image.open` |
| gdtopng | converter that comes with LibGD |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Refer to the source code comments in modern versions of the [gd_gd.c](https://github.com/libgd/libgd/blob/master/src/gd_gd.c) file.

### More links

- [LibGD website](https://libgd.github.io/)
- [LibGD website format info](https://libgd.github.io/manuals/2.3.0/files/gd_gd-c.html)

## Samples

- [dexvert samples: gd](https://sembiance.com/fileFormatSamples/image/gd/)

## Original software

- GD/LibGD
  - [GD 1.2](https://web.archive.org/web/19961201000000*/http://www.boutell.com/gd/gd1.2.tar.Z), from the Wayback Machine
  - <https://ftp.mizar.org/packages/gd/> - Various versions
  - See the [LibGD website](https://libgd.github.io/pages/downloads.html) for the latest release.
  - [LibGD GitHub project](https://github.com/libgd/libgd)

## Related formats

- [GD2 image format](../g/gd2-image-format.md): the later form

## Technical specification

From LibGD's source: big-endian. GD 2.x files have a 2-byte signature, width and height, a byte that tells full colour from a palette, the transparent colour, and the palette of 256 colours if there is one. The pixels follow without packing, with one or four bytes each. GD 1.x files begin directly with the width. LibGD calls the format obsolete.

## Open questions and notes

- opened only by calling the class directly

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GD_image_format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GD_image_format), CC0
- [dexvert: `src/format/image/gd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gd.js)
- [pillow: `src/PIL/GdImageFile.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/GdImageFile.py)
- [LibGD: `gd_gd.c`](https://github.com/libgd/libgd/blob/master/src/gd_gd.c)

---
id: dor-raster
name: "Doré Raster"
also_known_as: []
kinds: ["raster"]
extensions: ["dore", "img"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Kubota Pacific"]
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Doré Raster"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Doré Raster

Doré Raster (also spelled Dore' Raster or Dore Raster) is an image file format associated with the Doré graphics library from Kubota Pacific Computers. It stores 2D raster graphics, or 3D raster (voxel) graphics.

Doré is an acronym for Dynamic Object Rendering Environment.

## How to recognise it

A text header that starts with `rastertype = image`, perhaps after `#` comment lines. There is no standard extension; some sources suggest `.img` or `.dore`.

## Versions and variants

No versions are known. The header's `pixel` value sets the kind of data; see below.

## What opens it

The Doré library. No stand-alone reader was found.

The Doré library's source code has converters in its `test` folder to [Sun Raster](../s/sun-raster.md), [Iris (SGI)](../s/sgi-image-file-format.md) and [XWD](../x/xwd.md), according to the ArchiveTeam wiki.

## Documentation

- [Doré raster file format](http://netghost.narod.ru/gff2/vendspec/dore/dore.txt), by Steve Hollasch of Kubota Pacific, from the Encyclopedia of Graphics File Formats
- [Format summary](https://www.fileformat.info/format/dore/egff.htm) from the same book
- [Doré 6.01 documentation](https://ibiblio.org/pub/packages/development/graphics/Dore/) (`dore601.docs.tar.gz`): chapter 7 of the reference manual covers raster files
- [DORE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FDORE%2FDORE.TXT), the same description on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [Doré 6.01](https://ibiblio.org/pub/packages/development/graphics/Dore/), Unix and NT, source code, made freely available by Kubota

## Related formats

None recorded yet.

## Technical specification

A text header, then binary pixels. The header is a list of `name = value` pairs:

| Name | Meaning |
|---|---|
| `rastertype` | must come first and be `image` |
| `width`, `height` | size; required |
| `depth` | number of layers for 3D data; 1 if left out |
| `pixel` | required; for example `r8g8b8`, `r8g8b8a8`, `a8b8g8r8`, `r8g8b8z32`, `r8g8b8a8z32` |
| `wordbyteorder` | `big-endian` (used if left out) or `little-endian`, for the 32-bit depth values |

A form feed (`0C`), any filler and a second form feed end the header. Colours are 8 bits each. An alpha of 0 is opaque and 255 is transparent.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1057](https://github.com/Hawkynt/PNGCrushCS/issues/1057)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Dor%C3%A9_Raster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dor%C3%A9_Raster), CC0
- <https://ibiblio.org/pub/packages/development/graphics/Dore/INDEX>
- [Doré raster file format](http://netghost.narod.ru/gff2/vendspec/dore/dore.txt)

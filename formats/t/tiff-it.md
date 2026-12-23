---
id: tiff-it
name: "TIFF/IT"
also_known_as: []
kinds: ["raster"]
extensions: ["tiff", "tif"]
mime_types: []
platforms: []
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "TIFF/IT"
  pronom: ["fmt/153"]
  wikidata: []
  loc: ["fdd000072"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "samples"]
---

# TIFF/IT

TIFF/IT is a modification (not a true subtype) of [TIFF](../t/tiff.md) designed for prepress exchange of image data.  TIFF/IT was defined in ANSI IT8.8–1993 and later revised as ISO 12639:1998 - Prepress digital data exchange – Tag image file format for image technology (TIFF/IT). TIFF/IT was revised as ISO 12639:2004, with a 2007 amendment to support [JBIG2](../j/jbig2.md) compression.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Tagged Image File Format for Image Technology (TIFF/IT) | not given | [fmt/153](https://pronom.nationalarchives.gov.uk/fmt/153) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISO 12639:2004](http://www.iso.org/iso/catalogue_detail.htm?csnumber=34342) (not free to download)
- [ISO 12639:2004/Amd 1:2007](http://www.iso.org/iso/catalogue_detail.htm?csnumber=43356) (not free to download)

### More links

- [TIFF/IT : Wikipedia](http://en.wikipedia.org/wiki/Tagged_Image_File_Format#TIFF.2FIT)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Versions / Conformance levels

- TIFF/IT-FP: Final page data
- TIFF/IT-CT: Colour continuous-tone picture image data
- TIFF/IT-LW: Color line-art image data
- TIFF/IT-HC: High-resolution continuous-tone image data
- TIFF/IT-MP: Monochrome continuous-tone picture image data
- TIFF/IT-BP: Binary Picture image data
- TIFF/IT-BL: Binary line-art image data
- TIFF/IT-SD: Screened data image data

### Compression

Compression schemes defined by TIFF/IT:

| Code | Unofficial names | Description |
|---|---|---|
| 32895 | IT8CTPAD | RasterPadding, used with CT and MP formats |
| 32896 | IT8LW | [Run-length encoding](https://fileformats.archiveteam.org/wiki/Run-length_encoding), used with LW format |
| 32897 | IT8MP | Run-length encoding, used with HC format |
| 32898 | IT8BL | Run-length encoding, used with BL format |

The name "IT8MP" for code 32897 comes from libtiff, and appears to be an error.

## Open questions and notes

- only the uncompressed kinds can work: neither Pillow's nor the tiff crate's compression table has the TIFF/IT line-work and high-resolution codes

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TIFF/IT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIFF/IT), CC0
- [pillow: `src/PIL/TiffImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/TiffImagePlugin.py)

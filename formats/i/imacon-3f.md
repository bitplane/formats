---
id: imacon-3f
name: "Imacon 3F"
also_known_as: []
kinds: ["camera raw"]
extensions: ["fff"]
mime_types: []
platforms: []
developers: ["Imacon", "Hasselblad"]
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Imacon 3F"
  pronom: ["fmt/2095"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Imacon 3F

3F (short for Flexible File Format; also called FFF, Imacon 3F, Hasselblad 3F, etc.) is a raw image format produced by some Imacon and Hasselblad scanners and digital cameras.

It is based on [TIFF](../t/tiff.md). If you display a 3F file in a TIFF viewer that does not understand 3F, you might only get a low-resolution version of the image.

It is the predecessor of [Hasselblad 3FR](../h/hasselblad-3fr.md), but is still used by the Hasselblad Phocus software. "If developed in Phocus, 3FR files become Hasselblad 3F files – denoted by each file now bearing the suffix “.fff”. If developed by other RAW processors, the 3FR files are not converted to 3F but can be exported directly to TIFF and PSD according to requirements." (source: <https://cdn.hasselblad.com/manuals/x1d/current/X1D_USER-GUIDE-English.pdf#page=87)>

## How to recognise it

If [TIFF](../t/tiff.md) tag 46275 is present in the first IFD, it's likely a 3F file.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Hasselblad FFF Raw Image | not given | [fmt/2095](https://pronom.nationalarchives.gov.uk/fmt/2095) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| Bio-Formats | decodes the picture |
| LibRaw | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Phocus](http://www.hasselblad.com/products/phocus.aspx)

## Documentation

### More links

- [3FR vs. FFF](http://www.hasselblad.com/service--support/technical-support/faq/phocus/mac.aspx?Group=Mac) (broken)

## Samples

- <http://www.rawzor.com/downloads/samples2_original.zip> → IMACON_IXPRESS.FFF

## Original software

None recorded yet.

## Related formats

- [Hasselblad 3FR](../h/hasselblad-3fr.md): the later format

## Technical specification

Based on TIFF. Tag 46275 in the first part of the file marks it as 3F (ArchiveTeam wiki).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Imacon_3F), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [libraw](https://github.com/LibRaw/LibRaw)

---
id: hasselblad-3fr
name: "Hasselblad 3FR"
also_known_as: []
kinds: ["camera raw"]
extensions: ["3fr"]
mime_types: ["image/x-hasselblad-3fr"]
platforms: []
developers: []
first_released: "~2006"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Hasselblad 3FR"
  pronom: ["fmt/1062"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Hasselblad 3FR

3FR (Hasselblad 3F RAW) is a [raw image format](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors) used by some Hasselblad digital cameras.

It is the successor of [Imacon 3F](../i/imacon-3f.md).

## How to recognise it

TIFF tag 271 ("Make") of the first IFD has the value "Hasselblad". A [TIFF](../t/tiff.md) or [DNG](../d/dng.md) developed from a 3FR file will also have "Hasselblad" in tag 271, see MakerNote values for more accurate identification.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Hasselblad 3FR Raw Image | not given | [fmt/1062](https://pronom.nationalarchives.gov.uk/fmt/1062) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors)
- [Phocus](http://www.hasselblad.com/products/phocus.aspx)

## Documentation

### More links

- [3FR vs. FFF](http://www.hasselblad.com/service--support/technical-support/faq/phocus/mac.aspx?Group=Mac)
- [Hasselblad MakerNote values](https://exiftool.org/makernote_types.html#Hasselblad)
- [Hasselblad website](http://hasselbladusa.com/)

## Samples

- [RAW-Samples: Hasselblad](http://www.rawsamples.ch/index.php/en/hasselblad)
- <http://www.rawzor.com/downloads/samples2_original.zip> → b0010992.3fr
- [Hasselblad H4D 3FR samples](https://github.com/thorsted/digicam_corpus/tree/master/Hasselblad/H4D)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The 3FR format is based on [TIFF](../t/tiff.md). Although it may use some [DNG](../d/dng.md) tags, it is not DNG. The full-resolution image apparently uses a variant of [lossless JPEG](../l/lossless-jpeg.md) compression.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hasselblad_3FR), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>

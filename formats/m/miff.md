---
id: miff
name: "MIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["miff", "mif"]
mime_types: []
platforms: []
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "MIFF"
  pronom: ["fmt/930"]
  wikidata: []
  loc: []
  dexvert: ["miff"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# MIFF

Magick Image File Format (MIFF) is a raster image file format associated with the image processing software [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick). It was originally named Machine Independent File Format.

It is designed to support all of the metadata and pixel formats supported internally by ImageMagick. For example, it supports floating-point samples and high dynamic range.

There is no formal MIFF specification. Each copy of the ImageMagick software includes a copy of the MIFF documentation, and each new version of ImageMagick may add new features to the format.

Despite the potential instability and ambiguity of the format, it is portable enough to be usable by other applications. But it is primarily useful for temporary files, and should probably be avoided for long term storage or public distribution.

See also [Magick Persistent Cache](../m/magick-persistent-cache.md).

## How to recognise it

MIFF files usually begin with "`id=ImageMagick`".
This is recommended so that programs like `file` can easily identify such files.
However, there are also examples in which this combination appears in a different capitalization, such as "`Id=ImageMagick`".
<!-- see 
ImageMagick-7.0.9-2\Magick++\demo\model.miff
ImageMagick-7.0.9-2\Magick++\demo\smile_anim.miff
ImageMagick-7.0.9-2\Magick++\demo\tile.miff
-->
Furthermore there exist also examples like in the Encyclopedia of Graphic File Formats, where this phrase does not appear at the beginning but later.
Such examples usually start with a comment that is introduced in this file format by a curly brace.

Names other tools give it: `MIFF image data`, `ImageMagick Machine independent File Format bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Magick Image File Format | not given | [fmt/930](https://pronom.nationalarchives.gov.uk/fmt/930) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| imconv (SDSC) | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [MIFF Documentation](http://www.imagemagick.org/script/miff.php)

### More links

- [MIFF File Format Summary](https://www.fileformat.info/format/miff/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [dexvert samples: miff](https://sembiance.com/fileFormatSamples/image/miff/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ImageMagick>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIFF), CC0
- [dexvert: `src/format/image/miff.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/miff.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 203

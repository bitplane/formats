---
id: mng
name: "MNG"
also_known_as: []
kinds: ["animation"]
extensions: ["mng"]
mime_types: ["video/x-mng"]
platforms: []
developers: []
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "MNG"
  pronom: ["fmt/528"]
  wikidata: ["Q904680"]
  loc: []
  dexvert: ["mng"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# MNG

MNG (Multiple-image Network Graphics) is an animated image file format. It was designed to be an alternative to animated [GIF](../g/gif.md).

MNG makes use of the [PNG](../p/png.md) and [JNG](../j/jng.md) formats. It supports transparency, and both lossless and lossy compression.

## How to recognise it

Files begin with `8A 'M' 'N' 'G' 0D 0A 1A 0A`.

Names other tools give it: `Multiple-image Network Graphics bitmap`, `MNG video data`, `video/x-mng`, `deark: png (MNG)`, `archive:MngOpener`, `image:MngFormat (MNG)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Multiple-image Network Graphics | not given | [fmt/528](https://pronom.nationalarchives.gov.uk/fmt/528) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [libmng](http://sourceforge.net/projects/libmng/)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [abydos](http://snisurset.net/code/abydos/)
- [Xelitan Image Viewer](https://fileformats.archiveteam.org/wiki/Xelitan_Image_Viewer)

## Documentation

- [MNG Format Version 1.0](http://www.libpng.org/pub/mng/spec/)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Multiple-image_Network_Graphics)
- [MNG Home Page](http://www.libpng.org/pub/mng/)

## Samples

- [dexvert samples: mng](https://sembiance.com/fileFormatSamples/image/mng/)

## Original software

None recorded yet.

## Related formats

- [APNG](../a/apng.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q904680>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MNG), CC0
- [dexvert: `src/format/image/mng.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mng.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 287

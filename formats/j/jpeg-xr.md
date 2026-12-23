---
id: jpeg-xr
name: "JPEG XR"
also_known_as: []
kinds: ["raster"]
extensions: ["jxr", "hdp", "wdp"]
mime_types: ["image/vnd.ms-photo"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "<=2009"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG XR"
  pronom: ["fmt/590"]
  wikidata: []
  loc: ["fdd000243"]
  dexvert: ["jpegXR"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# JPEG XR

JPEG XR is an image compression standard and file format. It supports both lossy and lossless compression. It was originally developed by Microsoft and called Windows Media Photo, then HD Photo.

The JPEG XR file format is very similar to [TIFF](../t/tiff.md), though it is not compatible with it. The compression scheme is vaguely similar to the one used by lossy [JPEG](../j/jpeg.md).

## How to recognise it

Files start with bytes `49 49 BC 01`.

Names other tools give it: `JPEG XR bitmap`, `JPEG Extended Range`, `JPEG-XR Image`, `image/jxr`, `deark: tiff (JPEG XR)`, `JPEG XR :jxr:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JPEG Extended Range | not given | [fmt/590](https://pronom.nationalarchives.gov.uk/fmt/590) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |
| XnView | depth unclear |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [jxrlib](https://jxrlib.codeplex.com/): JxrDecApp, JxrEncApp
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Internet Explorer](http://microsoft.com/ie), starting with version 9

## Documentation

- [ITU-T Rec. T.832](http://www.itu.int/rec/T-REC-T.832)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JPEG_XR)

## Samples

- <https://web.archive.org/web/20150620065524/https://www.shikino.co.jp/eng/products/ipcore/jpegxr.html>  The actual files were found elsewhere on the archived site:
  - <https://web.archive.org/web/20220416103728/https://www.shikino.co.jp/solution/upfile/FLOWER.wdp.zip>
  - <https://web.archive.org/web/20220416104247/https://www.shikino.co.jp/solution/upfile/SAKURA.wdp.zip>
  - <https://web.archive.org/web/20220416104247/https://www.shikino.co.jp/solution/upfile/SMALLTOMATO.wdp.zip>
- [dexvert samples: jpegXR](https://sembiance.com/fileFormatSamples/image/jpegXR/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick only calls the outside programs JxrDecApp and JxrEncApp

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XR>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XR), CC0
- code not in Formats.txt
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)

---
id: jpeg-xr
name: "JPEG XR"
also_known_as: ["HD Photo", "Windows Media Photo"]
kinds: ["raster"]
extensions: ["jxr", "hdp", "wdp", "jxra", "jxrs"]
mime_types: ["image/vnd.ms-photo", "image/jxrA", "image/jxrS"]
platforms: []
developers: ["Microsoft", "Joint Photographic Experts Group"]
first_released: "2006"
date_basis: "sourced; announced as Windows Media Photo"
registry_ids:
  just_solve: "JPEG XR"
  pronom: ["fmt/590"]
  wikidata: []
  loc: ["fdd000243"]
  dexvert: ["jpegXR"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# JPEG XR

JPEG XR is an image compression standard and file format. It supports both lossy and lossless compression. It was originally developed by Microsoft and called Windows Media Photo, then HD Photo.

The JPEG XR file format is very similar to [TIFF](../t/tiff.md), though it is not compatible with it. The compression scheme is vaguely similar to the one used by lossy [JPEG](../j/jpeg.md).

## How to recognise it

Files start with bytes `49 49 BC 01`.

Names other tools give it: `JPEG XR bitmap`, `JPEG Extended Range`, `JPEG-XR Image`, `image/jxr`, `deark: tiff (JPEG XR)`, `JPEG XR :jxr:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows Media Photo | 2006 | Announced by Microsoft at WinHEC 2006 | [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XR) |
| HD Photo | November 2006 | New name | [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XR) |
| JPEG XR: ITU-T T.832, ISO/IEC 29199-2 | March 2009 | Became a JPEG standard | [ITU](https://www.itu.int/rec/T-REC-T.832/en), [jpeg.org](https://jpeg.org/jpegxr/workplan.html) |
| T.832 later editions | January 2012, August 2016, June 2019 | | [ITU](https://www.itu.int/rec/T-REC-T.832/en) |

The `.wdp` and `.hdp` extensions go with the two older names. PRONOM lists the format once, as [fmt/590](https://pronom.nationalarchives.gov.uk/fmt/590).

## What opens it

| Program | What it does |
|---|---|
| XnView | depth unclear |
| jxrlib (C, BSD, Microsoft, 2013) | the reference library, with the tools JxrDecApp and JxrEncApp; reads and writes. Its CodePlex site has closed |
| ImageMagick | reads and writes by running JxrDecApp and JxrEncApp, if installed |
| Internet Explorer 9 and later | reads, according to the ArchiveTeam wiki |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.832](http://www.itu.int/rec/T-REC-T.832)
- [ITU-T T.832, all editions](https://www.itu.int/rec/T-REC-T.832/en)
- [Parts of the standard](https://jpeg.org/jpegxr/workplan.html): also motion format, conformance and reference software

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

- [TIFF](../t/tiff.md): the file structure is close to it, but not compatible
- [JPEG](../j/jpeg.md): similar in how it compresses

## Technical specification

Not written yet.

## Open questions and notes

- The standard was not opened, so the tags and coding are not described here.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XR), CC0
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- Date: <https://en.wikipedia.org/wiki/JPEG_XR>
- [ITU-T T.832 edition list](https://www.itu.int/rec/T-REC-T.832/en)
- [IANA: image/jxrA](https://www.iana.org/assignments/media-types/image/jxrA)
- [IANA: image/jxrS](https://www.iana.org/assignments/media-types/image/jxrS)

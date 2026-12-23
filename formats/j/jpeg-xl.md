---
id: jpeg-xl
name: "JPEG XL"
also_known_as: []
kinds: ["raster"]
extensions: ["jxl"]
mime_types: ["image/jxl"]
platforms: []
developers: ["Cloudinary, Joint Photographic Experts Group"]
first_released: "2021"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG XL"
  pronom: ["fmt/1484", "fmt/1485"]
  wikidata: []
  loc: []
  dexvert: ["jpegXL"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# JPEG XL

JPEG XL is a compressed image format and/or file format that is yet another attempt to be the next [JPEG](../j/jpeg.md). It was first announced around 2017-08. It is expected to be published as ISO/IEC 18181.

JPEG XL is based in part on the [FUIF](../f/fuif.md) and [PIK](../p/pik.md) formats.<https://github.com/cloudinary/fuif/blob/3ed48249a9cbe68740aa4ea58098ab0cd4b87eaa/README.md> The standard also supports recompression of JPEG files with bit-exact reconstruction.

## How to recognise it

- Based on the [reference implementation](https://gitlab.com/wg1/jpeg-xl/-/blob/master/lib/jxl/decode.cc), JPEG XL codestreams start with bytes `ff 0a`.
- Codestreams may also be wrapped in an ISOBMFF-based file format ([implementation](https://gitlab.com/wg1/jpeg-xl/-/blob/master/tools/box/box.cc)). See [format overview](https://gitlab.com/wg1/jpeg-xl/-/blob/main/doc/format_overview.md):
  - the first 4 bytes would be the size of the box (`00 00 00 0C`, meaning 12 bytes long),
  - the box ID would be `4A 58 4C 20` (in ASCII `JXL `) and
  - the box content would be the overall signature `0D 0A 87 0A`.

Names other tools give it: `JPEG XL codestream`, `JPEG XL bitmap`, `JPEG XL container`, `image/jxl`, `piped jpegxl sequence (jpegxl_pipe)`, `Animated JPEG XL (jpegxl_anim)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JPEG XL Codestream | not given | [fmt/1484](https://pronom.nationalarchives.gov.uk/fmt/1484) |
| JPEG XL | not given | [fmt/1485](https://pronom.nationalarchives.gov.uk/fmt/1485) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads and writes |
| ImageMagick | reads and writes, with conditions |
| netpbm jpegxltopam | decodes the picture |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| iconvert | separate converter |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Open-source reference software](https://gitlab.com/wg1/jpeg-xl)
- [Online converter to JXL](https://jpegxl-converter.com/)
- [GIMP Support](https://www.reddit.com/r/jpegxl/comments/qcd0ao/gimp_3_to_support_jpeg_xl/)
- [jxl2png](https://github.com/Xelitan/jxl2png) - Simple command line converter to PNG/BMP/JPG/PNM

## Documentation

- [Committee Draft of JPEG XL](https://arxiv.org/abs/1908.03565) (2019-08)
- [ISO/IEC 18181](https://www.iso.org/standard/77977.html)

### More links

- [Overview of JPEG XL](https://jpeg.org/jpegxl/)
- [Next-Generation Image Compression (JPEG XL) Draft Call for Proposals](https://jpeg.org/items/20171107_cfp_jpeg_xl.html) (2017-11)
- [Revised Draft Call for Proposals](https://jpeg.org/items/20180221_cfp_jpeg_xl.html) (2018-02)
- [Final Call for Proposals](https://jpeg.org/items/20180423_cfp_jpeg_xl.html) (2018-04)
- [Gigazine article](http://gigazine.net/gsc_news/en/20170815-jpeg-xl-call-for-draft/) (2017-08-15)
- [Slides from Imagecon 2019 presentation](https://www.slideshare.net/cloudinarymarketing/imagecon-2019-jon-sneyer)
- [Introductory paper (open access)](https://www.spiedigitallibrary.org/proceedings/Download?fullDOI=10.1117%2F12.2529237)
- [Benchmarking JPEG XL image compression](https://doi.org/10.1117/12.2556264)
- [How JPEG XL Compares to Other Image Codecs](https://cloudinary.com/blog/how_jpeg_xl_compares_to_other_image_codecs) (2020-05-26)
- [Codestream vs Container discussion](https://github.com/exiftool/exiftool/issues/77)

## Samples

- [dexvert samples: jpegXL](https://sembiance.com/fileFormatSamples/image/jpegXL/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Libraries

- [libjxl](https://github.com/libjxl/libjxl) - official libjxl implementation in C++
- [JPEG XL Library for Delphi/Lazarus/FreePascal](https://github.com/Xelitan/JPEG-XL-reader-for-Delphi-Free-Pascal-Lazarus) - simple open source library

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XL), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers) ffmpeg decoder/demuxer list
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/jpegXL.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpegXL.js)

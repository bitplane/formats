---
id: jpeg-xl
name: "JPEG XL"
also_known_as: ["Animated JPEG XL"]
kinds: ["raster", "animation"]
extensions: ["jxl"]
mime_types: ["image/jxl"]
platforms: []
developers: ["Joint Photographic Experts Group", "Cloudinary", "Google"]
first_released: "2021"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG XL"
  pronom: ["fmt/1484", "fmt/1485"]
  wikidata: []
  loc: []
  dexvert: ["jpegXL"]
opened_by: "library"
status: researched
needs: []
---

# JPEG XL

JPEG XL is a compressed picture format from the JPEG committee, meant to replace [JPEG](../j/jpeg.md). It handles lossy and lossless pictures, high dynamic range, transparency, layers and animation. It can also repack an existing JPEG into a smaller file and give back exactly the same JPEG later. The project was announced in 2017 and grew out of the [FUIF](../f/fuif.md) and [PIK](../p/pik.md) formats.

## How to recognise it

- Based on the [reference implementation](https://gitlab.com/wg1/jpeg-xl/-/blob/bdde644b94c125a15e532b2572b96306371a7d4e/lib/jxl/decode.cc), JPEG XL codestreams start with bytes `ff 0a`.
- Codestreams may also be wrapped in an ISOBMFF-based file format ([implementation](https://gitlab.com/wg1/jpeg-xl/-/blob/bdde644b94c125a15e532b2572b96306371a7d4e/tools/box/box.cc)). See [format overview](https://gitlab.com/wg1/jpeg-xl/-/blob/191cf7e134add38459a460624ddb5fe7a16a176c/doc/format_overview.md):
  - the first 4 bytes would be the size of the box (`00 00 00 0C`, meaning 12 bytes long),
  - the box ID would be `4A 58 4C 20` (in ASCII `JXL `) and
  - the box content would be the overall signature `0D 0A 87 0A`.

Names other tools give it: `JPEG XL codestream`, `JPEG XL bitmap`, `JPEG XL container`, `image/jxl`, `piped jpegxl sequence (jpegxl_pipe)`, `Animated JPEG XL (jpegxl_anim)`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Part 1, codestream, 1st edition | 2022 | An amendment the same year added profiles and levels; since withdrawn | [jpeg.org](https://jpeg.org/jpegxl/workplan.html) |
| Part 1, 2nd edition | 2024 | Current | [jpeg.org](https://jpeg.org/jpegxl/workplan.html) |
| Part 2, file format, 1st edition | 2021 | Later editions in 2024 and 2026; a fourth is in draft | [jpeg.org](https://jpeg.org/jpegxl/workplan.html) |
| Part 3, conformance | 2022, 2025 | | [jpeg.org](https://jpeg.org/jpegxl/workplan.html) |
| Part 4, reference software | 2022 | libjxl | [jpeg.org](https://jpeg.org/jpegxl/workplan.html) |

Files come in two forms: a bare codestream ([fmt/1484](https://pronom.nationalarchives.gov.uk/fmt/1484)) and a container ([fmt/1485](https://pronom.nationalarchives.gov.uk/fmt/1485)).

### Animation

Files can hold more than one frame, shown one after another. Animation is part of the first version of the standard. There is no separate signature: whether a file is animated is stated in the header.

libjxl's djxl and FFmpeg's `jpegxl_anim` demuxer read animations.

## What opens it

| Program | What it does |
|---|---|
| [pillow-jxl-plugin](https://pypi.org/project/pillow-jxl-plugin/), [jxlpy](https://pypi.org/project/jxlpy/) (Pillow plugins) | reads and writes |
| ImageMagick | reads and writes, with conditions |
| netpbm jpegxltopam | decodes the picture |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| [libjxl](https://github.com/libjxl/libjxl) (C++) | the reference library: reads and writes everything. Version 0.13.0, November 2026 |
| [jxl2png](https://github.com/Xelitan/jxl2png) | command-line converter to PNG, BMP, JPG and PNM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Committee Draft of JPEG XL](https://arxiv.org/abs/1908.03565) (2019-08)
- [ISO/IEC 18181](https://www.iso.org/standard/77977.html)
- [libjxl format overview](https://github.com/libjxl/libjxl/blob/191cf7e134add38459a460624ddb5fe7a16a176c/doc/format_overview.md): a readable description of the container and codestream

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
- [libjxl](https://github.com/libjxl/libjxl), the reference software
- [Reddit: GIMP 3 to support JPEG XL](https://www.reddit.com/r/jpegxl/comments/qcd0ao/gimp_3_to_support_jpeg_xl/) (not checked: the site refuses automated readers)

## Samples

- [dexvert samples: jpegXL](https://sembiance.com/fileFormatSamples/image/jpegXL/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): can be repacked without loss
- [FUIF](../f/fuif.md) and [PIK](../p/pik.md): the two formats it was built from

## Technical specification

From the [libjxl format overview](https://github.com/libjxl/libjxl/blob/191cf7e134add38459a460624ddb5fe7a16a176c/doc/format_overview.md):

- A bare codestream starts `FF 0A` and holds the picture only. The container is made of boxes, like MP4: a `jxlc` box holds the codestream, or several `jxlp` boxes hold it in pieces, each with a number of 4 bytes in front. Others can hold Exif and similar data, and `jbrd` what is needed to give back an original JPEG file.
- Everything needed to show the picture properly, including colour space and rotation, is in the codestream. Any rotation in the Exif data must be ignored.
- Pixels are stored either in a stated colour space (needed for lossless) or in XYB, a colour space the decoder converts from.
- The colour space is given by number or by a compressed ICC profile.
- A codestream has one or more frames. Frames with a duration make an animation; frames without one are layers.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XL), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/jpegXL.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpegXL.js)
- [jpeg.org: parts and editions](https://jpeg.org/jpegxl/workplan.html)
- [libjxl changelog](https://raw.githubusercontent.com/libjxl/libjxl/191cf7e134add38459a460624ddb5fe7a16a176c/CHANGELOG.md)
- Date of Animation: [Wikipedia: JPEG XL](https://en.wikipedia.org/wiki/JPEG_XL) (the file format became a standard on 13 October 2021)
- <https://raw.githubusercontent.com/libjxl/libjxl/191cf7e134add38459a460624ddb5fe7a16a176c/README.md>
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/2e805fa820716a8576a967d7dd919cbc56bd5345/libavformat/jpegxl_anim_dec.c>

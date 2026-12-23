---
id: openexr
name: "OpenEXR"
also_known_as: ["EXR"]
kinds: ["raster"]
extensions: ["exr"]
mime_types: []
platforms: []
developers: ["Industrial Light & Magic"]
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "OpenEXR"
  pronom: ["fmt/1001"]
  wikidata: []
  loc: []
  dexvert: ["exr"]
opened_by: "library"
status: researched
needs: []
---

# OpenEXR

Pictures with a very large range of brightness, used in films and computer graphics. Industrial Light & Magic made it in 1999 and released it to the public in 2003, with an open source library.

## How to recognise it

Files start with bytes `76 2F 31 01`.

Names other tools give it: `OpenEXR High Dynamic-Range bitmap`, `OpenEXR image data`, `image/x-exr`, `piped exr sequence (exr_pipe)`.

## Versions and variants

The number in the file is 2 for all of these.

| Version | Date | What changed | Source |
|---|---|---|---|
| First release | 2003 | Pictures in lines or tiles | [Wikipedia](https://en.wikipedia.org/wiki/OpenEXR) |
| 2.0 | April 2013 | [Deep data and several parts](../o/openexr-deep-multipart.md) | [Wikipedia](https://en.wikipedia.org/wiki/OpenEXR), [PRONOM fmt/1001](https://pronom.nationalarchives.gov.uk/fmt/1001) |
| 2.2 | August 2014 | DWA, a lossy way of packing | [Wikipedia](https://en.wikipedia.org/wiki/OpenEXR) |

The library goes on; version 3.5.5 is from November 2026.

## What opens it

| Program | What it does |
|---|---|
| [OpenEXR](https://openexr.com/) (C, C++) | the owner's own library; reads and writes |
| ImageMagick | reads and writes, if built with OpenEXR |
| image-rs | reads and writes |
| GDAL | decodes the picture |
| FFmpeg | decodes the picture |
| OpenImageIO | decodes the picture |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| GIMP | used by dexvert to convert |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenEXR file layout](https://openexr.com/en/latest/OpenEXRFileLayout.html), OpenEXR: the specification
- [Technical introduction to OpenEXR](https://openexr.com/en/latest/TechnicalIntroduction.html), OpenEXR
- [Wikipedia: OpenEXR](https://en.wikipedia.org/wiki/OpenEXR)

## Samples

- The IlmImf Library includes some samples files for testing.
- [dexvert samples: exr](https://sembiance.com/fileFormatSamples/image/exr/)

## Original software

None recorded yet.

## Related formats

- [OpenEXR deep and multipart](../o/openexr-deep-multipart.md)
- [Radiance HDR](../r/radiance-hdr.md): an older format for the same kind of picture

## Technical specification

The file begins with the number 20000630 and a version field. Next is a header made of named values, such as `compression`, `channels` and `dataWindow` (the area that has pixels). Then come a table of offsets and the blocks of pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OpenEXR>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OpenEXR), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/exr.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/exr.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 307
- <https://openexr.com/en/latest/OpenEXRFileLayout.html>
- <https://openexr.com/en/latest/news.html>

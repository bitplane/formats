---
id: openexr
name: "OpenEXR"
also_known_as: ["EXR", "OpenEXR deep", "OpenEXR multipart"]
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
| 2.0 | April 2013 | Deep data and several parts, see below | [Wikipedia](https://en.wikipedia.org/wiki/OpenEXR), [PRONOM fmt/1001](https://pronom.nationalarchives.gov.uk/fmt/1001) |
| 2.2 | August 2014 | DWA, a lossy way of packing | [Wikipedia](https://en.wikipedia.org/wiki/OpenEXR) |

The library goes on; version 3.5.5 is from November 2026.

### Deep data and several parts

Version 2.0 of the library added these two in April 2013. "Deep" pictures can have several values at different depths for one pixel, and "multipart" files hold several pictures. Such files begin with `76 2F 31 01`, like every OpenEXR file. The next four bytes are a little-endian number in which bit 11 stands for deep data and bit 12 for several parts.

OpenEXR's own library reads and writes them. OpenImageIO reads deep parts, by line and by tile.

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

- [Radiance HDR](../r/radiance-hdr.md): an older format for the same kind of picture

## Technical specification

The file begins with the number 20000630 and a version field. Next is a header made of named values, such as `compression`, `channels` and `dataWindow` (the area that has pixels). Then come a table of offsets and the blocks of pixels.

From the [file layout document](https://openexr.com/en/latest/OpenEXRFileLayout.html); numbers are little-endian:

- A named value is its name and its type, each ended by a 0, then the size of the value (4 bytes) and the value. A single 0 ends the header.
- Bit 9 of the version field stands for tiles.
- The table has one place for each block, 8 bytes, from the start of the file.
- A block has the number of its top row (4 bytes, with a sign, counted as in `dataWindow`), the length of its data (4) and the data. In tiled files it has the x and y of the tile and two numbers for its size level instead of the row.
- In a block the rows run from top to bottom. Each row holds all its channels one after another, in the order of their names in the alphabet (so B, G, R). `dataWindow` has the first and last column and row, both part of the picture, so the width is last - first + 1.
- Rows per block: 1 for no packing, RLE and ZIPS; 16 for ZIP and PXR24; 32 for PIZ, B44 and DWAA; 256 for DWAB.
- If packing doesn't make a block smaller, it is stored plain. So a block whose length is that of the plain pixels isn't packed. The document doesn't describe the packings; the library's source does.

### Deep data and several parts

A file with several parts has one header for each, and an empty header after the last. Every block of pixels then begins with the number of its part. In a deep part, each block also has a table that says how many values each pixel has.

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
- Date of Deep data and several parts: <https://en.wikipedia.org/wiki/OpenEXR>
- [oiio: `src/openexr.imageio/exrinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/openexr.imageio/exrinput.cpp)

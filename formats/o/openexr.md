---
id: openexr
name: "OpenEXR"
also_known_as: []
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
status: draft
needs: ["versions"]
---

# OpenEXR

OpenEXR (also known as EXR or IlmImf) is a raster image file format developed by Industrial Light & Magic. It supports high dynamic range images. It usually uses 16-bit "half precision" floating point samples, though other sample formats are also supported.

## How to recognise it

Files start with bytes `76 2F 31 01`.

Names other tools give it: `OpenEXR High Dynamic-Range bitmap`, `OpenEXR image data`, `image/x-exr`, `piped exr sequence (exr_pipe)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| OpenEXR | 2 | [fmt/1001](https://pronom.nationalarchives.gov.uk/fmt/1001) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |
| image-rs | reads and writes |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| abydosconvert | decodes the picture |
| iconvert | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- The IlmImf Library, a.k.a. The OpenEXR source distribution (C++): [OpenEXR Downloads](http://www.openexr.com/downloads.html) → openexr-x.x.x.tar.gz, ilmbase-x.x.x.tar.gz
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

The written documentation is unofficial. The format is defined as "whatever the IlmImf Library reads and writes."
- [Technical Introduction to OpenEXR](http://www.openexr.com/TechnicalIntroduction.pdf)
- [OpenEXR File Layout](http://www.openexr.com/openexrfilelayout.pdf)

### More links

- [OpenEXR home page](http://www.openexr.com/)
- [Wikipedia article](https://en.wikipedia.org/wiki/OpenEXR)

## Samples

- The IlmImf Library includes some samples files for testing.
- [dexvert samples: exr](https://sembiance.com/fileFormatSamples/image/exr/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

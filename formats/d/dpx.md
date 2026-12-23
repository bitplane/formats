---
id: dpx
name: "DPX"
also_known_as: []
kinds: ["raster"]
extensions: ["dpx"]
mime_types: []
platforms: []
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "DPX"
  pronom: ["fmt/193", "fmt/541"]
  wikidata: []
  loc: ["fdd000178"]
  dexvert: ["dpx"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# DPX

DPX (or SMPTE DPX, Digital Picture Exchange, Digital Moving-Picture Exchange) is an image file format intended as an intermediate format for video editing. A video would be composed of many DPX files, each containing one frame.

## How to recognise it

Files begin with ASCII characters "`SDPX`" (big-[endian](https://fileformats.archiveteam.org/wiki/Endianness) DPX), or "`XPDS`" (little-endian DPX).

Names other tools give it: `DPX image data`, `image/dpx`, `piped dpx sequence (dpx_pipe)`, `DPX :dpx:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Digital Moving Picture Exchange Bitmap | 1.0 | [fmt/193](https://pronom.nationalarchives.gov.uk/fmt/193) |
| Digital Moving Picture Exchange Bitmap | 2.0 | [fmt/541](https://pronom.nationalarchives.gov.uk/fmt/541) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [SMPTE 268M-1994](http://www.simplesystems.org/users/bfriesen/dpx/S268M_Revised.pdf): DPX 2.0 proposed standard

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Digital_Picture_Exchange)
- [Some DPX-related documents](http://www.simplesystems.org/users/bfriesen/dpx/)
- [DPX File Format Summary](https://www.fileformat.info/format/dpx/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [Digital_LAD_dpx.zip](http://motion.kodak.com/motion/uploadedFiles/Digital_LAD_dpx.zip)
- [cineon-dpx.zip](http://www.simplesystems.org/users/bfriesen/dpx/cineon-dpx.zip)
- [dexvert samples: dpx](https://sembiance.com/fileFormatSamples/image/dpx/)

## Original software

None recorded yet.

## Related formats

- [Cineon](../c/cineon.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: SMPTE 268M-1994, <https://en.wikipedia.org/wiki/Digital_Picture_Exchange>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DPX), CC0
- ffmpeg decoder/demuxer list
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/dpx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dpx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 111

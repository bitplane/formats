---
id: dpx
name: "DPX"
also_known_as: []
kinds: ["raster"]
extensions: ["dpx"]
mime_types: []
platforms: []
developers: ["Kodak", "SMPTE"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "DPX"
  pronom: ["fmt/193", "fmt/541"]
  wikidata: []
  loc: ["fdd000178"]
  dexvert: ["dpx"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# DPX

DPX (Digital Picture Exchange) is an image format for film and video work, standardised by SMPTE. A film scan or a video is kept as many DPX files, one for each frame. It grew out of Kodak's [Cineon](https://fileformats.archiveteam.org/wiki/Cineon) format.

## How to recognise it

Files begin with ASCII characters "`SDPX`" (big-[endian](https://fileformats.archiveteam.org/wiki/Endianness) DPX), or "`XPDS`" (little-endian DPX).

Names other tools give it: `DPX image data`, `image/dpx`, `piped dpx sequence (dpx_pipe)`, `DPX :dpx:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | February 1994 | first standard, SMPTE 268M-1994 | [Wikipedia: Digital Picture Exchange](https://en.wikipedia.org/wiki/Digital_Picture_Exchange) |
| 2.0 | 2003 | improved standard, SMPTE 268M-2003 | [Wikipedia: Digital Picture Exchange](https://en.wikipedia.org/wiki/Digital_Picture_Exchange) |
| ST 268-1 | 2014 | adds ADX, for the Academy colour system | [Wikipedia: Digital Picture Exchange](https://en.wikipedia.org/wiki/Digital_Picture_Exchange) |
| ST 268-2 | 2018 | adds high dynamic range and wide colour | [Wikipedia: Digital Picture Exchange](https://en.wikipedia.org/wiki/Digital_Picture_Exchange) |

Files can be big-endian or little-endian. PRONOM: 1.0 [fmt/193](https://pronom.nationalarchives.gov.uk/fmt/193), 2.0 [fmt/541](https://pronom.nationalarchives.gov.uk/fmt/541).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ffmpeg | decodes the picture |
| OpenImageIO | decodes the picture |
| wuimg | decodes the picture |
| abydos | listed by the ArchiveTeam wiki; dexvert's notes say it failed to give a picture |
| XnView | named in its format list, depth unknown |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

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
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/dpx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dpx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 111
- [Wikipedia: Digital Picture Exchange](https://en.wikipedia.org/wiki/Digital_Picture_Exchange)

---
id: pbm-pgm-ppm
name: "PBM / PGM / PPM (Netpbm)"
also_known_as: ["PNM"]
kinds: ["raster"]
extensions: ["pbm", "pgm", "ppm", "pnm"]
mime_types: []
platforms: []
developers: ["Jef Poskanzer"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["fmt/406", "fmt/407", "fmt/408", "fmt/409"]
  wikidata: []
  loc: []
  dexvert: ["pbm", "pgm", "ppm"]
opened_by: "library"
status: researched
needs: []
---

# PBM / PGM / PPM (Netpbm)

Three very simple picture formats: PBM for black and white, PGM for grey and PPM for colour. Together they are called PNM. Jef Poskanzer invented PBM in the 1980s so that a picture could be sent in an email; the first tools, Pbmplus, came out in 1988.

## How to recognise it

The first two characters are `P` and a digit:

| Format | Text ("plain") | Binary ("raw") |
|---|---|---|
| PBM | `P1` | `P4` |
| PGM | `P2` | `P5` |
| PPM | `P3` | `P6` |

`P7` is the later [PAM](../p/portable-arbitrary-map.md) format.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Plain PBM | 1980s | the first form, all text | [Netpbm: PBM](https://netpbm.sourceforge.net/doc/pbm.html), [Wikipedia](https://en.wikipedia.org/wiki/Netpbm) |
| Raw forms | not found | binary pixels, now the normal kind | same |
| Large values | April 2000 | raw PGM and PPM may have values above 255, two bytes each | [Netpbm: PGM](https://netpbm.sourceforge.net/doc/pgm.html) |
| Several pictures per file | July 2000 | raw files may hold a sequence | same |

PRONOM: [fmt/406](https://pronom.nationalarchives.gov.uk/fmt/406) and [fmt/407](https://pronom.nationalarchives.gov.uk/fmt/407) (PGM binary, text), [fmt/408](https://pronom.nationalarchives.gov.uk/fmt/408) (PPM binary), [fmt/409](https://pronom.nationalarchives.gov.uk/fmt/409) (PBM binary).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| Netpbm | reads and writes every form; the format owner's own tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Netpbm's specifications: [PBM](https://netpbm.sourceforge.net/doc/pbm.html), [PGM](https://netpbm.sourceforge.net/doc/pgm.html), [PPM](https://netpbm.sourceforge.net/doc/ppm.html)
- [GDAL: PNM driver](https://gdal.org/drivers/raster/pnm.html)
- [PBM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPBM%2FPBM.TXT) and [PGM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPBM%2FPGM.TXT) and [PPM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPBM%2FPPM.TXT): manual pages, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: pbm](https://sembiance.com/fileFormatSamples/image/pbm/)
- [dexvert samples: pgm](https://sembiance.com/fileFormatSamples/image/pgm/)
- [dexvert samples: ppm](https://sembiance.com/fileFormatSamples/image/ppm/)
- [MARBLES.PBM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPBM%2FMARBLES.PBM), [MARBLES.PPM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPBM%2FMARBLES.PPM), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [Netpbm](https://netpbm.sourceforge.net/), successor to Pbmplus

## Related formats

- [Portable Arbitrary Map (PAM)](../p/portable-arbitrary-map.md): the later general format, magic number `P7`

## Technical specification

The header is text: the two-character type, width, height and, except in PBM, the highest value a sample can have (up to 65535). Fields are separated by white space, and `#` starts a comment. Raw PGM and PPM use one byte per sample, or two when the highest value is above 255. Plain files write every sample as a decimal number, or as 0 and 1 in PBM, with lines of 70 characters at most. Nothing is compressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Netpbm>
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/pbm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pbm.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 354
- [dexvert: `src/format/image/ppm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ppm.js)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996

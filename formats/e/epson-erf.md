---
id: epson-erf
name: "Epson ERF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["erf"]
mime_types: []
platforms: []
developers: ["Epson"]
first_released: "2004"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: "Epson ERF"
  pronom: ["fmt/641"]
  wikidata: []
  loc: []
  dexvert: ["erf"]
opened_by: "library"
status: researched
needs: []
---

# Epson ERF

ERF is the raw photo format of Epson's R-D1 digital rangefinder cameras.

## How to recognise it

Extension `.erf`. A TIFF file.

Names other tools give it: `Epson Raw Image Format`.

## Versions and variants

Cameras: R-D1 (March 2004) and R-D1s (March 2006), then R-D1x. Differences between their files were not found. PRONOM: [fmt/641](https://pronom.nationalarchives.gov.uk/fmt/641).

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the picture |
| ImageMagick | reads through other raw libraries |
| abydosconvert, darktable | used by dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [RAW-Samples: Epson](http://www.rawsamples.ch/index.php/en/epson)
- [dexvert samples: erf](https://sembiance.com/fileFormatSamples/image/erf/)

## Original software

- Epson R-D1 cameras

## Related formats

- [TIFF/EP](../t/tiff-ep.md): the format it is based on

## Technical specification

What the ArchiveTeam wiki says:

### Organization

Epson ERF files are [TIFF/EP](../t/tiff-ep.md) files. CFA data is in the primary subIFD from IFD0. Thumbnail is 8RGB in IFD0. Exif is attached to the ExifIFD of IFD0.

### Compression

The CFA image date is "compressed", bit packed. The Compression value in the CFA subIFD is set to 32769.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Epson_ERF), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/erf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/erf.js)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- Date: [Wikipedia: Epson R-D1](https://en.wikipedia.org/wiki/Epson_R-D1)

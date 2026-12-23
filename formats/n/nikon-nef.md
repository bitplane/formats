---
id: nikon-nef
name: "Nikon NEF"
also_known_as: ["Nikon Electronic Format"]
kinds: ["camera raw"]
extensions: ["nef"]
mime_types: []
platforms: []
developers: ["Nikon"]
first_released: "1999"
date_basis: "sourced; the year of the Nikon D1, an early camera whose raw files LibRaw reads"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nikon"]
opened_by: "library"
status: researched
needs: []
---

# Nikon NEF

Raw photos from Nikon's digital cameras: the measurements of the sensor with the camera's settings, before they are made into a picture. Nikon calls it the Nikon Electronic Format.

## How to recognise it

It is a TIFF file, so it begins with `4D 4D 00 2A`, or with `49 49 2A 00` from some cameras such as the Coolpix 5700. The extension is `.nef`.

Names other tools give it: `Nikon raw image`.

## Versions and variants

There are no version numbers. The cameras pack the pixels in different ways, and ExifTool lists these:

| Version | Date | What changed | Source |
|---|---|---|---|
| Not packed | not found | Also as 12 bits | [ExifTool](https://exiftool.org/TagNames/Nikon.html) |
| Lossy | not found | Two types | [ExifTool](https://exiftool.org/TagNames/Nikon.html) |
| Lossless | not found | | [ExifTool](https://exiftool.org/TagNames/Nikon.html) |
| High Efficiency, High Efficiency* | not found | New cameras such as the Z 8 and Z 9 | [ExifTool](https://exiftool.org/TagNames/Nikon.html), [LibRaw](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/Changelog.txt) |

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the pictures. High Efficiency was added in its snapshot of November 2026, for the Z 6III, Z 8, Z 9 and Z f |
| ImageMagick | reads, with LibRaw or another program |
| darktable | reads |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| Bio-Formats | reads some |
| ExifTool | reads and changes the notes, not the pixels |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nikon Electronic Format](https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/nikon-electronic-format-nef), Nikon: a description for photographers
- [NEF file format description](http://lclevy.free.fr/nef/), by Laurent Clévy, 2009: the layout
- [Nikon tags](https://exiftool.org/TagNames/Nikon.html), ExifTool

## Samples

- [dexvert samples: nikon](https://sembiance.com/fileFormatSamples/image/nikon/)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the file around it
- [Nikon NRW](../n/nikon-nrw.md): raw photos from Nikon's compact cameras
- [DNG](../d/dng.md): Adobe's open raw format

## Technical specification

From Laurent Clévy's description. The first directory of the TIFF file has a small picture of 160×120. Most files have two more directories: one with the whole picture as an ordinary JPEG, and one with the raw data.

Nikon's own notes (MakerNote) say how the pixels are packed, and have the curve that is needed to unpack them. The colour balance is scrambled in newer cameras. The camera's serial number and its count of pictures taken are the key.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- Nikon gives no public description of the layout. The descriptions above were made by studying files.
- The Wikipedia page on the D1 gives the year of the camera but does not mention NEF. LibRaw's list of cameras has the D1.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nikon_D1>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/nikon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nikon.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 297
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/nikon-electronic-format-nef>
- <http://lclevy.free.fr/nef/>
- <https://exiftool.org/TagNames/Nikon.html>
- [LibRaw: list of cameras](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/tables/cameralist.cpp)
- [Bio-Formats: NEF](https://bio-formats.readthedocs.io/en/stable/formats/nef.html)

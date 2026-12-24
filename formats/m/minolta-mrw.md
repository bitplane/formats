---
id: minolta-mrw
name: "Minolta MRW"
also_known_as: ["Minolta RAW"]
kinds: ["camera raw"]
extensions: ["mrw"]
mime_types: ["image/x-minolta-mrw"]
platforms: []
developers: ["Minolta", "Konica Minolta"]
first_released: "2001"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mrw"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# Minolta MRW

Raw pictures from Minolta and Konica Minolta digital cameras, beginning with the DiMAGE 7 in 2001.

## How to recognise it

Begins with `00 4D 52 4D` (`MRM` after a zero byte). The extension is `.mrw`.

Names other tools give it: `Minolta RAW`, `Minolta Dimage camera raw`, `Minolta Dimage RAW image`, `image/x-minolta-mrw`.

## Versions and variants

The layout is the same in all cameras, but the pixels differ:

| Cameras | Pixels |
|---|---|
| DiMAGE 5, 7, 7i, 7Hi | 12 bits, each in two bytes |
| DiMAGE A1, A2 | 12 bits, two pixels in three bytes |
| DiMAGE A200 | the colours are in another order |

Source: [Jelínek](http://www.dalibor.cz/software/minolta-raw-mrw-file-format).

## What opens it

| Program | What it does |
|---|---|
| Minolta DiMAGE Viewer Utility (DIVU) | the maker's own program |
| LibRaw | reads the raw picture |
| ImageMagick, darktable | read it with raw libraries |
| abydosconvert, XnView | read it, or name it in a format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Minolta RAW (MRW) file format](http://www.dalibor.cz/software/minolta-raw-mrw-file-format), by Dalibor Jelínek, 2002 to 2005. It was worked out from files, not published by Minolta

## Samples

- [dexvert samples: mrw](https://sembiance.com/fileFormatSamples/image/mrw/)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): used inside for the camera's settings
- [Minolta MDC](../m/minolta-mdc.md): an older raw format

## Technical specification

Big-endian. A file is a row of blocks. Each has a name of four bytes (the first is zero), a length of four bytes, and data.

| Block | Meaning |
|---|---|
| `MRM` | holds all the other blocks; the pixels begin right after it |
| `PRD` | sizes, bits per pixel, packed or not, order of the colours |
| `TTW` | a small TIFF with the camera's settings and a preview |
| `WBG` | white balance |
| `RIF` | the user's settings for sharpness and colour |
| `PAD` | zeros |

The length of a block doesn't count its name and length. So the pixels begin at the length of `MRM` plus 8.

In the data of `PRD`, the version of the camera is at offset 0 (8 bytes). The height and width of the sensor are at 8 and 10, and those of the finished picture at 12 and 14, 2 bytes each. At offset 16 are the bits stored and used per pixel, 1 byte each, then `52` for plain pixels or `59` for packed ones (hexadecimal). At 22 the order of the colours is 1 for RG, GB and 4 for GB, RG (A200).

Rows have the width of the sensor. In packed files two pixels `123` and `456` are stored as `12 34 56`.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Minolta_Dimage_7_series>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/mrw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mrw.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 281
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <http://www.dalibor.cz/software/minolta-raw-mrw-file-format>
- [libraw: `src/metadata/minolta.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/minolta.cpp)

---
id: sinar-ia
name: "Sinar IA camera raw"
also_known_as: []
kinds: ["raster", "camera raw"]
extensions: ["ia", "br", "wr"]
mime_types: []
platforms: []
developers: ["Sinar"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Sinar IA camera raw

The raw file of the Sinar emotion digital backs for large and medium format cameras. The camera's makers took the container of the game Doom, a WAD file, and put a description, a small picture and the raw pixels in it. Files with a dark and a white picture for the correction belong to each shot.

## How to recognise it

The file starts with `PWAD`, like an add-on file for Doom. Its directory names the parts `META`, `THUMB` and `RAW0`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `.IA` | The shot, with one block `RAW0` | [Maximilian Golub](https://blog.maxg.io/reverse-engineering-the-sinar-ia-raw-file-format/) |
| `.BR` | Dark pictures, in the blocks `BLACK0` and `BLACK1` | [IAtoDNG](https://github.com/mgolub2/IAtoDNG/blob/31e115196e154eae8f12ff5cf8d4b7ab30797c51/src/iatodng/sinar_ia.py) |
| `.WR` | White picture | [Maximilian Golub](https://blog.maxg.io/reverse-engineering-the-sinar-ia-raw-file-format/) |

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/misc_parsers.cpp) | library for camera raw files; reads the pixels and the small picture |
| [IAtoDNG](https://github.com/mgolub2/IAtoDNG/blob/31e115196e154eae8f12ff5cf8d4b7ab30797c51/src/iatodng/sinar_ia.py) | turns the files into DNG, with the dark picture taken off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reverse engineering the Sinar IA raw file format](https://blog.maxg.io/reverse-engineering-the-sinar-ia-raw-file-format/) by Maximilian Golub: how the parts were found, with offsets.
- [sinar_ia.py](https://github.com/mgolub2/IAtoDNG/blob/31e115196e154eae8f12ff5cf8d4b7ab30797c51/src/iatodng/sinar_ia.py), his converter, and [parse_sinar_ia in LibRaw](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/misc_parsers.cpp).

## Samples

None recorded yet.

## Original software

- Sinar's CaptureShop, eXposure, emotionDNG and CaptureFlow are named by Golub as programs for these files. No download was looked for.

## Related formats

- [Sinar CaptureShop STI](../s/sinar-captureshop-sti.md), another format of the same maker.
- [DNG](../d/dng.md), to which the files can be turned.

## Technical specification

All numbers have the low byte first.

**Container.** `PWAD`, number of parts (32 bits), offset of the directory (32 bits). Each directory entry has 16 bytes: offset (32 bits), size (32 bits) and a name of 8 bytes. A short name is filled with bytes 00 or A5.

**META, 512 bytes.** The known fields:

| Offset | Size | Content |
| --- | --- | --- |
| 4 | 4 | Number of shots taken with the back |
| 20 | 64 | Name of maker and camera as text (Golub reads 44 bytes) |
| 84 | 2 | Width of the raw picture |
| 86 | 2 | Height of the raw picture |
| 92 | 2 | Width of the small picture |
| 94 | 2 | Height of the small picture |
| 100 | 2 | White balance: 0 flash, 1 neon, 2 tungsten, 3 shadow, 4 sun, 5 cloudy, 6 unknown, 7 by hand |
| 104 | 4 | Measured exposure time in microseconds |
| 108 | 64 | Name of the file with the dark picture |
| 172 | 64 | Name of the file with the white picture; may be empty |
| 252 | 4 | ISO speed |
| 272 | 16 | Serial number; starts with the model, `e22` or `e75` |
| 344 | 4 | Exposure time set by the user, in microseconds |
| 352 | 2 | Aperture × 256 |
| 356 | 4 | Focal length in mm × 1,000 |

**RAW0.** The pixels of the sensor as 16-bit numbers without packing or gaps, 14 bits used. The two models known to IAtoDNG give 5,344 × 4,008 (emotion 22) and 6,668 × 4,992 pixels (emotion 75), with a red, green, green, blue colour filter.

**THUMB.** Red, green and blue bytes without packing.

**BLACK0 and BLACK1** have the size of the raw picture. IAtoDNG takes `BLACK1` off the picture and uses the difference between the two to find bad pixels.

## Open questions and notes

- The sizes of the small picture differ: LibRaw takes them from `META`, while Golub tried 356 × 476 and wrote that his picture wasn't quite right.

## Sources

- Date: no source
- [Reverse engineering the Sinar IA raw file format](https://blog.maxg.io/reverse-engineering-the-sinar-ia-raw-file-format/)
- [sinar_ia.py](https://github.com/mgolub2/IAtoDNG/blob/31e115196e154eae8f12ff5cf8d4b7ab30797c51/src/iatodng/sinar_ia.py)
- [parse_sinar_ia in LibRaw](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/misc_parsers.cpp)

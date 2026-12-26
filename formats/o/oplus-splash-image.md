---
id: oplus-splash-image
name: "OPlus splash image"
also_known_as: ["OPPO splash image", "OnePlus splash image", "Realme splash image"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["img"]
mime_types: []
platforms: ["Android"]
developers: ["OPlus"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "official document"]
---

# OPlus splash image

The start logos of phones by OPPO, OnePlus and Realme with a Qualcomm chip. The file holds a set of named BMP pictures.

## How to recognise it

`SPLASH LOGO!` at 16384 (0x4000). The bytes before it are filling.

## Versions and variants

- Pictures as they are, or each packed with gzip

## What opens it

| Program | What it does |
|---|---|
| - [Magic Splash Wand](https://github.com/mlgmxyysd/magic-splash-wand) | takes the pictures out and puts new ones in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Magic Splash Wand, [README.md](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/README.md) and [splash_oplus.php](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/splash_oplus.php): description and code of reader and writer

## Samples

None recorded yet.

## Original software

Comes with the software of the phone.

## Related formats

- [Qualcomm splash image](../q/qualcomm-splash-image.md), the kind of the chip maker
- [BMP](../b/bmp.md)

## Technical specification

Numbers are 4 bytes with the low byte first. The places are counted from the start of the file.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 0x4000 | filling |
| 0x4000 | 12 | `SPLASH LOGO!` |
| 0x400C | 4 × 64 | four texts that describe the file |
| 0x410C | 4 | number of pictures |
| 0x4110 | 4 | version |
| 0x4114 | 4 | width |
| 0x4118 | 4 | height |
| 0x411C | 4 | 1 if the pictures are packed with gzip |
| 0x4120 | 128 each | the list of pictures |

An entry of the list:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | place of the data, counted from 0x8000 |
| 4 | 4 | size of the picture after unpacking |
| 8 | 4 | size of the data in the file |
| 12 | 116 | name without extension, filled with zeros |

The data begins at 0x8000. After gzip, if it is used, each piece is a complete [BMP](../b/bmp.md) file.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [README.md](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/README.md)
- [splash_oplus.php](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/splash_oplus.php)

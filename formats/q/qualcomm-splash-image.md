---
id: qualcomm-splash-image
name: "Qualcomm splash image"
also_known_as: ["splash.img"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["img"]
mime_types: []
platforms: ["Android"]
developers: ["Qualcomm"]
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

# Qualcomm splash image

The logos that a phone with a Qualcomm chip shows while it starts. The file is written straight into a partition of the phone and can hold several pictures.

## How to recognise it

`SPLASH!!` at the start.

## Versions and variants

- Pictures without packing (type 0) and with run lengths (type 1, called RLE24)
- Phones of OPPO, OnePlus and Realme have their own kind, [OPlus splash image](../o/oplus-splash-image.md)

## What opens it

| Program | What it does |
|---|---|
| - [Magic Splash Wand](https://github.com/mlgmxyysd/magic-splash-wand) | takes the pictures out and puts new ones in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Magic Splash Wand, [README.md](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/README.md) and [splash.php](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/splash.php): description and code of reader and writer

## Samples

None recorded yet.

## Original software

Comes with the software of the phone.

## Related formats

- [OPlus splash image](../o/oplus-splash-image.md)
- [HTC splashscreen](../h/htc-splashscreen.md)

## Technical specification

Numbers are 4 bytes with the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | `SPLASH!!` |
| 8 | 4 | number of pictures |
| 12 | 20 each | the list of pictures |

An entry of the list:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | type: 1 for run lengths. The reader takes every other value as not packed |
| 12 | 4 | size of the data in blocks of 512 bytes |
| 16 | 4 | place of the data in bytes, counted from the start of the file |

The head fills 512 bytes, so the first picture begins at 512.

**Not packed:** three bytes for each pixel in the order blue, green, red, row by row from the top, without padding.

**Run lengths:** a byte c starts each piece. Its lower 7 bits plus 1 give the number of pixels n.

- If bit 7 is set, one pixel of 3 bytes (blue, green, red) follows and is repeated n times.
- Otherwise n pixels of 3 bytes follow.

A piece ends at the latest at the end of a row: the reader goes to the next row only when a piece ends exactly there. The data ends when width × height pixels are done. The rest of the last block is filling.

## Open questions and notes

- The loops of the reader run until there are more pixels than width × height, so they look one pixel or one piece too far. That looks like a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [README.md](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/README.md)
- [splash.php](https://github.com/mlgmxyysd/magic-splash-wand/blob/efd4200be7d6f3556fe5c53bd667ccd4a918f0e8/splash.php)

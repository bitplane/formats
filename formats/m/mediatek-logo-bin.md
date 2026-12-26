---
id: mediatek-logo-bin
name: "MediaTek logo.bin"
also_known_as: ["MTK logo partition"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["bin"]
mime_types: []
platforms: ["Android"]
developers: ["MediaTek"]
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
needs: ["date", "samples", "documentation"]
---

# MediaTek logo.bin

The start pictures of Android phones with chips by MediaTek: the maker's logo, the pictures for charging, digits and parts of a battery. The file is a copy of a part of the phone's memory called `logo`.

## How to recognise it

The letters `LOGO` or `logo` stand at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| mtk-android-logo | a script by the author of the document, takes the file apart and puts it together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on logo.bin and the start animation](https://rigacci.org/wiki/doku.php/doc/appunti/android/logo_bootanimation) on rigacci.org, 2019

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 512 | header of MediaTek; letters at 8 |
| 512 | 4 | number of pictures n |
| 516 | 4 | size of all that follows the header |
| 520 | 4 × n | offset of each picture, counted from 512 |
| | | pictures |

The first offset is 8 + 4 × n. Each picture is packed by itself with zlib. Unpacked it is a plain list of pixels, row by row.

**The file doesn't tell the width, the height or the kind of pixels.** The largest pictures fill the screen. Comparing their size with that of the screen gives the bytes for a pixel: 4 in the phone described, as blue, green, red, opacity. Other phones have 2 bytes (5 bits blue, 6 green, 5 red).

## Open questions and notes

- The sizes of the small pictures have to be guessed.
- This rests on one document. No search for a second one was made.

## Sources

- Date: no source
- [Notes on logo.bin and the start animation](https://rigacci.org/wiki/doku.php/doc/appunti/android/logo_bootanimation)

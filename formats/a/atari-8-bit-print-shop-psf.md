---
id: atari-8-bit-print-shop-psf
name: "Atari 8-bit Print Shop PSF"
also_known_as: ["PSF"]
kinds: ["raster"]
extensions: ["psf"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Broderbund"]
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit Print Shop PSF

A small black and white picture for The Print Shop on Atari 8-bit computers, a program for cards, signs and banners.

## How to recognise it

There is no signature. RECOIL accepts files of 572 to 640 bytes. The extension `.psf` has other uses too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain 88 by 52 black-and-white picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodePsf`
- [The Print Shop](http://justsolve.archiveteam.org/wiki/The_Print_Shop) on the ArchiveTeam wiki: clip art of the same size, 88×52 pixels in 572 bytes, in files with other extensions. It doesn't name `.psf`

## Samples

None recorded yet.

## Original software

- The Print Shop, Broderbund, Atari 8-bit, disk images at [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Print%20Shop%2C%20The): version 1, [side 1](https://atarionline.pl/utils/2.%20Grafika/Print%20Shop%2C%20The/Print%20Shop%2C%20The%20%28v1%2Cs1%29.atr) and [side 2](https://atarionline.pl/utils/2.%20Grafika/Print%20Shop%2C%20The/Print%20Shop%2C%20The%20%28v1%2Cs2%29.atr)
- Three disks of its Graphics Library on the same page, for example [Graphics Library 1](https://atarionline.pl/utils/2.%20Grafika/Print%20Shop%2C%20The/Print%20Shop%2C%20The%20%28Graphics%20Library%201%29.atr)
- [Graphics Library 1](https://archive.org/details/cssa8d_Print_Shop_Graphics_Library_1_1985_Broderbund_Software_US), 1985, another disk image

## Related formats

- [The Print Shop](../t/the-print-shop.md): other files of the same program

## Technical specification

From RECOIL's source. The picture has 88 × 52 pixels, one bit per pixel, 11 bytes per row, 572 bytes in all. A set bit is black. What may follow is unknown.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 16558](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16558)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodePsf`
- [The Print Shop](http://justsolve.archiveteam.org/wiki/The_Print_Shop)
- Developer: [Graphics Library 1](https://archive.org/details/cssa8d_Print_Shop_Graphics_Library_1_1985_Broderbund_Software_US) on archive.org

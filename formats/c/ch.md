---
id: ch
name: "CH$"
also_known_as: ["CHR$"]
kinds: ["raster"]
extensions: ["ch$"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~1995"
date_basis: "estimate, with a sourced limit of <=2018"
registry_ids:
  just_solve: "CH$"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxCHR"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# CH$

A picture for the ZX Spectrum of any size, cut into squares of 8 × 8 pixels. It can hold two pictures that are shown in turn, so that their colours mix.

## How to recognise it

The file starts with the letters `chr$`. The extension is `.ch$`.

## Versions and variants

The byte at offset 6 is 9 for one picture and 18 for two.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header chr$, cells of 9 or 18 bytes, one or two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeChrd`

## Samples

- [dexvert samples: zxCHR](https://sembiance.com/fileFormatSamples/image/zxCHR/)

## Original software

None recorded yet.

## Related formats

- [Border Screen by Trefi](../b/bsp-zx-spectrum.md): another format with two mixed pictures

## Technical specification

From RECOIL's source. The header has 7 bytes: the four letters, the width and the height in squares, and the bytes per square. Each square follows with 8 bytes of pixels, one bit each, and one byte with its two colours. If there are two pictures, the square of the second comes right after that of the first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 4.2.0, 20 February 2018)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CH%24), CC0
- [recoil: `recoil.fu` line 7121](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7121)

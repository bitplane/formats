---
id: border-screen
name: "Border Screen"
also_known_as: ["BSC", "BMC4"]
kinds: ["raster"]
extensions: ["bsc", "bmc4"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2018"
registry_ids:
  just_solve: "Border Screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxBorderScreen"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Border Screen

A picture for the ZX Spectrum that also covers the border, the frame around the usual screen area that normally has only one colour.

## How to recognise it

There is no signature. A `.bsc` file has exactly 11,136 bytes and a `.bmc4` file has 11,904.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.bsc` | not found | Usual colours, one pair for 8 × 8 pixels | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.bmc4` | not found | One pair of colours for 8 × 4 pixels | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screen with its border, two sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBsc`

## Samples

- [dexvert samples: zxBorderScreen](https://sembiance.com/fileFormatSamples/image/zxBorderScreen/)

## Original software

None recorded yet.

## Related formats

- [BSP (ZX Spectrum)](../b/bsp-zx-spectrum.md): another format for screens with a border

## Technical specification

From RECOIL's source. The picture with its border has 384 × 304 pixels; the middle part has 256 × 192. First comes an ordinary screen: 6,144 bytes of pixels, then 768 bytes of colours. The `.bmc4` file has a second set of 768 bytes for the lower half of each square. The rest is the border: each byte has two colours of 3 bits, each for 8 pixels side by side.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 4.2.0, 20 February 2018)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Border_Screen), CC0
- [recoil: `recoil.fu` line 7077](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7077)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)

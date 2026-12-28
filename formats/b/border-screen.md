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
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads both kinds |
| [zx-image](https://github.com/moroz1999/zx-image) | turns both kinds into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBsc`
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): both kinds and the border, byte by byte
- zx-image: [bsc.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/bsc.md) and [bmc4.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/bmc4.md); the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- [dexvert samples: zxBorderScreen](https://sembiance.com/fileFormatSamples/image/zxBorderScreen/)

## Original software

Not found. The titles on archive.org gave nothing, and the sources of this page name no program that makes these files.

## Related formats

- [BSP (ZX Spectrum)](../b/bsp-zx-spectrum.md): another format for screens with a border

## Technical specification

The whole picture with its border has 384 × 304 pixels. The middle part has 256 × 192. The border is 64 rows high above, 48 below, and 64 pixels wide on the left and right. RECOIL and SpectraLab agree on all of this.

| Offset in `.bsc` | Offset in `.bmc4` | Size | Content |
| --- | --- | --- | --- |
| 0 | 0 | 6,144 | pixels of the middle part, rows in the mixed order of a [normal screen](../s/scr-zx-spectrum.md) |
| 6,144 | 6,144 | 768 | colours; in `.bmc4` for the upper four rows of each square |
| – | 6,912 | 768 | colours for the lower four rows of each square |
| 6,912 | 7,680 | 1,536 | border above: 64 rows of 24 bytes |
| 8,448 | 9,216 | 1,536 | border at the sides: 192 rows of 8 bytes, 4 for the left side and 4 for the right |
| 9,984 | 10,752 | 1,152 | border below: 48 rows of 24 bytes |

Border rows are in plain order from top to bottom. A border byte has two colours, each for 8 pixels: bits 0–2 are the left one and bits 3–5 the right one. Bits 6 and 7 aren't used, so the border has no bright colours.

## Open questions and notes

- zx-image's text gives the upper and lower border as 56 rows each plus 8 more. The full height is the same, 304 rows.
- The file can hold more than the computer can show: a new border colour on the real machine lasts for at least 24 pixels (SpectraLab's guide).

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 4.2.0, 20 February 2018)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Border_Screen), CC0
- [recoil: `recoil.fu` line 7077](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7077)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [bsc.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/bsc.md)
- [bmc4.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/bmc4.md)

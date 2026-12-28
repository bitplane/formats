---
id: ch
name: "CH$"
also_known_as: ["CHR$"]
kinds: ["raster"]
extensions: ["ch$", "chr$", "ch-"]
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
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads both kinds |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeChrd`
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the header and the order of the squares
- [zx-image: chrd.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/chrd.md): the same, with a kind without colours; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- [dexvert samples: zxCHR](https://sembiance.com/fileFormatSamples/image/zxCHR/)

## Original software

It is not known which program wrote these files, so there was no program to look for.

## Related formats

- [Border Screen by Trefi](../b/bsp-zx-spectrum.md): another format with two mixed pictures

## Technical specification

RECOIL and SpectraLab agree on this.

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 4 | `chr$` |
| 4 | 1 | width in squares of 8 × 8 pixels |
| 5 | 1 | height in squares |
| 6 | 1 | bytes for each square: 9 or 18 |
| 7 | | the squares, row by row from the upper left |

Each square has 8 bytes of pixels from top to bottom, one bit each with the highest bit on the left. A byte with its two colours follows, as on a [normal screen](../s/scr-zx-spectrum.md). If there are two pictures, the square of the second comes right after that of the first.

## Open questions and notes

- zx-image also reads squares of 8 bytes, which have no colours.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 4.2.0, 20 February 2018)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CH%24), CC0
- [recoil: `recoil.fu` line 7121](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7121)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: chrd.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/chrd.md)

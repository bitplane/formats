---
id: atr-zx-spectrum
name: "ATR (ZX Spectrum)"
also_known_as: ["ZX Spectrum attributes"]
kinds: ["raster"]
extensions: ["atr"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ATR (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxAtr"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ATR (ZX Spectrum)

A picture made only of the colour squares of the ZX Spectrum, without any pixels. The Spectrum's screen has one pair of colours for each square of 8 × 8 pixels.

## How to recognise it

There is no signature. The file has 768 bytes. The extension `.atr` is better known for disk images of Atari computers.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 768 bytes of colours over a chequer pattern |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser, with a choice of patterns |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtr`
- [zx-image: attributes.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/attributes.md): the layout and the pattern; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the layout and three patterns

## Samples

- [dexvert samples: zxAtr](https://sembiance.com/fileFormatSamples/image/zxAtr/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. There is one byte for each of the 32 × 24 squares, row by row. The byte is the same as in the computer's screen memory. RECOIL draws a chequer pattern in every square, so that both colours can be seen. zx-image does the same: a pixel shows the first colour if the sum of its column and row is odd. zx-image's notes speak of up to 53 colours that seem to appear this way.

## Open questions and notes

- The pattern isn't in the file. SpectraLab can draw the chequer (`AA 55`), stripes of two pixels (`CC 33`) or a pattern in which one pixel of four has the other colour (`DD 77`). Its guide says that the chequer gives 53 colours, which explains the ending `.53c`.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ATR_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6796](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6796)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtr`
- [zx-image: attributes.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/attributes.md)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)

---
id: gigascreen
name: "Gigascreen"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~1996"
date_basis: "estimate: without a source"
registry_ids:
  just_solve: "Gigascreen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxGigascreen"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Gigascreen

Gigascreen is a way to show more colours on the ZX Spectrum. Two normal pictures are shown in turn so fast that their colours mix.

## How to recognise it

Extension `.img`; dexvert also lists `.gsc`. Files are 13,824 or 13,952 bytes long. There is no signature.

## Versions and variants

There is a kind with a 128-byte header before the two pictures (RECOIL).

A file of the same size and layout can also be meant for an interlaced display of 512 × 384 dots. zx-image calls this kind "LCE". The two screens are then not shown in turn but woven together: the first gives the even lines and the second the odd ones, and every pixel is two dots wide. Nothing in the file tells the two uses apart.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads files of 13,824 bytes |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF; also the interlaced kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: GigaScreen](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes#GigaScreen)
- [zx-image: lce.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/lce.md): the interlaced kind; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the layout, and how the two colours look together on a real screen
- [zx-image: gigascreen.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/gigascreen.md): the layout

## Samples

- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:gigascreen/sortParameter:date/sortOrder:desc/resultsType:zxitem/)
- [dexvert samples: zxGigascreen](https://sembiance.com/fileFormatSamples/image/zxGigascreen/)

## Original software

The program that first wrote `.img` files was not found on archive.org or the web on 28 December 2026. Later tools for such pictures; whether they write `.img` is not known:

- [Image to ZX Spec 2.3.0](https://github.com/KodeMunkie/imagetozxspec/releases), Windows, macOS and Linux, with [source code](https://github.com/KodeMunkie/imagetozxspec/tree/3d41a99aa04d27d62ea410920c86569a37ed2564)
- [ZX4 Pixelizer](https://github.com/mistificator/zx4pixelizer/tree/7b296b5f13cccaf4c04202dabef635d7d7c0a38b), source code

Neither was opened for this page.

## Related formats

- [Gigaattr (ZX Spectrum)](../g/gigaattr-zx-spectrum.md) and [HLR](../h/hlr.md): two pictures shown in turn that differ only in their colours

## Technical specification

From RECOIL: two plain ZX Spectrum screens, one after the other. Each has 6,144 bytes of pixels and 768 bytes of colours.

## Open questions and notes

- The colour that the eye sees isn't the plain average of the two values. SpectraLab's guide quotes measurements by Jari Komppa from a real television: red and yellow together looked like 188, 85, 10, where the average is 205, 103, 0.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gigascreen), CC0
- [recoil: `recoil.fu` line 6741](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6741)
- [zx-image: lce.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/lce.md)
- [Wikipedia: GigaScreen](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes#GigaScreen)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: gigascreen.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/gigascreen.md)

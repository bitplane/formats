---
id: tricolor-rgb
name: "Tricolor RGB"
also_known_as: ["ZX Spectrum 3-frame RGB / tricolor"]
kinds: ["raster"]
extensions: ["3", "rgb"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Tricolor RGB"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zx3"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Tricolor RGB

A picture for the [ZX Spectrum](../s/scr-zx-spectrum.md) made of three screens: one red, one green and one blue. They are shown in turn so fast that the colours mix.

## How to recognise it

No signature. The file always has 18,432 bytes.

## Versions and variants

| Extension | Order of the screens |
|---|---|
| `.3` | blue, red, green (RECOIL); red, green, blue (SpectraLab, zx-image) |
| `.rgb` | red, green, blue |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: three frames, in the order given above for each ending |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads `.3` |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the three screens and their colours
- [zx-image: tricolor.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/tricolor.md): the same; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [recoil: `recoil.fu`, line 6836](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6836): the decoder

## Samples

- [zxart.ee](https://web.archive.org/web/20210116034901/https://zxart.ee/eng/graphics/database/pictureType:tricolor/sortParameter:date/sortOrder:desc/resultsType:zxitem/) (archived copy)
- [dexvert samples: zx3](https://sembiance.com/fileFormatSamples/image/zx3/)

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

Three times 6144 bytes, one bit for each of 256x192 pixels, with the lines in the mixed order of the ZX Spectrum. There are no colour cells, so every pixel can have any of eight colours. From [RECOIL's `recoil.fu`, line 6836](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6836).

The three screens are for red, green and blue. On the computer they are shown quickly one after the other, each in its bright colour on black. The file has 18,432 bytes and no colour bytes.

## Open questions and notes

- The readers disagree on `.3` files. RECOIL takes the first screen as blue, the second as red and the third as green. SpectraLab and zx-image take them as red, green and blue. Nothing in the file tells the order, and it wasn't checked with a sample.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Tricolor_RGB), CC0
- [dexvert: `src/format/image/zx3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/zx3.js)
- [recoil: `recoil.fu` line 6862](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6862)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: tricolor.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/tricolor.md)
- [recoil: `recoil.fu`, line 6836](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6836)

---
id: nxi
name: "NXI"
also_known_as: ["Next Layer 2"]
kinds: ["raster"]
extensions: ["nxi"]
mime_types: []
platforms: ["ZX Spectrum Next"]
developers: []
first_released: "~2017"
date_basis: "estimate, with a sourced limit of <=2020"
registry_ids:
  just_solve: "NXI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxNXI"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# NXI

A picture for the ZX Spectrum Next, a modern computer that follows the ZX Spectrum. It is for the screen mode called Layer 2, mostly 256×192 pixels with 256 colours. Two larger kinds exist.

## How to recognise it

There is no signature. The file is 49,664 bytes long with a palette, or 49,152 without; the larger kinds have 82,432 or 81,952 bytes. The extension is `.nxi`.

## Versions and variants

| Size in bytes | What is inside | Source |
|---|---|---|
| 49,664 | palette and pixels | [SpecNext wiki](https://wiki.specnext.dev/File_Formats) |
| 49,152 | pixels only | [SpecNext wiki](https://wiki.specnext.dev/File_Formats) |
| 82,432 | palette and 320×256 pixels, 256 colours | [SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md) |
| 81,952 | palette and 640×256 pixels, 16 colours | [SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes files with a palette (49,664 bytes) |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser; reads the three kinds with a palette |
| [zx-image](https://github.com/moroz1999/zx-image) | turns files of 49,664 bytes into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File formats](https://wiki.specnext.dev/File_Formats), SpecNext wiki
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the three kinds with a palette
- [zx-image: nxi.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/nxi.md): the 256×192 kind; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:nxi/sortParameter:date/sortOrder:desc/resultsType:zxitem/)
- [dexvert samples: zxNXI](https://sembiance.com/fileFormatSamples/image/zxNXI/)

## Original software

None recorded yet.

## Related formats

- `.sl2`: the same pixels behind a header of 128 bytes, without a palette, according to the SpecNext wiki
- [ZX Spectrum screen](../s/scr-zx-spectrum.md): pictures of the old computer
- [ZX Spectrum Next screenshot](../z/zx-spectrum-next-screenshot.md): the screens that the computer saves

## Technical specification

From RECOIL's source. First come 256 colours of 2 bytes. The first byte has 3 bits for red, 3 for green and 2 for blue. The lowest bit of the second byte is the third bit for blue. Then come the pixels, one byte each, row by row.

The two larger kinds, from SpectraLab's guide, also begin with the palette: 256 colours (512 bytes) or 16 (32 bytes). Their pixels go down the columns, from the left column to the right. With 320×256 pixels each byte is a pixel. With 640×256 pixels a byte holds two pixels side by side, the left one in the high half, so a column of bytes is two pixels wide.

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 5.1.0, 2020-09-08)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NXI), CC0
- [recoil: `recoil.fu` line 7259](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7259)
- <https://wiki.specnext.dev/File_Formats>
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: nxi.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/nxi.md)

---
id: multicolor
name: "Multicolor (ZX Spectrum)"
also_known_as: ["Multicolour screen", "multicolor 8x4"]
kinds: ["raster"]
extensions: ["ifl", "mc", "mlt"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1995"
date_basis: "estimate: without a source"
registry_ids:
  just_solve: "Multicolor (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multiColor"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Multicolor (ZX Spectrum)

Screens for the ZX Spectrum in which the colours can change on every row, or on every second row, and not only every eight rows as usual.

## How to recognise it

There is no signature. `.mc` and `.mlt` files are 12,288 bytes long, and `.ifl` files are 9,216 bytes long.

## Versions and variants

- `.mc` and `.mlt`: colours for every row, 12,288 bytes. The two differ in the order of the rows.
- `.mlt` with 64 colours: the same with a palette for [ULA+](../z/zx-spectrum-ulaplus.md) at the end, 12,352 bytes (SpectraLab).
- `.ifl`: colours for every two rows, 9,216 bytes.
- 8×4: colours for every four rows, 7,680 bytes. zx-image calls this kind `multicolor4`.
- 8×4 with a border: see [Border Screen](../b/border-screen.md).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes `.mc`, `.mlt` and `.ifl` |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads `.mc`, `.mlt` and `.ifl`, and asks for the order of the rows |
| [zx-image](https://github.com/moroz1999/zx-image) | PHP library for a web site: turns the 8×2 and 8×4 kinds into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zx-image: `multicolor.md`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/multicolor.md): the 8×2 and 8×4 kinds; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [zx-image: `mc.md`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/mc.md): the 8×1 kinds
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the three orders of the 8×1 kind, how to guess the right one, the kind with a palette, and how such pictures are shown on the computer
- [TMX reference](https://worldofspectrum.org/faq/reference/tmxreference.htm): says that the colours of `.mlt` files have to be put in another order for the Timex computers

## Samples

- [dexvert samples: multiColor](https://sembiance.com/fileFormatSamples/image/multiColor/)

## Original software

Not found. archive.org was searched on 28 December 2026 for editors of such screens and gave none. No source names the program that first wrote these files; SpectraLab, listed above, is a later editor.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the normal screen, with colours for every eight rows

## Technical specification

From RECOIL's source. The picture is 256×192. There are 6,144 bytes of pixels, and 32 bytes of colours for each row (`.mc`, `.mlt`) or for every two rows (`.ifl`).

In all kinds the pixels come first and the colours follow. In `.mc` files the rows of pixels stand in order from top to bottom. The other kinds have them in the order of the computer's screen memory, as in a [normal screen](../s/scr-zx-spectrum.md). The colour bytes of all kinds are in order, 32 for each group of rows.

The 8×4 kind has 1,536 bytes of colours: 48 rows of 32 bytes, each byte for 8×4 pixels. This comes from zx-image.

## Open questions and notes

- Files of 12,288 bytes exist in three orders, and nothing in the file tells them apart (SpectraLab's guide). In the third one the colour rows are also in the mixed order of the screen memory. That is how the [Timex computers](../t/timex-2048-2068-hi-colour-and-hi-res-scr.md) keep them. Such files are found as `.mlt` and as `.scr`. With the wrong order the picture falls into short dashes.
- In the kind with a palette, pixels and colours are both in the mixed order.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multicolor_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6705](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6705)
- [zx-image: `multicolor.md`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/multicolor.md)
- [zx-image: `mc.md`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/mc.md)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [TMX reference](https://worldofspectrum.org/faq/reference/tmxreference.htm)

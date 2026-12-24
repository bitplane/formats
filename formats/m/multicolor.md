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
date_basis: "unsourced estimate"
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

- `.mc` and `.mlt`: colours for every row, 12,288 bytes.
- `.ifl`: colours for every two rows, 9,216 bytes.
- 8×4: colours for every four rows, 7,680 bytes. zx-image calls this kind `multicolor4`.
- 8×4 with a border: see [Border Screen](../b/border-screen.md).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all three |
| [zx-image](https://github.com/moroz1999/zx-image) | PHP library for a web site: turns the 8×2 and 8×4 kinds into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zx-image: `multicolor.md`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/multicolor.md): the 8×2 and 8×4 kinds; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- [dexvert samples: multiColor](https://sembiance.com/fileFormatSamples/image/multiColor/)

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the normal screen, with colours for every eight rows

## Technical specification

From RECOIL's source. The picture is 256×192. There are 6,144 bytes of pixels, and 32 bytes of colours for each row (`.mc`, `.mlt`) or for every two rows (`.ifl`).

In all kinds the pixels come first and the colours follow. In `.mc` files the rows of pixels stand in order from top to bottom. The other kinds have them in the order of the computer's screen memory, as in a [normal screen](../s/scr-zx-spectrum.md). The colour bytes of all kinds are in order, 32 for each group of rows.

The 8×4 kind has 1,536 bytes of colours: 48 rows of 32 bytes, each byte for 8×4 pixels. This comes from zx-image.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multicolor_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6705](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6705)
- [zx-image: `multicolor.md`](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/multicolor.md)

---
id: gigaattr-zx-spectrum
name: "Gigaattr (ZX Spectrum)"
also_known_as: ["Gigaattr+ULA+", "GAP"]
kinds: ["raster"]
extensions: ["ga", "gap"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Bedazzle"]
first_released: "2026"
date_basis: "sourced limit: named in the [list of changes](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/CHANGELOG.md) of SpectraLab, whose repository began in January 2026"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Gigaattr (ZX Spectrum)

Gigaattr is a picture for the ZX Spectrum that shows more colours by flicker. One bitmap is shown with two sets of colours in turn, 50 times a second, and the eye mixes them. It needs about half the space of a full [Gigascreen](../g/gigascreen.md) picture, and an old Spectrum with 48 KB can show it.

## How to recognise it

The files have no header. The ending and the size tell what is in them:

| Ending | Size | Contents |
|---|---|---|
| `.ga` | 7680 | bitmap and two colour sets |
| `.ga` | 1546 | pattern and two colour sets |
| `.gap` | 7744 | bitmap, two colour sets, one palette |
| `.gap` | 7808 | bitmap, two colour sets, two palettes |
| `.gap` | 1610 | pattern, two colour sets, one palette |
| `.gap` | 1674 | pattern, two colour sets, two palettes |

## Versions and variants

- With a **pattern** the bitmap is one tile of 8 × 8 pixels, repeated over the whole screen. The picture then has 32 × 24 coloured cells.
- With a **palette** (`.gap`) the 16 colours of the Spectrum are replaced by 64 colours of the ULA+ extension. There can be one palette for both colour sets or one for each.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/picture_format.js) (JavaScript) | views, edits and writes all six sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ZX Spectrum Graphics Guide](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md) in the same repository, with the layouts
- [Source of the reader and writer](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/picture_format.js)

## Samples

None recorded yet.

## Original software

[SpectraLab](https://github.com/Bedazzle/SpectraLab), a free editor for ZX Spectrum pictures.

## Related formats

- [Gigascreen](../g/gigascreen.md), with two whole pictures
- [HLR](../h/hlr.md), also a pattern with two colour sets, in another order
- [SCR](../s/scr-zx-spectrum.md), the order of the bitmap

## Technical specification

**With a bitmap**

| Offset | Size | Contents |
|---|---|---|
| 0 | 6144 | bitmap of 256 × 192 pixels in the order of the Spectrum's screen, the same as in an SCR file |
| 6144 | 768 | colours for the first picture |
| 6912 | 768 | colours for the second picture |
| 7680 | 64 | palette, only in `.gap` |
| 7744 | 64 | palette for the second picture, only in the larger `.gap` |

**With a pattern**

| Offset | Size | Contents |
|---|---|---|
| 0 | 8 | the tile, one byte for each row from the top, highest bit on the left |
| 8 | 1 | border colour for the first picture, bits 0–2 |
| 9 | 1 | border colour for the second picture, bits 0–2 |
| 10 | 768 | colours for the first picture |
| 778 | 768 | colours for the second picture |
| 1546 | 64 | palette, only in `.gap` |
| 1610 | 64 | palette for the second picture, only in the larger `.gap` |

**Colours.** There is one byte for each cell of 8 × 8 pixels, 32 in a row, from the top left. Without a palette, bits 0–2 are the ink, bits 3–5 the paper and bit 6 makes both bright. A set pixel shows the mixture of the two inks, a clear pixel the mixture of the two papers. So a cell has two colours, out of 136 mixtures.

**Palette.** One byte for a colour: green in the top three bits, then three bits red and two bits blue. In a colour byte, bits 6–7 then choose one of four groups of 16 colours. The ink is colour 0–7 of the group and the paper colour 8–15.

## Open questions and notes

- SpectraLab takes a `.ga` file of any size from 7680 bytes up, other than the pattern size, and ignores the rest.
- Its guide counts the 136 mixtures from 16 colours. The two blacks are the same on a real machine, so fewer can be told apart.
- Still to find: whether other programs used the format before

## Sources

- [ZX Spectrum Graphics Guide](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [Source of the reader and writer](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/picture_format.js)

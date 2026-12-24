---
id: zx-spectrum-next-screenshot
name: "ZX Spectrum Next screenshot"
also_known_as: ["SL2", "SLR", "SHR (Timex)"]
kinds: ["raster"]
extensions: ["sl2", "slr", "shr", "shc"]
mime_types: []
platforms: ["ZX Spectrum Next"]
developers: []
first_released: "2017"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ZX Spectrum Next screenshot

Screens saved by the ZX Spectrum Next, a modern computer that follows the ZX Spectrum. There is one kind for each of its newer screen modes.

## How to recognise it

By the extension and the size. Files saved by the computer can have the 128-byte header of the +3 disk system in front, which begins with `PLUS3DOS`; the pixels themselves have no signature.

## Versions and variants

| Extension | Screen | Size |
|---|---|---|
| `.sl2` | Layer 2, 256 × 192 pixels, 256 colours | 49,280: 128 bytes of header and 49,152 of pixels |
| `.sl2` | the same without a header | 49,152, or 49,408 or 49,664 with a palette behind the pixels |
| `.sl2` | Layer 2, 320 × 256 pixels, 256 colours | 81,920, or 82,176 or 82,432 with a palette behind |
| `.sl2` | Layer 2, 640 × 256 pixels, 16 colours | 81,920, or 81,936 or 81,952 with a palette behind |
| `.slr` | low resolution, 128 × 96 pixels, 256 colours | 12,288 |
| `.shr` | Timex high resolution, 512 × 192 pixels, one colour | see [Timex hi-res](../t/timex-2048-2068-hi-colour-and-hi-res-scr.md) |
| `.shc` | Timex hi-colour, 256 × 192 pixels, 15 colours, two for each 8 × 1 pixels | see [Timex hi-colour](../t/timex-2048-2068-hi-colour-and-hi-res-scr.md) |

The first kind, `.shr` and `.shc` are from the SpecNext wiki, the other sizes from SpectraLab and zx-image.

## What opens it

| Program | What it does |
|---|---|
| ZX Spectrum Next | saves and shows them |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser; reads `.sl2` and `.slr` |
| [zx-image](https://github.com/moroz1999/zx-image) | turns `.sl2` files into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpecNext wiki: file formats](https://wiki.specnext.dev/File_Formats)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): `.sl2` and `.slr`
- [zx-image: sl2.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/sl2.md): `.sl2` with and without a palette; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [NXI](../n/nxi.md): the same screen as `.sl2` without the header, and often with a palette
- [ZX-Uno Radastan](../z/zx-uno-radastan.md): 128 × 96 pixels with 16 colours; such files can also be called `.slr`

## Technical specification

**Layer 2 (`.sl2`).** With 256 × 192 pixels each byte is a pixel, and the rows go from the top down. In the two larger kinds the bytes go down the columns, from the left column to the right. With 640 × 256 pixels a byte holds two pixels side by side, the left one in the high half. A file of 81,920 bytes doesn't tell which of the two it is; SpectraLab and zx-image take it as 320 × 256.

**Low resolution (`.slr`).** One byte for each pixel, row by row. The file is as long as a [Multicolor](../m/multicolor.md) picture (`.mlt`), so only the extension tells them apart (SpectraLab).

**Colours.** A palette behind the pixels has 256 colours, or 16 for the 640 × 256 kind. A colour has two bytes: bits 5 to 7 of the first are red, 2 to 4 green, 0 and 1 the upper bits of blue, and bit 0 of the second is the lowest bit of blue. zx-image also reads palettes with only the first byte for each colour. Without a palette the pixel byte is a colour by itself, in the form of that first byte.

## Open questions and notes

- SpectraLab's guide gives two rules for the missing lowest bit of blue in one-byte colours. In one place blue 0 to 3 becomes 0, 3, 4 and 7, in another 0, 3, 5 and 7.

## Sources

- Date: <https://en.wikipedia.org/wiki/ZX_Spectrum_Next> (first boards in December 2017)
- <https://wiki.specnext.dev/File_Formats>
- [World of Spectrum: +3 manual, part 27](https://worldofspectrum.org/ZXSpectrum128+3Manual/chapter8pt27.html), for the header
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: sl2.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/sl2.md)

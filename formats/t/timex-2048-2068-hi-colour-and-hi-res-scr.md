---
id: timex-2048-2068-hi-colour-and-hi-res-scr
name: "Timex 2048 / 2068 hi-colour and hi-res SCR"
also_known_as: []
kinds: ["raster"]
extensions: ["scr", "thc", "thr", "hrg", "shc", "shr"]
mime_types: []
platforms: ["Timex 2048/2068"]
developers: ["Timex Sinclair"]
first_released: "1983"
date_basis: "sourced"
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

# Timex 2048 / 2068 hi-colour and hi-res SCR

Screens saved from the Timex computers that were based on the [ZX Spectrum](../s/scr-zx-spectrum.md). They can show more colours or twice as many pixels across.

## How to recognise it

No signature. The size tells the kinds apart.

## Versions and variants

| Extension | Size in bytes | Picture |
|---|---|---|
| `.scr`, `.thc` | 12288 | 256x192, two colours for each 8x1 pixels |
| `.scr`, `.thr` | 12289 | 512x192, two colours in all |
| `.hrg` | 24578 | two 512x192 pictures, shown in turn |

The ZX Spectrum Next saves the first two kinds as `.shc` and `.shr` (SpecNext wiki, which gives no sizes). Pictures with a colour pair for each 8x1 pixels and the colours in plain order are [Multicolor](../m/multicolor.md) files.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads `.scr`, `.thc`, `.thr` and `.hrg`; no writing |
| [zx-image](https://github.com/moroz1999/zx-image) | turns all three sizes into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Timex port reference](https://worldofspectrum.org/faq/reference/tmxreference.htm), comp.sys.sinclair FAQ: the screen modes and their colours
- [zx-image: timex81.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/timex81.md): the 12288-byte kind; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [zx-image: timexhr.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/timexhr.md): the two hi-res kinds
- [SpecNext wiki: file formats](https://wiki.specnext.dev/File_Formats): the names `.shc` and `.shr`
- [RECOIL's `recoil.fu`, line 6714](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6714): a reader
- [Wikipedia: Timex Sinclair 2068](https://en.wikipedia.org/wiki/Timex_Sinclair_2068): the computer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

All pixels have one bit, with the highest bit on the left. The rows are in the same mixed order as on the [ZX Spectrum screen](../s/scr-zx-spectrum.md).

**12288 bytes.** 6144 bytes of pixels, then 6144 bytes of colours, one for each byte of pixels and in the same mixed order. The colour byte is that of the ZX Spectrum. From [RECOIL's `recoil.fu`, line 6714](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6714).

**12289 bytes.** Columns of eight pixels come in turn from the first and the second 6144 bytes, beginning with the first. The last byte is the value for the computer's port FF. Its bits 3 to 5 give the colours, which are all bright:

| Bits 3 to 5 | Set pixels | Others |
|---|---|---|
| 0 | black | white |
| 1 | blue | yellow |
| 2 | red | cyan |
| 3 | magenta | green |
| 4 | green | magenta |
| 5 | cyan | red |
| 6 | yellow | blue |
| 7 | white | black |

Bits 0 to 2 are the screen mode, 6 for this one and 2 for the many-colour kind. The border has the colour of the pixels that aren't set.

**24578 bytes.** Two files of the second kind, one after the other.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Timex_Sinclair_2068>
- [recoil: `recoil.fu` line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
- [Timex port reference](https://worldofspectrum.org/faq/reference/tmxreference.htm)
- [zx-image: timex81.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/timex81.md)
- [zx-image: timexhr.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/timexhr.md)
- [SpecNext wiki: file formats](https://wiki.specnext.dev/File_Formats)
- [RECOIL's `recoil.fu`, line 6714](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6714)

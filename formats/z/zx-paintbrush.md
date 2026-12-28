---
id: zx-paintbrush
name: "ZX-Paintbrush"
also_known_as: []
kinds: ["raster"]
extensions: ["zxp"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Claus Jahn"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ZX-Paintbrush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxp"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZX-Paintbrush

Pictures from ZX-Paintbrush, a Windows program by Claus Jahn for drawing ZX Spectrum graphics. The files are plain text.

## How to recognise it

The text `ZX-Paintbrush image` or `ZX-Paintbrush extended image` at the start.

## Versions and variants

| First line | Picture |
|---|---|
| `ZX-Paintbrush image` | a colour pair for 8x8 pixels, or for each line of 8 pixels |
| `ZX-Paintbrush extended image` | the same according to RECOIL; SpectraLab's guide describes only this kind, with a colour pair for 8x8, 8x4, 8x2 or 8x1 pixels |

Either can end with a list of 64 colours, for [ULAplus](../z/zx-spectrum-ulaplus.md).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both; no writing |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser; reads the extended kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush)

## Documentation

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the extended kind, line by line
- [RECOIL's `recoil.fu`, line 6982](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6982): a reader of both kinds

## Samples

- [dexvert samples: zxp](https://sembiance.com/fileFormatSamples/image/zxp/)

## Original software

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush) for Windows, the last version

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

The file is text, in this order:

1. the first line, `ZX-Paintbrush image` or `ZX-Paintbrush extended image`
2. an empty line
3. one line for each row of pixels, from the top. Each pixel is one character: `1` is drawn in the first colour of its block (ink), `0` in the second (paper). RECOIL also takes `*`. All lines have the same length
4. an empty line
5. one line for each row of blocks, with one byte for each 8 pixels, as two hex digits. Spaces stand between the bytes. The byte has the form that the [ZX Spectrum screen](../s/scr-zx-spectrum.md) uses: bits 0 to 2 ink, 3 to 5 paper, 6 bright, 7 flash
6. only with a palette: an empty line, and one line with 64 bytes in hex, as in [ULAplus](../z/zx-spectrum-ulaplus.md)

The number of colour lines tells how high a block is. For a picture of 192 rows there are 24, 48, 96 or 192 lines, for blocks of 8, 4, 2 or 1 rows (SpectraLab). RECOIL reads only two of these: as many lines as there are blocks 8 rows high, or as many as there are rows of pixels. It takes any width and height.

## Open questions and notes

- ZX-Paintbrush also knows `.zxb`, a container of its sister program ZX-Blockeditor, for blocks of a tape ([PixULA: comparison](https://github.com/D0k-Soundwave/PixULA/blob/484022c7f2c8fb1e6a4d1edd038ebe1bb005b831/docs/ZX_PAINTBRUSH_COMPARISON.md)). Its layout was not found

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZX-Paintbrush), CC0
- [recoil: `recoil.fu` line 6982](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6982)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [PixULA: comparison with ZX-Paintbrush](https://github.com/D0k-Soundwave/PixULA/blob/484022c7f2c8fb1e6a4d1edd038ebe1bb005b831/docs/ZX_PAINTBRUSH_COMPARISON.md)

---
id: bsp-zx-spectrum
name: "BSP (ZX Spectrum)"
also_known_as: ["Border Screen by Trefi"]
kinds: ["raster"]
extensions: ["bsp"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Trefi"]
first_released: "~2010"
date_basis: "estimate, with a sourced limit of <=2020"
registry_ids:
  just_solve: "BSP (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxBSP"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# BSP (ZX Spectrum)

A picture for the ZX Spectrum, with or without a border around the usual screen area. It can hold two pictures that are shown in turn, so that their colours mix.

## How to recognise it

The file starts with the letters `bsp`. The extension is `.bsp`.

## Versions and variants

The byte at offset 3 tells the kind: `40` is set if there is a border, `80` if there are two pictures.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: with or without border, one or two frames |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads all four kinds |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBsp`
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the header, the four kinds and the packing of the border
- [zx-image: bsp.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/bsp.md): the same; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- [dexvert samples: zxBSP](https://sembiance.com/fileFormatSamples/image/zxBSP/)

## Original software

None found. In December 2026 archive.org was searched for the format and Trefi, without a result. The name of the program that writes the files is not known.

## Related formats

- [Border Screen](../b/border-screen.md): another format with a border

## Technical specification

Checked against RECOIL's source and SpectraLab's guide. The header has 70 bytes:

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 3 | `bsp` |
| 3 | 1 | kind: `40` = with border, `80` = two pictures, `C0` = both |
| 4 | 1 | 0 |
| 5 | 1 | border colour, 0–7 |
| 6 | 32 | title, ended by a zero byte |
| 38 | 32 | author, ended by a zero byte |

What follows depends on the kind. A picture is a [normal screen](../s/scr-zx-spectrum.md) of 6,912 bytes.

| Kind | Content from offset 70 |
| --- | --- |
| `00` | the picture (6,982 bytes in all) |
| `40` | the picture, then its border from 6,982 |
| `80` | both pictures (13,894 bytes in all) |
| `C0` | place of the second border in the file (2 bytes, low byte first), both pictures from 72, first border from 13,896, then the second border |

With a border the picture has 384 × 304 pixels, else 256 × 192. The border is 64 rows high above, 48 below, and 64 pixels wide at each side.

### Packing of the border

The border is stored as runs, from left to right and top to bottom. Next to the middle part only the 64 pixels on each side count: a run doesn't go on across the picture. The lowest three bits of a byte are the colour. The upper five bits are a code for the length:

| Code | Length of the run |
| --- | --- |
| 0 | to the end of the row, or to the edge of the middle part |
| 1 | the next byte × 2 pixels |
| 2 | 24 pixels |
| 3 and more | (code + 13) × 2 pixels |

There are no bright colours in the border.

## Open questions and notes

- When there is no border data, zx-image reads two colours from the byte at offset 5, three bits each, one for each picture. SpectraLab's guide knows only one.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 5.1.0, 8 September 2020)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BSP_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 7222](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7222)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: bsp.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/bsp.md)

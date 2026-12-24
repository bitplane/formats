---
id: sxg-zx-spectrum
name: "SXG (ZX Spectrum)"
also_known_as: ["Spectrum eXtended Graphics", "Speccy eXtended Graphics bitmap"]
kinds: ["raster"]
extensions: ["sxg"]
mime_types: []
platforms: ["ZX Evolution"]
developers: ["LessNick"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: "SXG (ZX Spectrum)"
  pronom: ["fmt/1583"]
  wikidata: []
  loc: []
  dexvert: ["sxg"]
opened_by: "open tool"
status: researched
needs: []
---

# SXG (ZX Spectrum)

Pictures with 16 or 256 colours for the ZX Evolution, a newer computer that follows the ZX Spectrum. LessNick made the format in 2015, for the computer's TS-Conf setup. He calls it "Spectrum eXtended Graphics"; others write "Speccy eXtended Graphic".

## How to recognise it

`.sxg` files start with `0x7F SXG`

Names other tools give it: `Speccy eXtended Graphics bitmap`.

## Versions and variants

The header gives the kind: 16 colours or 256 colours.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both kinds in any size; no writing |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG |
| [moroz1999/sxg](https://github.com/moroz1999/sxg) (PHP) | writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LessNick's article](https://hype.retroscene.org/blog/126.html) (Russian, February 2015): the header and his tools
- [LessNick's post on the TS-Labs forum](http://forum.tslabs.info/viewtopic.php?f=25&t=526) (Russian, March 2015): the same header
- [zx-image: sxg.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/sxg.md): the layout; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [moroz1999/sxg: `Image.php`](https://github.com/moroz1999/sxg/blob/fe07c4736b3b21676346dd639d29ecc6660ba259/src/Sxg/Image.php): a writer
- [RECOIL's `recoil.fu`, line 7297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7297): a reader

## Samples

- [zxart.ee](https://web.archive.org/web/20251001020334/https://zxart.ee/eng/graphics/database/pictureType:sxg/sortParameter:date/sortOrder:desc/resultsType:zxitem/) (archived copy)
- [dexvert samples: sxg](https://sembiance.com/fileFormatSamples/image/sxg/)

## Original software

- bmp2sxg, by LessNick: a command-line program for Windows that makes `.sxg` files from BMP pictures with up to 256 colours and up to 512 × 512 pixels. [His article](https://hype.retroscene.org/blog/126.html) has the link
- loadsxg, also by LessNick: shows the pictures, in his Command Line Interface for the ZX Evolution

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `7F` and `SXG` |
| 4 | 1 | version |
| 5 | 1 | number of the colour that fills the screen around a smaller picture |
| 6 | 1 | packing. 0 means none, and nothing else is defined |
| 7 | 1 | 1: 16 colours, 2: 256 colours |
| 8 | 2 | width in pixels |
| 10 | 2 | height in pixels |
| 12 | 2 | distance to the palette, counted from the end of this number (14) |
| 14 | 2 | distance to the pixels, counted from the end of this number (16) |
| 16 | up to 512 | palette, 2 bytes for each colour |
| | | pixels |

**Colours.** Bits 10 to 14 are red, 5 to 9 green and 0 to 4 blue. If bit 15 is set, each part goes from 0 to 31. If it is clear, each part goes from 0 to 24, and RECOIL refuses files with larger values. The space between the palette and the pixels gives the number of colours.

**Pixels.** Rows from the top, not packed. With 256 colours a pixel is a byte. With 16 colours a byte holds two pixels, the left one in the high half, and each row fills whole bytes. From [RECOIL's `recoil.fu`, line 7297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7297).

## Open questions and notes

- PRONOM says the format was mostly used in early ZX Spectrum games. That can't be right for a format published in 2015 for the ZX Evolution.
- LessNick writes that this header is already the second one, and calls it a prototype. No description of the first was found.
- zx-image's notes say once that the parts of a colour go from 0 to 23 if bit 15 is clear, but their own table goes to 24, as in RECOIL.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 4.2.0, 2018-02-20)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SXG_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 7297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7297)
- <https://pronom.nationalarchives.gov.uk/fmt/1583>
- [LessNick's article](https://hype.retroscene.org/blog/126.html)
- [LessNick's post on the TS-Labs forum](http://forum.tslabs.info/viewtopic.php?f=25&t=526)
- [zx-image: sxg.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/sxg.md)
- [moroz1999/sxg: `Image.php`](https://github.com/moroz1999/sxg/blob/fe07c4736b3b21676346dd639d29ecc6660ba259/src/Sxg/Image.php)

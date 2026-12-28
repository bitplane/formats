---
id: fontx2-font
name: "FONTX2"
also_known_as: ["FONTX", "DOS/V font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "chf"]
mime_types: []
platforms: ["DOS"]
developers: ["Lepton"]
first_released: "<=1992"
date_basis: "sourced limit: DEN2V at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "reverse engineering"]
---

# FONTX2

A simple bitmap font for DOS/V, the DOS for Japanese on ordinary PCs. There are two kinds of files: one with the 256 characters of one byte, and one with the Japanese characters of two bytes. A set of fonts has a file of each kind.

## How to recognise it

The file starts with `FONTX2`.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.fnt` | a whole font, described below |
| `.chf` | a "change file" for the driver `$FONTX.SYS`: only some characters, to put in place of others. Its layout is not known here |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |
| [ふぉんと昆布](https://www.vector.co.jp/soft/dos/writing/se018864.html) by Natrium (DOS, closed) | turns FONTX2 into about twenty other font formats and back, and writes `.chf` from two more |
| [chf2txt and txt2chf](https://www.vector.co.jp/soft/dos/writing/se023554.html) by なかた あたる (DOS, closed) | turn `.chf` into text and back |
| [FNTX2TXT](https://www.vector.co.jp/soft/dos/writing/se022754.html) by Stadio Lilla (DOS, closed) | writes a font or a `.chf` as text |
| [fxmerge](https://www.vector.co.jp/soft/dos/writing/se015963.html) by たかぴゅう (DOS, closed) | joins fonts |

This comes from the source, the documentation or the format list of each tool. No files have been opened to test it.

## Documentation

- [elm-chan: FONTX file format](http://elm-chan.org/docs/dosv/fontx_e.html)
- monobit, [`fontx.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/fontx.py)

## Samples

- [CHiPs44/fontx2-fonts](https://github.com/CHiPs44/fontx2-fonts/tree/4d0936d8565871ce87473173733c1ca12a2e62d7): for example [BIOS_F16.fnt](https://github.com/CHiPs44/fontx2-fonts/blob/4d0936d8565871ce87473173733c1ca12a2e62d7/BIOS/BIOS_F16.fnt) and [font8x8.fnt](https://github.com/CHiPs44/fontx2-fonts/blob/4d0936d8565871ce87473173733c1ca12a2e62d7/font8x8/font8x8.fnt)
- [tuupola/embedded-fonts](https://github.com/tuupola/embedded-fonts/tree/0362413ea41086c31e82cfcfc2f0f9dcbbff64f6/X11/fontx2): for example [font10x20-ISO8859-1.fnt](https://github.com/tuupola/embedded-fonts/blob/0362413ea41086c31e82cfcfc2f0f9dcbbff64f6/X11/fontx2/font10x20-ISO8859-1.fnt)

## Original software

The driver `$FONTX.SYS` by Lepton itself was not found; archive.org and Vector were looked at on 28 December 2026. Later editors for the files:

- [FONTX Editor](https://www.elm-chan.org/fsw/fontxedit.zip), Windows, 2014, from [the page of elm-chan](https://www.elm-chan.org/fsw_e.html)
- [FontXEdit](https://github.com/allenck/FontXEdit), source code

Neither was opened for this page.

## Related formats

- [DOS code page fonts (CPI)](../d/dos-code-page-information.md): the fonts of western DOS
- [Hanzi Bitmap Font (HBF)](../h/hanzi-bitmap-font.md)
- [MARUJ font](../m/maruj-font.md) and [Sharp X68000 user fonts](../x/x68000-user-fonts.md): fonts that converters turn into FONTX

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `FONTX2` |
| 6 | 8 | name |
| 14 | 1 | width W |
| 15 | 1 | height H |
| 16 | 1 | 0: one byte for a character. 1: Shift JIS |

**One byte.** 256 pictures follow at offset 17.

**Shift JIS.** At 17 stands the number of blocks N (1 byte). From 18 on each block has its first and its last code (2 bytes each, low byte first). The pictures start at 18 + 4 × N. They stand in the order of the blocks, and a picture is there for every code from the first to the last.

**Picture.** (W + 7) / 8 bytes for a row, with the fraction dropped, times H rows. The rows go from the top down. The highest bit is the left pixel, and spare bits are on the right. 1 is ink.

## Open questions and notes

None recorded yet.

## Sources

- Maker: [a page on fonts for DOS/V](https://www.ne.jp/asahi/krk/kct/misc/dosv.htm), in Japanese, which quotes `$FONTX.SYS` with a copyright of 1991
- Date: [DEN2V, HIB2V and TC2V at Vector](https://www.vector.co.jp/soft/dl/dos/writing/se009279.html), whose file `cv68fn01.lzh` is of 26 February 1992. They make fonts for version 2 of `$FONTX`
- [ふぉんと昆布 at Vector](https://www.vector.co.jp/soft/dos/writing/se018864.html)
- [chf2txt and txt2chf at Vector](https://www.vector.co.jp/soft/dos/writing/se023554.html)
- [FNTX2TXT at Vector](https://www.vector.co.jp/soft/dos/writing/se022754.html)
- [fxmarge at Vector](https://www.vector.co.jp/soft/dos/writing/se015963.html)
- [elm-chan: FONTX file format](http://elm-chan.org/docs/dosv/fontx_e.html)
- [`fontx.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/fontx.py)

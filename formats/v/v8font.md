---
id: v8font
name: "V8FONT (V8F)"
also_known_as: ["V8F"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["v8f"]
mime_types: []
platforms: ["DOS"]
developers: ["Jerome Shidel"]
first_released: "2019"
date_basis: "sourced: the first commits of VFONT, January 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# V8FONT (V8F)

Fonts for the text screen of a VGA card. The file may hold several heights and any part of the 256 characters.

## How to recognise it

The file begins with the text `V8FONT`, then the bytes `0D 0A`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VFONT](https://github.com/LoopZ/V8Power/blob/711a7de08533ad0ecc4707766864822886318181/SOURCE/VFONT.ASM), part of V8Power Tools (DOS, assembler) | loads the fonts, and saves them |
| [Fontána](https://www.laaca.borec.cz/blocek/) (Free Pascal) | font editor; reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip): `vnm_v8f.pas` (reader) and `fontautl.pas` (writer), with remarks in Czech

## Samples

- [`CP857.V8F`](https://github.com/LoopZ/V8Power/blob/711a7de08533ad0ecc4707766864822886318181/VNLSTEST/CP857.V8F), [`CP858.V8F`](https://github.com/LoopZ/V8Power/blob/711a7de08533ad0ecc4707766864822886318181/VNLSTEST/CP858.V8F) and [`CP866.V8F`](https://github.com/LoopZ/V8Power/blob/711a7de08533ad0ecc4707766864822886318181/VNLSTEST/CP866.V8F), in the source of V8Power Tools

## Original software

- [V8Power Tools](http://up.lod.bz/V8Power): the maker's downloads, versions of 2022 to 2026; the tools are for DOS and free. `VFONT` loads the fonts and can save the font of the screen as V8FONT
- [V8Power Tools, source](https://github.com/LoopZ/V8Power/tree/711a7de08533ad0ecc4707766864822886318181)

The program was not opened for this page.

## Related formats

- [DOS screen font (F08, F14, F16)](../d/dos-screen-font.md): the same pictures without any header
- [FN bitmap font (Bloček)](../b/blocek-fn-font.md): fonts with letters of different widths, in the same editor

## Technical specification

Numbers have the low byte first. After the first line there may be a description as text. It ends with the byte `1A`. Blocks follow:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of block; 0 = end of the file |
| 1 | 2 | size of the block less 1, so the next block is at this number plus 1 |
| 3 | | contents |

**Kind 1, letters:**

| Offset | Size | Meaning |
|---|---|---|
| 3 | 2 | code of the first letter |
| 5 | 2 | number of letters |
| 7 | 2 | width; the reader takes only 8 |
| 9 | 2 | height |
| 11 | | the letters, one byte for each row from the top, the highest bit on the left |

**Kind 16, code page:** a byte 0, then the number of the code page in 2 bytes.

If the file doesn't have all letters, Fontána takes the others from its own copy of the font in the computer's ROM, for the heights 8, 14 and 16.

## Open questions and notes

- Fontána's writer makes a mistake if the letter 255 is in the font: it puts the last group of letters into the file without the 11 bytes in front.
- The description above rests on Fontána. The source of VFONT was only looked at for the signature.

## Sources

- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip)
- Date and maker: [VFONT, state of 17 January 2019](https://github.com/LoopZ/V8Power/blob/b78d1c9f9aed7587f448d755412500bab265516a/SOURCE/VFONT.ASM), which already has the signature

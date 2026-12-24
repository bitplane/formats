---
id: v8font
name: "V8FONT (V8F)"
also_known_as: ["V8F"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["v8f"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software"]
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
| [Fontána](https://www.laaca.borec.cz/blocek/) (Free Pascal) | font editor; reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip): `vnm_v8f.pas` (reader) and `fontautl.pas` (writer), with remarks in Czech

## Samples

None recorded yet.

## Original software

None recorded yet.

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
- Who made the format was not found out. Fontána only reads and writes it beside its own formats.

## Sources

- Date: no source
- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip)

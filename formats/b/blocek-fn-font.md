---
id: blocek-fn-font
name: "FN bitmap font (Bloček)"
also_known_as: ["FN font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fn"]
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
needs: ["date", "developer", "samples"]
---

# FN bitmap font (Bloček)

Dot fonts for one 8-bit code page, used in Bloček, a text editor for DOS. The letters may have different widths. The source of Bloček says that D. Ment made the format.

## How to recognise it

`EB 6D D5 6F 6E E7 20`

## Versions and variants

Bloček's own files have a block at the end that the first version of the format did not have.

## What opens it

| Program | What it does |
|---|---|
| [Bloček](https://www.laaca.borec.cz/blocek/) (Free Pascal) | text editor; uses the fonts |
| [Fontána](https://www.laaca.borec.cz/blocek/) (Free Pascal) | font editor by the same author; reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip): `VNM_FN.PAS` (reader) and `fontautl.pas` (writer), with remarks in Czech

## Samples

[Bloček and its font packs](https://www.laaca.borec.cz/blocek/)

## Original software

[Bloček and Fontána](https://www.laaca.borec.cz/blocek/), free

## Related formats

- [Bloček Unicode font (FU)](../b/blocek-fu-font.md): the same editor's fonts for Unicode
- [Wokna32 font collections (WFN, WFV)](../w/wokna32-font-collection.md): several of these fonts in one file
- [V8FONT (V8F)](../v/v8font.md)

## Technical specification

From the source of Fontána. Numbers have the low byte first.

- the 7 bytes shown above
- the name of the font, ended by a zero byte
- 6 bytes: first character, last character, lines above the base line, lines below it, a fixed space between letters, and 0
- 7 bytes for each character
- the pictures

| Offset | Size | A character |
|---|---|---|
| 0 | 1 | x offset, signed |
| 1 | 1 | y offset from the base line, signed; negative is up |
| 2 | 1 | width |
| 3 | 1 | height |
| 4 | 1 | step to the next letter, signed |
| 5 | 2 | offset of the picture in the file |

A picture has one bit for each pixel, rows from the top. Every row begins with a new byte, and the highest bit is the left pixel.

**Block at the end.** The file then ends with the 7 bytes of the beginning in reverse order. Before them, counted back from there:

| Bytes before | Size | Meaning |
|---|---|---|
| 4 | 4 | length of the block, without this number |
| 5 | 1 | what is valid: 1 code page, 2 cell width, 4 table |
| 7 | 2 | code page |
| 8 | 1 | cell width when all letters get the same width |
| 12 | 4 | offset of a table, counted from byte 7 of the file |

The table has the first and the last character it covers, then a signed byte for each: how far to shift the letter in its cell. −128 means not set. Without a code page the reader takes 895.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip)

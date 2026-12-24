---
id: blocek-fu-font
name: "Bloček Unicode font (FU)"
also_known_as: ["FU font", "Blocek Unicode Font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fu", "ufn"]
mime_types: []
platforms: ["DOS"]
developers: ["Laaca"]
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
needs: ["date", "samples"]
---

# Bloček Unicode font (FU)

Dot fonts with up to 65,536 characters for Bloček, a text editor for DOS that can show Unicode text. The program comes with one named `UNIVGA.FU`.

## How to recognise it

`F6 61 F6 00`

## Versions and variants

The byte at offset 6 is the version: 0, 1 or 2. Fontána writes version 2.

TrID gives the extension as `.ufn`. The source and the files of the editor have `.fu`.

## What opens it

| Program | What it does |
|---|---|
| [Bloček](https://www.laaca.borec.cz/blocek/) (Free Pascal) | text editor; uses the fonts |
| [Fontána](https://www.laaca.borec.cz/blocek/) (Free Pascal) | font editor by the same author; reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip): `VNM_FU.PAS` (reader) and `fontautl.pas` (writer), with remarks in Czech

## Samples

[Bloček and its font packs](https://www.laaca.borec.cz/blocek/)

## Original software

[Bloček and Fontána](https://www.laaca.borec.cz/blocek/), free

## Related formats

- [FN bitmap font (Bloček)](../b/blocek-fn-font.md): the same editor's fonts for one code page

## Technical specification

From the source of Fontána. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `F6 61 F6 00` |
| 4 | 2 | first character |
| 6 | 1 | version |
| 7 | 1 | bit 0 set: a description follows the header |
| 8 | 2 | last character |
| 10 | 1 | cell width when all letters get the same width; 0 means 9 |
| 11 | 1 | size shown to the user; 0 means the sum of the next two |
| 12 | 2 | lines above the base line |
| 14 | 2 | lines below it |

The description is a text ended by a zero byte. Version 0 has none.

Then come the characters in order, from the first to the last.

**Versions 0 and 1.** One byte has the number of bytes in the picture. If it is 0, the next 2 bytes say how many characters are missing here; 0 stands for 65,536. If not, a byte with the width follows. If the width's highest bit is set, three signed bytes come next: x offset, y offset and step to the next letter. The picture ends the character.

**Version 2.** Two bytes take the place of the first. Their low 14 bits have the number of bytes in the picture plus 1, or 0 for missing characters, as above. After the byte with the width comes one signed byte if bit 15 is set: the shift of the letter in a cell of fixed width. Then come the same three bytes as above if bit 14 is set. The picture ends the character.

Without these three bytes the x offset is 0, the letter begins at the top line, and the step is the width plus 2.

A picture has one bit for each pixel, rows from the top. The bits run on from one row to the next without a gap, highest bit first. The height is the number of whole rows that fit in.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the extension `.ufn`
- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip)

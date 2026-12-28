---
id: ral-color-book
name: "RAL colour book"
also_known_as: ["BCS"]
kinds: ["vector"]
extensions: ["bcs"]
mime_types: []
platforms: []
developers: ["RAL"]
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
needs: ["samples", "date", "original software", "second reader"]
---

# RAL colour book

The colours of the German RAL books as measured values in Lab.

## How to recognise it

Bytes 1 to 3 are the letters `clf`, `rgb` or `atl`, in small or capital letters. There is no other mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ral_bcs.py) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ral_bcs.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ral_bcs.py) of SwatchBooker

## Samples

None recorded yet.

## Original software

RAL's own package, RAL Digital, was not found. The Internet Archive was searched by its name, and a web search was made. A [page of Graphisoft](https://dl.graphisoft.com/ftp/techsupport/downloads/goodies17/ReadMe/RALColourSystem/00_RAL_Colours.htm) describes the old package. Today RAL offers [colour libraries](https://www.ral-farben.de/en/ral-digital-colour-library) for other programs to download; its page does not name `.bcs` files.

## Related formats

- [Adobe Color Book](../a/adobe-color-book.md) and [QuarkXPress Color Library](../q/quarkxpress-color-library.md), colour books for certain programs

## Technical specification

Numbers have the low byte first.

| Place | Size | Meaning |
|---|---|---|
| 0 | 1 | place of the next part, less 1 |
| 1 | 3 | `clf`, `rgb` or `atl`; `clf` means spot colours |
| value of byte 0, plus 1 | 2 | number of colours |
| after that | 1 | length of the title |
| after that | | the title, twice: `English_`, the text, `:`, `German_`, the text, `:` |
| after that | 1 | not known |

Each colour then has one byte with the length of its name, the name, and three real numbers of 4 bytes: L, a and b.

## Open questions and notes

- In the books CIE-HLC and CIE-LAB the length of the title is wrong, says SwatchBooker's source. It then reads up to the second colon.
- The reader first takes names as UTF-8 and falls back to Latin-1.
- Its test accepts the three letters in capitals, but the mark for spot colours only works with small ones.
- No second reader was found by repository name.
- Still to find: the program that uses it

## Sources

- Date: no source
- [ral_bcs.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ral_bcs.py)

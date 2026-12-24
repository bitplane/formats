---
id: xara-palette
name: "Xara palette"
also_known_as: ["JCW"]
kinds: ["vector"]
extensions: ["jcw"]
mime_types: []
platforms: ["Windows"]
developers: ["Xara"]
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
needs: ["samples", "date"]
---

# Xara palette

A colour book of the drawing program Xara.

## How to recognise it

The first four bytes are `JCW` and the number 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/xara_jcw.py) (Python) | reads |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/jcw/jcw_model.py) (Python) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xara_jcw.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/xara_jcw.py) of SwatchBooker
- [jcw_const.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/jcw/jcw_const.py) and [jcw_utils.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/jcw/jcw_utils.py) of UniConvertor

## Samples

None recorded yet.

## Original software

Programs of Xara.

## Related formats

- [Xar (vector graphics)](../x/xar-vector-graphics.md), the drawings of the program

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `JCW` |
| 3 | 1 | version, 1 |
| 4 | 2 | number of colours |
| 6 | 1 | type |
| 7 | 1 | bytes for each name |
| 8 | | the colours |

Each colour has four numbers of 2 bytes, from 0 to 10000, and then the name in Latin-1. All names take the same room; UniConvertor writes 21 bytes for each.

The type tells what the numbers are. Take the remainder after dividing it by 8.

| Remainder | Values |
|---|---|
| 0, 1 | cyan, magenta, yellow, black |
| 2, 3 | red, green, blue |
| 4, 5 | hue, saturation, brightness |

An odd type means spot colours. If the remainder after dividing by 16 is below 8, the word `PANTONE` belongs before each name.

## Open questions and notes

- SwatchBooker takes the title of a book from its file name and has a list of 13 such names.
- UniConvertor knows only the types 0, 1, 3, 5 and 8 to 13. They mean the same there.

## Sources

- Date: no source
- [xara_jcw.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/xara_jcw.py)
- [jcw_const.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/jcw/jcw_const.py)
- [jcw_utils.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/jcw/jcw_utils.py)

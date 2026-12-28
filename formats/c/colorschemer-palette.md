---
id: colorschemer-palette
name: "ColorSchemer palette"
also_known_as: []
kinds: ["raster"]
extensions: ["cs"]
mime_types: []
platforms: ["Windows"]
developers: ["Color Schemer"]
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
needs: ["samples", "date", "second reader", "specification"]
---

# ColorSchemer palette

A palette of ColorSchemer, a program for finding colours that go together.

## How to recognise it

The first two bytes are 3 and 0. There is no other mark, so the ending is needed too. Source code in the language C# has the same ending and is text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/colorschemer.py) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [colorschemer.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/colorschemer.py) of SwatchBooker

## Samples

None recorded yet.

## Original software

ColorSchemer.

## Related formats

- [Adobe Color Table](../a/adobe-color-table.md) and [Photoshop Color Swatches](../p/photoshop-color-swatches.md), palettes of Photoshop

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 3 |
| 2 | 2 | number of colours |
| 4 | 4 | not known |
| 8 | | the colours |

Each colour:

| Size | Meaning |
|---|---|
| 3 | red, green, blue |
| 1 | not known |
| 4 | length of the name |
| | the name, in Latin-1 |
| 11 | not known |

## Open questions and notes

- No second reader was found by repository name.

## Sources

- Date: no source
- [colorschemer.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/colorschemer.py)
- [Review by Indezine](https://www.indezine.com/products/other/colorschemer.html): the maker

---
id: vivadesigner-colors
name: "VivaDesigner colours"
also_known_as: ["VivaColors"]
kinds: ["vector"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["Viva"]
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
needs: ["samples", "date", "platforms"]
---

# VivaDesigner colours

A colour book of the page layout program VivaDesigner, as XML.

## How to recognise it

An XML file whose outer element is `VivaColors`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/viva_xml.py) (Python) | reads |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp) (C++) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [viva_xml.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/viva_xml.py) of SwatchBooker
- [util_color.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp) of Scribus

## Samples

None recorded yet.

## Original software

VivaDesigner.

## Related formats

- [Scribus colour swatches](../s/scribus-color-swatches.md), the palettes of Scribus

## Technical specification

The outer element has these attributes.

| Attribute | Meaning |
|---|---|
| `name` | title |
| `mask` | how full names are built; `%1` stands for the name of the colour |
| `visiblerows` | how many places to show; SwatchBooker takes it as the number of columns |

An element `copyright` may follow. Each colour is an element `color` with `name` and `type`.

| `type` | Elements inside |
|---|---|
| `rgb` | `red`, `green`, `blue` from 0 to 255 |
| `cmyk` | `cyan`, `magenta`, `yellow`, `key` in percent |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [viva_xml.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/viva_xml.py)
- [util_color.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp)

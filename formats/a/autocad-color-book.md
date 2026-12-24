---
id: autocad-color-book
name: "AutoCAD Color Book"
also_known_as: ["ACB"]
kinds: ["vector"]
extensions: ["acb"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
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
needs: ["samples", "date", "Autodesk's own description"]
---

# AutoCAD Color Book

A printed colour book as XML, for the drawing program AutoCAD.

## How to recognise it

An XML file whose outer element is `colorBook`. The colour books of Photoshop have the same ending but begin with `8BCB`; see [Adobe Color Book](../a/adobe-color-book.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/autocad_acb.py) (Python) | reads colours with open values |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_autocad_acb.cpp) (C++) | reads colours with open values |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [autocad_acb.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/autocad_acb.py) of SwatchBooker
- [paletteloader_autocad_acb.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_autocad_acb.cpp) of Scribus

## Samples

None recorded yet.

## Original software

AutoCAD of Autodesk.

## Related formats

- [Adobe Color Book](../a/adobe-color-book.md), another format with the same ending

## Technical specification

| Element | Inside | Meaning |
|---|---|---|
| `colorBook` | | the whole book |
| `bookName` | `colorBook` | title |
| `majorVersion`, `minorVersion` | `colorBook` | version of the book; may be missing |
| `colorPage` | `colorBook` | a page |
| `colorEntry` | `colorPage` | a colour |
| `colorName` | `colorEntry` | its name |
| `RGB8` | `colorEntry` | holds `red`, `green` and `blue`, each from 0 to 255 |
| `RGB8Encrypt` | `colorEntry` | the values in a hidden form, instead of `RGB8` |

Books with hidden values open in neither of the two readers with their colours.

## Open questions and notes

- SwatchBooker marks all colours as spot colours. Scribus marks none.
- Scribus only looks for the words `<?xml` in the first 1024 bytes before it reads.

## Sources

- Date: no source
- [autocad_acb.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/autocad_acb.py)
- [paletteloader_autocad_acb.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_autocad_acb.cpp)

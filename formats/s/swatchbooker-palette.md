---
id: swatchbooker-palette
name: "SwatchBooker palette"
also_known_as: ["SBZ"]
kinds: ["vector", "raster", "document, catalogue or container"]
extensions: ["sbz"]
mime_types: ["application/swatchbook"]
platforms: ["Linux", "Windows", "Macintosh"]
developers: ["Olivier Berten"]
first_released: "<=2010"
date_basis: "sourced limit: first package of version 0.7, 20 June 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# SwatchBooker palette

The own format of SwatchBooker, a program that reads and turns colour books of many programs into each other. It can hold a colour in several colour spaces at once, names in many languages, colour profiles and pattern pictures.

## How to recognise it

A ZIP file with an entry `swatchbook.xml`, whose outer element is `SwatchBook`.

## Versions and variants

SwatchBooker's reader only takes version 0.7.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/sbz.py) (Python) | reads and writes |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sbz.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/sbz.py), the program's own reader and writer

## Samples

- [sample.sbz](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/data/sample.sbz), from the program itself
- Scribus comes with [CIE-HLC.sbz](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/resources/swatches/CIE-HLC.sbz) and [CIE-LAB.sbz](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/resources/swatches/CIE-LAB.sbz)

## Original software

SwatchBooker.

## Related formats

- [Krita palette](../k/krita-palette.md), another palette in a ZIP file
- [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md), [GIMP palette](../g/gimp-palette.md) and [Corel palette](../c/corel-palette.md), a few of the formats the program reads

## Technical specification

### Entries

| Entry | Content |
|---|---|
| `swatchbook.xml` | the palette |
| `profiles/` | colour profiles (ICC) |
| `patterns/` | pattern pictures |

### swatchbook.xml

| Element | Inside | Meaning |
|---|---|---|
| `SwatchBook` | | the whole, with `version` |
| `metadata` | several | facts in the fields of Dublin Core, such as title, date and rights; the attribute `xml:lang` gives the language |
| `materials` | `SwatchBook` | all colours and patterns |
| `color` | `materials` | a colour; `usage` can say `spot` or `global` |
| `values` | `color` | numbers with blanks between them; `model` is the kind of colour, `space` the name of a profile |
| `pattern` | `materials` | a pattern; its picture has the name of its identifier |
| `extra` | `color`, `pattern` | anything else, with a `type` |
| `book` | `SwatchBook` | how the palette is laid out, with `columns` and `rows` |
| `swatch` | `book`, `group` | one place; `material` is the identifier of a colour or pattern |
| `group` | `book`, `group` | places that belong together |
| `spacer` | `book`, `group` | an empty place |
| `break` | `book`, `group` | start of a new line |

Values run from 0 to 1, but Lab is in its usual numbers.

## Open questions and notes

- The identifier of a colour is in its `metadata`. Without it the program refuses the file.
- Still to find: first release of the program

## Sources

- Date: no source
- [sbz.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/sbz.py)
- [Changes of SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/debian/changelog)

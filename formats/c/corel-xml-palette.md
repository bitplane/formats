---
id: corel-xml-palette
name: "Corel XML palette"
also_known_as: ["Corel X5 palette"]
kinds: ["vector", "raster"]
extensions: ["xml"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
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

# Corel XML palette

The palettes of newer versions of CorelDRAW, as XML. SwatchBooker names them after version X5. The binary form before it is [Corel palette](../c/corel-palette.md).

## How to recognise it

An XML file whose outer element is `palette`. It has the attribute `guid`, and its first element inside is `colorspaces` or `colors`; Scribus tests for both.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/corel_xml.py) (Python) | reads |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_corel_xml.cpp) (C++) | reads |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/corel_pal/corel_pal_presenter.py) (Python) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [corel_xml.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/corel_xml.py) of SwatchBooker
- [paletteloader_corel_xml.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_corel_xml.cpp) of Scribus

## Samples

None recorded yet.

## Original software

CorelDRAW.

## Related formats

- [Corel palette](../c/corel-palette.md), the older binary form
- [CorelDRAW](../c/coreldraw.md), the drawings of the program

## Technical specification

| Element | Attributes | Meaning |
|---|---|---|
| `palette` | `name` or `resid`, `guid` | the whole palette; `resid` points to a title in several languages |
| `localization` | | holds the texts |
| `resource` in it | `id` | one text; inside, an element for each language, such as `EN` or `DE` |
| `colorspaces` | | holds the colours of a book |
| `cs` in it | `name`, `process` | one colour of the book; `process` marks the ones mixed from the usual inks |
| `color` in it | `cs`, `tints` | its value in one kind of colour; there can be several |
| `colors` | | holds the pages |
| `page` in it | `width` | one page; the width is the number of columns |
| `color` in it | `cs`, `name` or `resid`, `tints` | one place on the page |

In a page `cs` is either the name of a colour from `colorspaces` or a kind of colour. With a name, `tints` can hold a single number for the strength of that colour.

`tints` has numbers from 0 to 1 with commas between them. For Lab the lightness is times 100, and a and b are times 255 less 128. For gray 1 is white.

Kinds of colour: `CMYK`, `CMY`, `RGB`, `sRGB`, `AdobeRGB`, `HksRGB`, `Hexachrome`, `LAB`, `Gray`, `HSB`, `HLS` and `Registration`. No reader knows all of them.

## Open questions and notes

- A name in `colorspaces` can end in a blank and `(2)`. SwatchBooker takes that as a second entry for the same colour.
- For colours of the usual inks Scribus wants `process="true"`. SwatchBooker only looks whether there is such an attribute.
- Still to find: first program version

## Sources

- Date: no source
- [corel_xml.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/corel_xml.py)
- [paletteloader_corel_xml.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_corel_xml.cpp)

---
id: openoffice-color-table
name: "OpenOffice colour, gradient and bitmap tables"
also_known_as: ["SOC", "SOG", "SOB"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["soc", "sog", "sob"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Sun Microsystems", "The Document Foundation"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# OpenOffice colour, gradient and bitmap tables

The lists in the drawing windows of OpenOffice and LibreOffice: colours, blends and small pictures for filling areas. Each list is a file of its own.

## How to recognise it

Colours and blends are XML files with the outer element `color-table` or `gradient-table`. The list of pictures is a ZIP file with an entry `Content.xml`, whose outer element is `bitmap-table`.

## Versions and variants

| Ending | List |
|---|---|
| `soc` | colours |
| `sog` | blends |
| `sob` | small pictures |
| `soe` | ends of lines |
| `sod` | dashes |
| `soh` | hatches |
| `sop` | patterns |

The last four are only named here.

| Space of the outer element | Used by |
|---|---|
| `http://openoffice.org/2000/office` | OpenOffice 2, by SwatchBooker's source; LibreOffice, by UniConvertor's |
| `http://openoffice.org/2004/office` | OpenOffice 3, by SwatchBooker's source; Apache OpenOffice, by UniConvertor's |

## What opens it

| Program | What it does |
|---|---|
| [LibreOffice](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/svx/source/xoutdev/xtable.cxx) (C++) | the program itself |
| [SwatchBooker: soc](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_soc.py) (Python) | reads and writes |
| [SwatchBooker: sog](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_sog.py) (Python) | reads |
| [SwatchBooker: sob](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_sob.py) (Python) | reads |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp) (C++) | reads soc |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/soc/soc_filters.py) (Python) | reads and writes soc |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ooo_soc.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_soc.py), [ooo_sog.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_sog.py) and [ooo_sob.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_sob.py) of SwatchBooker
- [xtable.cxx](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/svx/source/xoutdev/xtable.cxx) of LibreOffice, with the list of endings

## Samples

From LibreOffice, all in [one folder](https://github.com/LibreOffice/core/tree/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes):

- Colours: [standard.soc](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.soc)
- Blends: [standard.sog](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.sog)
- Pictures: [standard.sob](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.sob)
- Ends of lines: [standard.soe](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.soe)
- Dashes: [standard.sod](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.sod)
- Hatches: [standard.soh](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.soh)
- Patterns: [standard.sop](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/extras/source/palettes/standard.sop)

## Original software

OpenOffice.org, LibreOffice.

## Related formats

- [GIMP palette](../g/gimp-palette.md) and [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md), which LibreOffice reads too

## Technical specification

In the newer space the names below belong to the drawing part of OpenDocument, `urn:oasis:names:tc:opendocument:xmlns:drawing:1.0`. In the older one they belong to `http://openoffice.org/2000/drawing`.

### Colours

One element `color` for each, with `name` and `color`. The value is `#` and six hexadecimal digits for red, green and blue.

### Blends

One element `gradient` for each.

| Attribute | Meaning |
|---|---|
| `name` | name |
| `start-color`, `end-color` | the two colours, written as above |
| `start-intensity`, `end-intensity` | strength of each in percent |
| `border` | how much stays in the first colour, in percent |

### Pictures

One element `fill-image` for each, with `name` and a link `href` in the space of XLink. The link names an entry in the folder `Pictures/` of the ZIP file.

## Open questions and notes

- LibreOffice's reader of the XML itself was not opened. The names come from SwatchBooker and, for colours, also from Scribus.
- The files of LibreOffice have one element for each entry here too: `stroke-dash` for dashes, `marker` for the ends of lines, whose shape is an SVG path in `d`, and `hatch` for hatches

## Sources

- Date: no source
- [ooo_soc.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_soc.py)
- [ooo_sog.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_sog.py)
- [ooo_sob.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/ooo_sob.py)
- [xtable.cxx](https://github.com/LibreOffice/core/blob/3522c0c1d1b0d1ef3ab59d1e3b5622731611688c/svx/source/xoutdev/xtable.cxx)

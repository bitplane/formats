---
id: sk1-palette
name: "sK1 palette"
also_known_as: ["SKP"]
kinds: ["vector"]
extensions: ["skp"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["sK1 Project"]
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
needs: ["samples", "date", "specification"]
---

# sK1 palette

A palette of the drawing program sK1 and of UniConvertor, a converter from the same makers. It is a text file with one command per line. SketchUp models have the same ending but are something else.

## How to recognise it

The first line is `##sK1 palette` and the second `palette()`.

## Versions and variants

Scribus reads another form under the same name and ending, in XML. When sK1 used that one is not recorded.

## What opens it

| Program | What it does |
|---|---|
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/skp/skp_filters.py) (Python) | reads and writes the text form |
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_sk1.cpp) (C++) | reads the XML form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [skp_filters.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/skp/skp_filters.py) of UniConvertor
- [paletteloader_sk1.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_sk1.cpp) of Scribus

## Samples

None recorded yet.

## Original software

sK1 and UniConvertor, both free.

## Related formats

- [SK1](../s/sk1.md), the drawings of the program
- [Scribus colour swatches](../s/scribus-color-swatches.md), the palettes of Scribus
- [GIMP palette](../g/gimp-palette.md), another palette as text

## Technical specification

### Text form

UniConvertor writes these lines in this order.

| Line | Meaning |
|---|---|
| `##sK1 palette` | mark |
| `palette()` | start |
| `set_name(…)` | title |
| `set_source(…)` | where the palette comes from |
| `add_comments(…)` | a remark; one line for each |
| `set_columns(…)` | number of columns |
| `color([…])` | a colour: kind, list of values, opacity, name |
| `palette_end()` | end |

The kinds of colour are `RGB`, `CMYK`, `LAB`, `Grayscale` and `SPOT`. RGB and CMYK values run from 0 to 1.

Two more lines for a colour can be read:

- `hexcolor(…)` with `#`, six hexadecimal digits and a name
- `rgbcolor(…)` with red, green and blue from 0 to 255 and a name

Texts and lists are written as in the language Python.

### XML form

| Element | Attributes | Meaning |
|---|---|---|
| `description` | `type` | `CMYK` for a palette of ink colours; anything else means RGB |
| `color` | `name` | name |
| | `c`, `m`, `y`, `k` | inks from 0 to 1 |
| | `r`, `g`, `b` | light from 0 to 1 |

## Open questions and notes

- UniConvertor runs each line of a palette as Python code. A file from a stranger could do anything with it. A new reader should only take the commands above apart.
- Scribus passes over colours without a name.
- Still to find: the name of the outer element of the XML form

## Sources

- Date: no source
- [skp_filters.py](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/skp/skp_filters.py)
- [paletteloader_sk1.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/palettes/paletteloader_sk1.cpp)

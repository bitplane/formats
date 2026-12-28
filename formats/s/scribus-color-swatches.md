---
id: scribus-color-swatches
name: "Scribus colour swatches"
also_known_as: []
kinds: ["vector"]
extensions: ["xml"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["The Scribus Team"]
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
needs: ["date"]
---

# Scribus colour swatches

A palette of the page layout program Scribus, as XML. It holds named colours and can hold colour blends made from them.

## How to recognise it

An XML file whose outer element is `SCRIBUSCOLORS`.

## Versions and variants

The older form writes a colour as one word, such as `CMYK="#00ff0000"`. The newer one has an attribute for each value.

## What opens it

| Program | What it does |
|---|---|
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp) (C++) | reads |
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/scribus.py) (Python) | reads and writes the older form |
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads the older form |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/scribus_pal/scribus_pal_presenter.py) (Python) | reads and writes the older form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [util_color.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp) of Scribus
- [scribus.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/scribus.py) of SwatchBooker

## Samples

- [Gnome.xml](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/resources/swatches/Gnome.xml) and [All_Color_Kit.xml](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/resources/swatches/All_Color_Kit.xml), from Scribus. Both write a colour as one word; the second also has `Spot` and `Register`. The [same folder](https://github.com/scribusproject/scribus/tree/5aa8e710903e396cca7e3d6bd8326fe35d36c850/resources/swatches) has many more

## Original software

Scribus.

## Related formats

- [Scribus](../s/scribus.md), the documents of the program
- [VivaDesigner colours](../v/vivadesigner-colors.md), [sK1 palette](../s/sk1-palette.md) and [OpenOffice colour, gradient and bitmap tables](../o/openoffice-color-table.md), other palettes in XML that Scribus reads

## Technical specification

The outer element has an attribute `Name`.

### Colours

One element `COLOR` for each.

| Attribute | Meaning |
|---|---|
| `NAME` | name |
| `SPACE` | newer form: `CMYK`, `RGB` or `Lab` |
| `C`, `M`, `Y`, `K` | newer form: percent |
| `R`, `G`, `B` | newer form: 0 to 255 |
| `L`, `A`, `B` | newer form: Lab |
| `CMYK` | older form: `#` and eight hexadecimal digits, two for each ink |
| `RGB` | older form: `#` and six hexadecimal digits |
| `Spot` | 1 for a spot colour |
| `Register` | 1 for the colour that prints on every plate |

A colour with none of `SPACE`, `CMYK` and `RGB` is taken as Lab.

### Blends

One element `Gradient` with `Name` for each, and in it one `CSTOP` for each stop.

| Attribute | Meaning |
|---|---|
| `RAMP` | place from 0 to 1 |
| `NAME` | name of a colour |
| `SHADE` | strength of that colour in percent; 100 if missing |
| `TRANS` | opacity from 0 to 1; 1 if missing |

## Open questions and notes

- SwatchBooker compares the text of `Spot` with a number and so, as far as the source shows, never finds a spot colour.
- Still to find: when the newer form began

## Sources

- Date: no source
- [util_color.cpp](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/util_color.cpp)
- [scribus.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/scribus.py)

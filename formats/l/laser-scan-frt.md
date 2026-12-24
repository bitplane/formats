---
id: laser-scan-frt
name: "Laser-Scan FRT"
also_known_as: ["Feature Representation Table"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["frt", "sri", "tri"]
mime_types: []
platforms: ["VAX/VMS"]
developers: ["Laser-Scan"]
first_released: "<=1983"
date_basis: "sourced limit: first issue of the manual of its library, 14 June 1983"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["a second reader"]
---

# Laser-Scan FRT

The key to a Laser-Scan map. A [Laser-Scan IFF](../l/laser-scan-iff.md) file says only that a line is, for example, feature 27. The FRT file says that feature 27 is drawn as a blue dashed line half a millimetre wide. It is a text file. Two more files belong to it, one with the shapes of the symbols and one with the letters of the fonts.

## How to recognise it

There is no signature. The lines begin with one of the words `FRT`, `PRIORITY`, `SCT`, `GROUP`, `PATTERN`, `FILL` or `ACD`. Everything after a `!` is a remark, and many files start with several lines of remarks.

## Versions and variants

- **`.FRT`** is the table, as text.
- **`.SRI`** holds the symbols. It is a [Laser-Scan IFF](../l/laser-scan-iff.md) file in which the serial number of a feature is the number of the symbol. The coordinates run from -1 to 1.
- **`.TRI`** holds the fonts, in the same way. Each layer is a font (1 to 127), and the serial number is the code of the character.

The three files together were called a scheme.

## What opens it

Nothing found besides the maker's own programs.

## Documentation

- [FRT User Guide](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/GUIDE/FRT_USER_GUIDE/FRT_USER_GUIDE.MEM), the maker's description, 1997
- [FRTLIB](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/REFERENCE/FRTLIB.RNO), the manual of the library for programmers
- The maker's reader itself: [FRTINI.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTINI.SRC) (lines `FRT` and `SCT`), [FRTRPR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRPR.SRC) (`PRIORITY`), [FRTRGP.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRGP.SRC) (`GROUP`), [FRTRLP.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRLP.SRC) (`PATTERN`), [FRTRFL.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRFL.SRC) (`FILL`), [FRTRAC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRAC.SRC) (`ACD`)

## Samples

- [TEST.FRT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/BUILD/TEST.FRT) and [XGIS.FRT](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/TECHNICAL/XGIS.FRT), in the source code of LAMPS. Not opened for this page.

## Original software

LAMPS (Laser-Scan Automated Map Production System) for VAX/VMS, among others its editor LITES2 and its plotting program FPP. The [source code](https://github.com/1SpatialGroupLtd/VMSLAMPS) was released in 2024.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) holds the maps that are drawn with these tables.
- [GDB Text Export (GTE)](../p/pci-gte.md) is another old text format for maps.

## Technical specification

Plain text. Each line is a record. Its parts are separated by blanks or tabs and stand in a fixed order. Sizes are in millimetres. The guide wants the records in the order `FRT`, `PRIORITY`, `SCT`, `GROUP`, `PATTERN`, `FILL`, `ACD`.

**`FRT code type colour width size second [flags [tool [description]]]`**, one line for each feature code. The codes run from 0 to 32767 and must rise from line to line.

| Type | Drawn as | Size | Second code |
|---|---|---|---|
| 1 | line | offset, + to the right | number of a pattern |
| 2, 3 | arc given by an end, the centre and the other end, clockwise or anticlockwise | not used | number of a pattern |
| 4, 5 | arc or full circle through three points | not used | number of a pattern |
| 6 | smooth curve | offset | number of a pattern |
| 7, 8, 9 | symbol: upright, turned, or turned and scaled | size | number of the symbol |
| 10 | text | size | number of the font, negative for slanted |
| 11 | row of symbols along a line | size | number of the symbol |
| 12 | area | distance of the hatching, 0 for 5 mm | filling, see below |

- **Colour** is an index. For symbols and texts 0 means that the lines `SCT` give the colours.
- **Width** 0 is the thinnest line.
- **Filling:** 0 outline only, -1 solid, below -1 a line `FILL`; 1 horizontal, 2 vertical, 3 and 4 slanted by 45 and -45 degrees, 5 is 1 and 2 together, 6 is 3 and 4 together. 101 to 106 are the same with an outline. 10000 to 13600 is any angle, as 10000 plus tenths of a degree, and 20000 to 23600 the same with an outline.
- **Flags** are added up: 1 let the plotter draw the arc, curve, symbol or text; 2 dashed, 4 dotted, 8 dashes and dots, all by the plotter. 1024 means that a pattern goes on through gaps, or that symbols are cut at the edge of an area. The guide lists five more.

**`PRIORITY code priority representation …`** gives the order in which features are drawn, with up to eight pairs for each feature code. `representation` is the feature code whose look is used. So a motorway can be drawn first wide and black, then narrower and blue, then with a thin line in the middle. A lower priority is drawn first. `PRIORITY DEFAULT n` is for all others.

**`SCT …`** has the same parts as `FRT`. It is for the lines within symbols and letters.

**`GROUP name 1,3,5,7-9 [description]`** gives a name to a set of feature codes.

**`PATTERN number major minor major-count minor-count length major-size minor-size major-width minor-width [flags [offset]]`** is a line pattern of two parts, such as dashes and symbols. `major` and `minor` are symbol numbers, or 0 for a dash. The counts say how often a part is repeated: 0 means once, 1 means twice in a row. `length` is the length of the whole pattern; what the parts leave over is shared out as gaps. The two widths are the sizes of the symbols. The flags say, among other things, whether the pattern is stretched to fit the line (2), whether it starts again at every point (1), and whether every other symbol is turned over (4 and 8).

**`FILL number filling pattern [description]`** fills an area with patterned lines. The number is below -1. `filling` is as in `FRT`, from 1 up.

**`ACD TABLE n`** and **`ACD kind code name [lowest [highest [step]]]`** give names to the extra values that features and points can have. The kind is `I` whole number, `R` real, `C` four characters, `D` date or `T` time. The full code is 1000 times the table number plus the code. A `?` stands for a value left out. Table 0 is built in: 1 second feature code, 2 contour, 3 height, 4 and 5 what is on the left and right, 6 text, 91 to 93 X, Y and Z, and others.

## Open questions and notes

- The guide speaks of six sections and then lists seven kinds of lines.
- The guide says that a pattern line with a 0 in any place is ignored. Its own examples are full of zeros, and the maker's reader accepts them. It refuses a pattern only when its parts are longer than the whole, when both parts are empty, or when a symbol has the size 0.
- [Eclipse picture file (FRT)](../e/eclipse-frt.md) and [FRT MicroProf](../f/frt-microprof.md) have the same ending and nothing to do with it.

## Sources

- [FRT User Guide](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/GUIDE/FRT_USER_GUIDE/FRT_USER_GUIDE.MEM)
- [FRTLIB](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/REFERENCE/FRTLIB.RNO)
- [FRTINI.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTINI.SRC)
- [FRTRPR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRPR.SRC)
- [FRTRGP.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRGP.SRC)
- [FRTRLP.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRLP.SRC)
- [FRTRFL.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRFL.SRC)
- [FRTRAC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/FRTLIB/SRC/FRTRAC.SRC)

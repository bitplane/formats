---
id: interlis-1-itf
name: "INTERLIS 1 transfer file"
also_known_as: ["ITF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["itf"]
mime_types: []
platforms: []
developers: ["Eidgenössische Vermessungsdirektion (Swiss federal directorate for cadastral surveying)"]
first_released: "<=1997"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1013"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# INTERLIS 1 transfer file

The first version of the Swiss exchange format for land survey data. The file is plain text with a four-letter word at the start of each line. What the columns mean is written in a separate model file, so an `.itf` file can only be read fully together with its model.

## How to recognise it

The first line begins with `SCNT` and the last line is `ENDE`. Each line starts with a word of four letters.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| free form | fields are split by a space or a tab | reference manual |
| fixed form | fields have a fixed width, given in a format list (`.fmt`) made from the model | reference manual |
| INTERLIS 2 | a different format, in XML: see [INTERLIS 2 transfer file](../i/interlis-2-xtf.md) | reference manual of version 2 |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads `.itf`; needs a model in IlisMeta form (`.imd`) to know the tables |
| FME | reads and writes it with the added tool ili2fme (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [INTERLIS Version 1, Revision 1](https://www.interlis.ch/download/interlis1/ili1_ref_e.pdf): the maker's reference manual with the full layout
- [GDAL INTERLIS page](https://gdal.org/en/stable/drivers/vector/ili.html): how the model is given to the reader
- [PRONOM fmt/1013](https://pronom.nationalarchives.gov.uk/fmt/1013): the first and last words of the file
- [PRONOM fmt/1014](https://pronom.nationalarchives.gov.uk/fmt/1014): the model file `.ili` that belongs to it

## Samples

- Test files of GDAL: [Beispiel.itf](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/ili/Beispiel.itf) (837 bytes), [surface.itf](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/ili/surface.itf) (4,047 bytes)
- [Beispiel1a.itf](https://github.com/claeis/ilivalidator/blob/75c1612325b930b3321b373c2df774be5192c72a/test/data/Beispiel1a.itf), a test file of ilivalidator

## Original software

There is no original program: INTERLIS is a common format for many programs. The office's site offers tools for it:

- [INTERLIS tools](https://www.interlis.ch/downloads): among them the compiler ili2c and the checker ilivalidator

## Related formats

- [INTERLIS 2 transfer file](../i/interlis-2-xtf.md): the later version, in XML

## Technical specification

The file is a list of logical lines. Each starts with a word of four characters. Lines end with LF, and a CR may stand before it. A line that is too long is broken with a backslash at its end, and the next line then starts with `CONT` and a space.

The order of the words is:

| Word | Meaning |
|---|---|
| `SCNT` | start; free lines of description follow, up to a line `////` |
| `MOTR` or `MTID` | the model itself follows, or only its name |
| `MODL` … `EMOD` | one model |
| `TOPI` … `ETOP` | one topic |
| `TABL` … `ETAB` | one table |
| `OBJE` | one object: its number and its values |
| `PERI` | an optional identifier that stays the same between deliveries |
| `STPT`, `LIPT`, `ARCP`, `ELIN` | the points of a line, after the object they belong to |
| `ENDE` | end |

**Lines.** `STPT` is the first point. Each `LIPT` is the next point, joined by a straight line. For an arc, `ARCP` gives a point in the middle of the arc and the `LIPT` after it gives the end. `ELIN` closes the list. Coordinates are written as east, north and, if there is one, height.

**Areas.** The border is kept in a table of its own, with `EDGE` and `EEDG` around each piece of line, `LATT` for its values and `EFLA` at the end of the area. The area lies to the right of the line: the outer ring goes clockwise and islands go the other way. For single areas the table of borders comes after the main table. For a map that is divided into areas without gaps it comes before the main table, and the main table has one point inside each area.

**Values.** `@` stands for a missing value. A space inside a text is written as `_`. The model's format rules can change both characters. Dates are written YYYYMMDD. A value from a list of choices is written as its number, counted from 0. In the fixed form numbers stand at the right of their field and texts at the left.

## Open questions and notes

- How a table's columns are named and drawn isn't in the file. That is in the model (`.ili`), and in a separate description of the drawing if there is one.

## Sources

- [INTERLIS Version 1, Revision 1](https://www.interlis.ch/download/interlis1/ili1_ref_e.pdf)
- [GDAL INTERLIS page](https://gdal.org/en/stable/drivers/vector/ili.html)
- [PRONOM fmt/1013](https://pronom.nationalarchives.gov.uk/fmt/1013)
- [PRONOM fmt/1014](https://pronom.nationalarchives.gov.uk/fmt/1014)

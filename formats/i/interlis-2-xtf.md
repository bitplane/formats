---
id: interlis-2-xtf
name: "INTERLIS 2 transfer file"
also_known_as: ["XTF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xtf", "xml"]
mime_types: []
platforms: []
developers: ["KOGIS (Swiss federal office for the coordination of geographic information)"]
first_released: "<=2006"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1011", "fmt/653"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# INTERLIS 2 transfer file

The Swiss exchange format for map and land survey data, in XML. The names of the elements come from a data model that is written in the INTERLIS language and kept in a separate `.ili` file. Versions 2.3 and 2.4 differ so much in their XML that a reader needs separate code for them.

## How to recognise it

XML text. In version 2.3 the first element is `TRANSFER` with the namespace `http://www.interlis.ch/INTERLIS2.3`. In version 2.4 it is `transfer` in the namespace `http://www.interlis.ch/xtf/2.4/INTERLIS`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 2.2 | listed by PRONOM as fmt/1011 | PRONOM |
| 2.3 | element names in capital letters; one namespace for everything | manual of 2006 |
| 2.4 | names in small letters; a namespace for each data model and one for shapes; new shapes made of several parts | eCH-0031, version 2.0 of the standard, 2017 |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads `.xtf`; needs the model in IlisMeta form (`.imd`) |
| FME | reads and writes it with the added tool ili2fme (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [INTERLIS 2.3 Reference Manual, 2006](https://www.interlis.ch/download/interlis2/ili2-refman_2006-04-13_e.pdf): chapter 3 describes the file
- [eCH-0031, INTERLIS 2 Reference Manual, 2017](https://www.interlis.ch/download/interlis2/STAN_e_DEF_2017-10-27_eCH-0031_V2.0_INTERLIS_2-Reference_Manuel.pdf): the file of version 2.4, with an example and the XML schemas of the shapes
- [INTERLIS 2 documents](https://interlis.ch/en/dokumentation/interlis-2): the maker's list of manuals
- [GDAL INTERLIS page](https://gdal.org/en/stable/drivers/vector/ili.html): how the model is given to the reader
- [PRONOM fmt/653](https://pronom.nationalarchives.gov.uk/fmt/653): version 2.3

## Samples

- [Test data for INTERLIS 2.3](https://www.interlis.ch/downloads/testdatensaetze): on the office's site, as ZIP files
- Test files of GDAL: [ch.bazl.sicherheitszonenplan.oereb_20131118.xtf](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/ili/ch.bazl.sicherheitszonenplan.oereb_20131118.xtf) (250,525 bytes), [fpds2_v1_1.xtf](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/ili/fpds2_v1_1.xtf) (179,364 bytes)
- [Beispiel1.xtf](https://github.com/claeis/ilivalidator/blob/75c1612325b930b3321b373c2df774be5192c72a/docs/Beispiel1.xtf) (471 bytes), an example of ilivalidator

## Original software

There is no original program: INTERLIS is a common format for many programs. The office's site offers tools for it:

- [INTERLIS tools](https://www.interlis.ch/downloads): among them the compiler ili2c and the checker ilivalidator
- [iG/Check](https://www.interlis.ch/downloads/igcheck): checks transfer files

## Related formats

- [INTERLIS 1 transfer file](../i/interlis-1-itf.md): the older version, plain text with four-letter words

## Technical specification

**Version 2.3**

`TRANSFER` holds two parts:

- `HEADERSECTION` with the attributes `VERSION` and `SENDER`. In it `MODELS` lists each model with name, version and address. `ALIAS`, `OIDSPACES` and `COMMENT` are optional. `ALIAS` is a table that lets a program read data of an extended model when it only knows the basic one.
- `DATASECTION` with one or more baskets. A basket is an element named `Model.Topic` with the attribute `BID`. Each object in it is an element named `Model.Topic.Class` with the attribute `TID`.

A file can also hold only the changes since the last delivery. Then the basket has the attribute `KIND`, objects have `OPERATION`, and removed objects are listed as `DELETE`.

Shapes:

| Element | Contents |
|---|---|
| `COORD` | `C1`, `C2` and, if there is one, `C3` |
| `POLYLINE` | first a `COORD`, then one element for each piece: `COORD` for a straight line, `ARC` for an arc |
| `ARC` | `C1`, `C2`, (`C3`) for the end, `A1`, `A2` for a point on the arc, and optionally the radius `R` |
| `SURFACE` | one or more `BOUNDARY`, each made of one or more `POLYLINE` that close it together. The first is the outer border, the others are holes |

If `R` is given it wins over the point `A1`, `A2`. It is positive when the arc goes clockwise from start to end. The height along an arc runs evenly from its start to its end.

A missing value is left out. A choice from a list is written by its name, and a choice inside another is joined with a dot, such as `red.crimson`. Binary data stands in `BINBLBOX` as Base64, and other XML in `XMLBLBOX`.

**Version 2.4**

The parts are `ili:headersection` and `ili:datasection`. Baskets and objects are named only by topic and class, in the namespace of their model, with the attributes `ili:bid` and `ili:tid`. Shapes are in the namespace `http://www.interlis.ch/geometry/1.0`: `coord`, `polyline`, `arc` (with `c1` to `c3`, `a1`, `a2`, `r`) and `surface` with one `exterior` and any number of `interior`. There are also `multicoord`, `multipolyline` and `multisurface`.

## Open questions and notes

- How the shapes are drawn (colours, line widths, signs) isn't part of the file.
- GDAL's page speaks of INTERLIS 2 in general. Whether its driver reads version 2.4 was not checked.

## Sources

- [INTERLIS 2.3 Reference Manual, 2006](https://www.interlis.ch/download/interlis2/ili2-refman_2006-04-13_e.pdf)
- [eCH-0031, INTERLIS 2 Reference Manual, 2017](https://www.interlis.ch/download/interlis2/STAN_e_DEF_2017-10-27_eCH-0031_V2.0_INTERLIS_2-Reference_Manuel.pdf)
- [INTERLIS 2 documents](https://interlis.ch/en/dokumentation/interlis-2)
- [GDAL INTERLIS page](https://gdal.org/en/stable/drivers/vector/ili.html)
- [PRONOM fmt/653](https://pronom.nationalarchives.gov.uk/fmt/653)

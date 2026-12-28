---
id: edigeo
name: "EDIGéO"
also_known_as: ["EDIGEO", "AFNOR Z 52000"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["thf", "gen", "geo", "dic", "scd", "qal", "vec"]
mime_types: []
platforms: []
developers: ["AFNOR"]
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
needs: ["date", "original software"]
---

# EDIGéO

A French standard for exchanging maps, best known from the digital land register. One data set is a group of text files with the same start of the name. They describe nodes, lines and areas, the objects made of them, and how these belong together.

## How to recognise it

- The main file ends in `.THF`
- Every line has a colon as its 8th character, for example `RTYSA03:PAR`

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [GDAL](https://gdal.org/en/stable/drivers/vector/edigeo.html) | free library, reads it; needs the `.THF` file. Its page links to sample files |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/edigeo/edigeo.htm) | commercial converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ogredigeodatasource.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/edigeo/ogredigeodatasource.cpp), GDAL's reader. The description here is taken from it
- The standard is AFNOR Z 52000. The French land register offers a copy on its site, which couldn't be opened
- [Standard EDIGéO of the land register, version 1.3](https://static.data.gouv.fr/resources/plan-cadastral-informatise/20250825-085949/standard-edigeo-modifie-2025-f-v1.3.pdf), 2025, in French, linked from [the page of the land register](https://cadastre.data.gouv.fr/datasets/plan-cadastral-informatise) (the PDF was not checked: its site refuses automated readers)

## Samples

- [Test files of GeoTools](https://github.com/geotools/geotools/tree/affa340d16681f1bb78673d23fb38a6c1eb2b38a/modules/unsupported/edigeo/src/test/resources/org/geotools/data/edigeo/test-data): one data set of the land register, `E000AB01.THF` with `EDAB01S1.VEC`, `EDAB01SE.GEO` and others
- [The whole French land register](https://cadastre.data.gouv.fr/data/dgfip-pci-vecteur/2026-09-01/edigeo/feuilles/) in this format, state of September 2026 (not checked: the site refuses automated readers)

## Original software

None found. In December 2026 archive.org was searched for EDIGéO and nothing fitting was found. Many programs write this standard form. The best known source of files is the French land register.

## Related formats

None known.

## Technical specification

All files are text with lines of up to 80 characters:

| Characters | |
|---|---|
| 1–3 | name of the field |
| 4–5 | type of the field: `SA`, `SN`, `SD`, `ST`, `CC` for coordinates, `CP` for a reference, … |
| 6–7 | length of the value, two digits |
| 8 | `:` |
| from 9 | the value |

A line that starts with `NEXT ` goes on with the value of the line before.

A record starts with `RTYSA`, its type, and `RIDSA`, its name. The fields after it belong to it up to the next `RTYSA`. A reference (`…CP`) has four parts divided by `;`. The third is the type and the fourth the name of the record it points to. Coordinates are written `x;y`.

### The files

| Ending | |
|---|---|
| THF | the main file. `LONSA` is the name of the set. `GNNSA`, `GONSA`, `QANSA`, `DINSA`, `SCNSA` and `GDNSA` name the other files |
| GEN | the area covered: `CM1CC` smallest, `CM2CC` largest x and y |
| GEO | the coordinate system in `RELSA`, such as `LAMB1`, `LAMB93` |
| DIC | the names of the object kinds and attributes |
| SCD | the object kinds and attributes that are used |
| QAL | dates: `ODASD` made, `UDASD` changed |
| VEC | the shapes and objects. There can be several, one `GDNSA` line each |

A file is found by the name of the set, the name in the THF file and the ending, joined together.

### DIC and SCD

- DIC: records `DID` (kinds) and `DIA` (attributes) with a name in `LABSA`. `TYPSA` gives the type of an attribute, `R` or `E` decimal, `I` or `N` whole number
- SCD: records `OBJ` with a shape in `KNDSA` (`ARE` area, `LIN` line, `PCT` point), references to its attributes in `AAPCP` and to the dictionary in `DIPCP`. Records `ATT` with the width in `CANSN`

### VEC

| Type | |
|---|---|
| PNO | node, one coordinate pair in `CORCC` |
| PAR | line, two or more `CORCC` |
| PFE | area. It has no coordinates of its own |
| FEA | an object. `SCPCP` is its kind, each `ATPCP` an attribute, followed by its value in `ATVST` or, as a code, in `ATVCP` |
| LNK | a link between two or more records, given in `FTPCP` |

Links do the work:

| From, to | Meaning |
|---|---|
| PAR, PFE | the line is part of the border of the area |
| FEA, PFE | the object is this area |
| FEA, PAR | the object is made of these lines |
| FEA, PNO | the object is this point |
| PAR, PNO | the line starts or ends at the node |
| FEA, FEA | two objects belong together, such as a name and the thing it names |

To draw an area, collect the lines linked to its PFE and join them end to end. More than one closed ring means that the area has holes.

## Open questions and notes

- The layout comes from one reader, GDAL. Kinds of file it skips, such as those with pictures, aren't described here
- GDAL treats the texts of the French land register in a special way: their size, angle and font come from attributes of the object `ID_S_OBJ_Z_1_2_2`

## Sources

- Date: no source
- [ogredigeodatasource.cpp](https://github.com/OSGeo/gdal/blob/d9e7fa1d62b59ead99e2ed80ad85f69f34937e52/ogr/ogrsf_frmts/edigeo/ogredigeodatasource.cpp)

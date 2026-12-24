---
id: cxf-italian-cadastral
name: "CXF (Italian land register map)"
also_known_as: ["Cadastral Exchange Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["cxf", "ctf"]
mime_types: []
platforms: ["Windows"]
developers: ["Agenzia delle Entrate"]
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
needs: ["date", "samples", "documentation"]
---

# CXF (Italian land register map)

Maps of the Italian land register. A file is one sheet with its parcels, buildings, roads, water, symbols and texts, as plain text with one value on each line.

## How to recognise it

The first line is `MAPPA`, `MAPPA FONDIARIO` or `QUADRO D'UNIONE`. Later lines have the words `BORDO`, `TESTO`, `SIMBOLO`, `FIDUCIALE` and `LINEA`, and the last is `EOF`.

## Versions and variants

The first line tells the three kinds of map apart: `MAPPA`, `MAPPA FONDIARIO`, and `QUADRO D'UNIONE`, an overview of the sheets.

## What opens it

| Program | What it does |
|---|---|
| CXF_in | an addition to QGIS |
| catasto-ingest | loads the maps into a database |
| CXF Tools | converts to Shapefile and DXF; free, for Windows |
| Cadcorp SIS | opens CXF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CXF_in's reader](https://github.com/saccon/CXF_in/blob/d10a8b1f76dbfbb6ddc368cb486eb9e647859c95/db_load_cxf.py): all objects, with islands and the kinds of areas.
- [catasto-ingest's reader](https://github.com/catasto-open/catasto-ingest/blob/e411b4f8b3ade39ad13969feba4fb527a3016ed7/libs/src/catasto/catasto/parser.py), with [names of the fields](https://github.com/catasto-open/catasto-ingest/blob/e411b4f8b3ade39ad13969feba4fb527a3016ed7/libs/src/catasto/catasto/schemas/carto.py): the head, the file name and all objects.
- [CXF in the help of Cadcorp SIS](https://help.cadcorp.com/en/9.0/SIS/Datasets_CXFDataset.html): what the format is for.

## Samples

None recorded yet.

## Original software

- [CXF Tools](https://github.com/EspropriTools/CXF-Tools/tree/561f248f7a3164edbc5a25693693790a3953550c), project page.

## Related formats

- [QCad font (CXF)](../q/qcad-cxf.md) is a font format with the same ending.
- [Shapefile](../s/shapefile.md)

## Technical specification

**File name.** It has 11 characters: the code of the town (4), section (1), sheet (4), annex (1) and a letter or 0 for a detail map (1).

**Head.** Three lines: the kind of map, its name, and the scale number of the original map. The two readers disagree about `QUADRO D'UNIONE`: catasto-ingest expects the name there too, CXF_in only the scale.

**Objects.** Each starts with a line that has its name. A `\` after the name means that it lies outside the sheet's edge.

| Name | Lines that follow |
| --- | --- |
| `BORDO` (area) | identifier; text size; text angle; place of the text x, y; a point inside x, y; number of islands; number of all points; for each island its number of points; then x and y of all points |
| `TESTO` (text) | the text; size; angle; x, y |
| `SIMBOLO` (symbol) | number of the symbol; angle; x, y |
| `FIDUCIALE` (survey point) | number; number of the symbol; x, y; place of the label x, y |
| `LINEA` (line) | kind of line; number of points; x and y of each |

The points of an area begin with its outer edge and go on with the islands. The outer edge has as many points as are left when the islands' numbers are taken from the total. Angles are in radians.

**Kinds of areas** follow from the identifier:

| Identifier | Meaning |
| --- | --- |
| the name of the map, or 11 characters | edge of the sheet |
| `STRADA` | road |
| `ACQUA` | water |
| ends with `+` | building |
| anything else | parcel, with its number |

**Coordinates** are in metres. Old maps use local Cassini-Soldner systems, newer ones Gauss-Boaga. The file doesn't say which.

## Open questions and notes

- For the size of a text CXF_in calculates size × scale / 10000 to get metres.
- The tax office's own description is on www.agenziaentrate.gov.it (not checked: the site refuses automated readers).
- No year was found for the first version.

## Sources

- Date: no source
- [CXF_in's reader](https://github.com/saccon/CXF_in/blob/d10a8b1f76dbfbb6ddc368cb486eb9e647859c95/db_load_cxf.py)
- [catasto-ingest's reader](https://github.com/catasto-open/catasto-ingest/blob/e411b4f8b3ade39ad13969feba4fb527a3016ed7/libs/src/catasto/catasto/parser.py)
- [names of the fields](https://github.com/catasto-open/catasto-ingest/blob/e411b4f8b3ade39ad13969feba4fb527a3016ed7/libs/src/catasto/catasto/schemas/carto.py)
- [CXF in the help of Cadcorp SIS](https://help.cadcorp.com/en/9.0/SIS/Datasets_CXFDataset.html)

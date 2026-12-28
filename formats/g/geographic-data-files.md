---
id: geographic-data-files
name: "Geographic Data Files (GDF)"
also_known_as: ["GDF", "CEN GDF 3.0", "ISO GDF 4.0", "ISO GDF 5.0", "ISO 14825", "ENV 14825"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gdf"]
mime_types: []
platforms: []
developers: []
first_released: "<=1992"
date_basis: "sourced limit: version 2.1 is of October 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader", "documentation"]
---

# Geographic Data Files (GDF)

GDF is the standard exchange format for road maps in car navigation systems. Map makers such as NAVTEQ and Tele Atlas delivered their road networks in it. It is not meant to be used directly: other firms turn it into a more compact form of their own.

## How to recognise it

- Text in records of a fixed layout. The records at the beginning describe the volume and the dataset. No signature is recorded.

## Versions and variants

| Version | Standard | What is said about it |
|---|---|---|
| GDF 2.1 | | October 1992 |
| GDF 2.2 | | November 1994 |
| GDF 3.0 | ENV 14825:1996 | European; came out of the project EDRM (European Digital Road Map) |
| GDF 4.0 | ISO 14825:2004 | international |
| GDF 5.0 | ISO 14825:2011 | adds XML and SQL forms and three dimensions |

- NAVTEQ, Tele Atlas and ETAK each wrote slightly different files that don't quite follow the standard.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads GDF 3.0 and the variants of the map makers (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISO 14825:2011](https://www.iso.org/standard/54610.html), the standard, sold by ISO; it was not read for this page.
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/gdf/gdf.htm), with the levels and the names of the records.
- [Wikipedia: Geographic Data Files](https://en.wikipedia.org/wiki/Geographic_Data_Files), history and versions.
- [Vehicle location and navigation systems](https://archive.org/details/vehiclelocationn0000zhao) (1997), a book by Yilin Zhao, with the dates of versions 2.1 and 2.2. Only parts of it were seen, in the search of the Internet Archive

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Vector Product Format](../v/vector-product-format.md) and [National Transfer Format](../n/national-transfer-format.md), other map formats with nodes, edges and faces.
- Not the drawing format [IBM GDDM Graphics Data Format](../i/ibm-gddm-gdf.md).

## Technical specification

A volume holds datasets, a dataset holds sections, and a section holds layers, each with a header record. The header also gives a scale and an offset for the coordinates.

The map has three levels. Only the lowest holds coordinates; the higher ones point to it.

| Level | Contents |
|---|---|
| 0 | nodes, edges and faces, which don't overlap |
| 1 | simple features such as pieces of road, rivers, borders and signposts, with attributes (one-way street, width, number of lanes) and relations (a turn that is forbidden) |
| 2 | complex features put together from those of level 1, such as a whole crossing |

FME hands on the records under the names of the standard and refers to the standard for their meaning. Among the names are `VOLHDREC`, `DSHDREC`, `SECHREC`, `LAYHREC` and `VOLTERMREC` for the headers and the end, `FIELDEFREC`, `RECDEFREC`, `ATDEFREC` and `FEATDEFREC` for definitions, `XYZREC`, `KNOTREC`, `NEDGEREC` and `FACEREC` for the lowest level, and `POFEREC`, `LINFREC`, `ARFEREC`, `COMPFEREC`, `NAMEREC`, `TIMEREC` and `RELATREC` for the features.

## Open questions and notes

- The widths and codes of the records are in the standard, which is sold, so they are not given here. No open program that reads the format was found.

## Sources

- [ISO 14825:2011](https://www.iso.org/standard/54610.html)
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/gdf/gdf.htm)
- [Wikipedia: Geographic Data Files](https://en.wikipedia.org/wiki/Geographic_Data_Files)
- [Vehicle location and navigation systems](https://archive.org/details/vehiclelocationn0000zhao)

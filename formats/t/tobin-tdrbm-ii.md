---
id: tobin-tdrbm-ii
name: "TOBIN TDRBM II"
also_known_as: ["TDRBM", "TOBIN TDRBM II Data Distribution Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["TOBIN"]
first_released: "<=1998"
date_basis: "sourced limit: specification 2.4 of 28 January 1998, named by [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/tdrbm/tdrbm.htm)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader", "documentation", "date"]
---

# TOBIN TDRBM II

A text format in which the company TOBIN, an old maker of aerial maps in San Antonio, Texas, handed out its survey maps, with points, lines, areas and labels. Its main lines are known; the exact columns aren't known here.

## How to recognise it

- Each line starts with `0`, `2` or `3`

## Versions and variants

Version 2.4 of the specification is from 28 January 1998.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/tdrbm/tdrbm.htm) | commercial converter, writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/tdrbm/tdrbm.htm) and [on its shapes](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/tdrbm/Feature_Representation.htm)
- TOBIN had the specification on its own site, which doesn't allow automatic reading

## Samples

None recorded yet.

## Original software

TOBIN sold the data itself, not a program for it. The company was called Tobin International from 1998, and P2 Energy Solutions bought it in 2004.

## Related formats

None known.

## Technical specification

The file is ASCII text in fixed columns. The first character of a line tells its kind:

| Character | |
|---|---|
| 0 | head of an object |
| 2 | label, up to 32 characters, set to the right |
| 3 | one pair of coordinate values, which stands for a piece of a line |

An object is one head, then any number of labels, then its coordinates. A label can't stand alone.

In the head, column 4 is a digit from 0 to 6. It stands for the land survey system, and decides what columns 5 to 32 hold. The head also has a logical level.

The other columns aren't known.

## Open questions and notes

None.

## Sources

- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/tdrbm/tdrbm.htm)
- [on its shapes](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/tdrbm/Feature_Representation.htm)
- [90 years of Tobin](https://www.prnewswire.com/news-releases/from-maps-to-megabytes-p2s-tobin-celebrates-90-years-300698338.html), press release of P2 Energy Solutions, 2018: the company

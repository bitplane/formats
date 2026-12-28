---
id: winplot
name: "Winplot graph"
also_known_as: ["Peanut Software Winplot"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["wp2", "wp3"]
mime_types: []
platforms: ["Windows"]
developers: ["Richard Parris"]
first_released: "<=2008"
date_basis: "sourced limit: a guide to the Winplot of 22 August 2008 names the ending .wp2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Winplot graph

Graphs of Winplot, a free program for Windows that draws curves and surfaces from formulas. Its author, Richard Parris, taught mathematics at Phillips Exeter Academy. The program exists in fifteen languages.

## How to recognise it

By TrID's list:

| Ending | How it starts | Made from |
|---|---|---|
| `.wp2` | `49 03 00 00` | 11 files |
| `.wp3` | `C1 03 00 00` | 11 files |

As little-endian numbers these are 841 and 961. They may be a version or a size.

## Versions and variants

- `.wp2`: a graph in two dimensions
- `.wp3`: by its name, a graph in three dimensions. TrID calls the two "v2" and "v3"; no source was found that says these are versions

## What opens it

| Program | What it does |
|---|---|
| Winplot (Windows, closed) | the program itself, free; its last version is 1.55 of 2012 |

## Documentation

No description was found.

- [Winplot](https://math.hawaii.edu/wordpress/winplot/), a guide by the University of Hawaii, with a part on saving and opening files
- [Winplot](https://en.wikipedia.org/wiki/Winplot) on Wikipedia
- [TrID's definition of .wp2](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wp2.trid.xml), from 11 files
- [TrID's definition of .wp3](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wp3.trid.xml), from 11 files

## Samples

None recorded yet.

## Original software

- [Winplot 1.25 in Spanish](https://archive.org/details/winplot-v1.25-espanol) at the Internet Archive

It was not opened for this page.

## Related formats

- [XWIN-PLOT layout](../x/xwinplot-layout.md): a program with nearly the same name

## Technical specification

The layout isn't known beyond the first four bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Winplot](https://math.hawaii.edu/wordpress/winplot/) at the University of Hawaii. By Wikipedia the program goes back to 1985
- [Winplot](https://en.wikipedia.org/wiki/Winplot)
- [TrID's definition of .wp2](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wp2.trid.xml)
- [TrID's definition of .wp3](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wp3.trid.xml)

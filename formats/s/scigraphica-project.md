---
id: scigraphica-project
name: "SciGraphica project"
also_known_as: []
kinds: ["vector", "scientific or geospatial", "document, catalogue or container"]
extensions: ["sg"]
mime_types: []
platforms: ["Linux"]
developers: ["SciGraphica project"]
first_released: "<=2001"
date_basis: "sourced limit: news of December 2001 on the project's page"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "MIME type"]
---

# SciGraphica project

Tables of numbers and the graphs drawn from them, saved by SciGraphica. This free program was meant as a copy of Microcal Origin. It draws graphs in 2D, 3D and with polar axes.

## How to recognise it

The file is XML. The first element is `<sg:Project`, with the name `http://scigraphica.sourceforge.net`. The extension is `.sg`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SciGraphica](https://scigraphica.sourceforge.net/) | the original program, free and open source |
| [`dat22sg.sh`](https://github.com/reduce-algebra/mtt/blob/476fe0339df7447dcc2435bb339a9c84fb45d1ec/mtt/bin/trans/dat22sg.sh) | script from the MTT modelling tools; writes a project file from a table of numbers |

## Documentation

- [SciGraphica](https://scigraphica.sourceforge.net/): the program, its features and news
- [SciGraphica tutorial](https://scigraphica.sourceforge.net/docs/Tutorial1/tutoriala3.html): saves a project as `tutorial1.sg`
- [MTT, `dat22sg.sh`](https://github.com/reduce-algebra/mtt/blob/476fe0339df7447dcc2435bb339a9c84fb45d1ec/mtt/bin/trans/dat22sg.sh): shows the parts of a project with one table

## Samples

None recorded yet.

## Original software

- [SciGraphica 0.8.0](https://archive.org/details/tucows_164897_SciGraphica), source code

## Related formats

None known.

## Technical specification

As the MTT script writes it, for version 0.61:

| Element | Meaning |
|---|---|
| `sg:Project` | the whole file |
| `sg:Summary` | facts about the project |
| `sgw:Worksheet` | a table |
| `sgw:Geometry`, `sgw:Name`, `sgw:MaxCol`, `sgw:MaxRow` | place, name and size of the table |
| `sgw:Column` | a column |
| `sgw:Cell` | a cell, with `sgw:Content` or `sgw:Formula` |

How graphs are stored isn't shown there.

## Open questions and notes

None recorded yet.

## Sources

- [SciGraphica](https://scigraphica.sourceforge.net/)
- [SciGraphica tutorial](https://scigraphica.sourceforge.net/docs/Tutorial1/tutoriala3.html)
- [MTT, `dat22sg.sh`](https://github.com/reduce-algebra/mtt/blob/476fe0339df7447dcc2435bb339a9c84fb45d1ec/mtt/bin/trans/dat22sg.sh)

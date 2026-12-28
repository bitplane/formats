---
id: stata-gph
name: "Stata graph (GPH)"
also_known_as: []
kinds: ["vector"]
extensions: ["gph"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["StataCorp"]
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
needs: ["date", "reverse engineering"]
---

# Stata graph (GPH)

Graphs of Stata, a program for statistics. The usual kind keeps the numbers behind the graph, so that Stata can draw it anew in another style, and the data can be taken out again.

## How to recognise it

Newer files start with `StataFileTM:00001:01`, by TrID's list. Files of the live kind go on with `000:LiveGPH:`, by a [signature made from 65 files](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/g/gph2/Stata-Graph-1.0-signature-file.xml).

## Versions and variants

| Kind | What it holds |
|---|---|
| old | graphs of Stata 7 or earlier |
| as-is | a recording of the finished picture; it can't be changed, and is mostly smaller |
| live | the data and everything else needed to draw the graph again; this is what Stata saves if nothing else is asked for |

The live kind has a version of its own: 7 in Stata 17, 8 in Stata 18. Stata 17 can't open a live file of Stata 18, but it can open the as-is kind.

## What opens it

| Program | What it does |
|---|---|
| Stata (Windows, macOS, Unix; closed) | the program itself; `graph use` shows a file, `graph describe` tells its kind, date and size |

## Documentation

- [Using gph files](https://www.stata.com/manuals/g-4conceptgphfiles.pdf), from the Stata manual: the three kinds, and how to get the data out
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/gph.trid.xml), from 18 files

## Samples

- [`Forecast_Changes_Zoomed.gph`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/g/gph2/Forecast_Changes_Zoomed.gph) (12,066 bytes), [`Forecast_Levels_Zoomed.gph`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/g/gph2/Forecast_Levels_Zoomed.gph) (13,232 bytes) and [`Figure_4G.gph`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/g/gph2/Figure_4G.gph) (14,082 bytes)
- [The folder they are in](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/g/gph2), 65 graphs collected by G. Lepore

## Original software

[Stata 3, student version](https://archive.org/details/wadsworth-publishing-stata-3-student-version-1992-10-english-3.5-720-kb) from 1992. Graphs of that time are of the old kind.

## Related formats

- [Elf GPH](../e/elf-gph.md): another thing with the same ending
- [Freelance chart (CH1, GPH)](../f/freelance-chart.md): another thing with the same ending

## Technical specification

Stata's manual gives no layout. It says that the files are binary and the same on every computer. The numbers behind each part of the graph are stored in sets that Stata calls sersets. A graph with three parts holds three of them, numbered from 0. Each can be loaded in Stata as a table.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Using gph files](https://www.stata.com/manuals/g-4conceptgphfiles.pdf)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/gph.trid.xml)

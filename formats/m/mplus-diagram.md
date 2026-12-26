---
id: mplus-diagram
name: "Mplus diagram"
also_known_as: []
kinds: ["scientific or geospatial", "vector"]
extensions: ["dgm"]
mime_types: []
platforms: []
developers: ["Muthén & Muthén"]
first_released: "2012"
date_basis: "sourced: Mplus Diagrammer came with Mplus 7, the maker's version history"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "second reader"]
---

# Mplus diagram

Written by the statistics program Mplus when it has worked out a model. The program's Diagrammer draws a path diagram from it: squares and circles for the variables, arrows with the estimated numbers.

## How to recognise it

- Ending `.dgm`
- Plain text; the first two lines are `VERSION` with a number (`VERSION 1.1.0` in the files opened) and `INPUT`

## Versions and variants

A diagram drawn or changed by hand is saved with the ending `.mdg`, which holds the diagram and the input file. Its layout is not known.

## What opens it

| Program | What it does |
|---|---|
| [Mplus Diagrammer](https://www.statmodel.com/download/Mplus%20Diagrammer.pdf) | part of Mplus; edits the diagram and exports PDF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mplus Diagrammer](https://www.statmodel.com/download/Mplus%20Diagrammer.pdf), the maker's guide. It says what the files are for, not how they are built
- [Version history](https://www.statmodel.com/verhistory.shtml) of Mplus

## Samples

- [ms_fig2.dgm](https://github.com/amelia-m/mplusplus/blob/cd6bf2bd3a46dba74e8f0a23c397863f63e78713/dgm/ms_fig2.dgm), [mptext1.dgm](https://github.com/ARPeters/Utilities/blob/675ce52bc9661fe90ff4c8b257a3cf794c0030ac/MPLUS_automation_practice/mptext1.dgm) and [sem_area_simple.dgm](https://github.com/lanzhou-psy/COI_Neurocognition/blob/a4267d4256462849a77183ad4ad4fc5411e9aa2f/MPLUS/sem_area_simple.dgm)

## Original software

None recorded yet.

## Related formats

- [Dia](../d/dia.md) and [draw.io diagram](../d/drawio-diagram.md): general diagrams, with positions

## Technical specification

No description was found. What follows was read from three files by comparing the numbers with the model written in them.

1. `VERSION 1.1.0`
2. `INPUT`, the whole input file of the run, `INPUT_END`
3. Four lines with a small number each. Meaning not known
4. The estimator, such as `ML` or `WLSMV`
5. A number (1), the type of analysis (`GENERAL`), a number (0)
6. Three lines with the number of variables: ordinary ones (it seems those that something points to or that vary together), factors, and the remaining ones
7. One line with the names of all variables, in this order, in small letters
8. The number of levels, then a line with one number for each variable. It seems to be the column in the diagram; -1 stands at the variables that measure a factor
9. A number (0), then the number of factors. For each factor a line with its name and a line with the variables that measure it
10. The results, one per line

### Results

`kind group from to estimate error lower upper`, parted by blanks. `lower` and `upper` are the ends of an interval and may be missing. The group was 1 in all files.

| Last digit of the kind | Meaning |
|---|---|
| 1 | arrow from one variable to another |
| 2 | two variables that vary together |
| 4 | remaining variance |
| 5 | variance |

For the variances only one name is given. Where nothing was estimated, all numbers are 999. Kinds with a tens digit repeat the list with other, probably standardised, estimates.

The file holds no positions: the program arranges the shapes itself.

## Open questions and notes

None recorded yet.

## Sources

- [Mplus Diagrammer](https://www.statmodel.com/download/Mplus%20Diagrammer.pdf)
- [Version history](https://www.statmodel.com/verhistory.shtml)

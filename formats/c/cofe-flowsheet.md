---
id: cofe-flowsheet
name: "COFE flowsheet (FSD)"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["fsd"]
mime_types: []
platforms: ["Windows"]
developers: ["AmsterCHEM"]
first_released: "<=2015"
date_basis: "sourced limit: [notes on COCO 3.0](https://forum.colan.org/viewtopic.php?f=5&t=470&start=0), 13 July 2015, which speak of the older kind too"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# COFE flowsheet (FSD)

A plan of a chemical plant, with its streams and units, from COFE. This is the flowsheet program of the free COCO simulator.

## How to recognise it

- Old kind: starts with `FSD100` and four zero bytes, says the TrID definition from 33 files.
- New kind: a ZIP file with `flowsheet.xml` in it.

## Versions and variants

- COFE 2 and earlier: a binary file that only the maker knows.
- COFE 3, from 2015: XML in a ZIP file. The maker calls this an open format.

## What opens it

| Program | What it does |
|---|---|
| COFE | the original program |

## Documentation

- [COCO 3.0](https://forum.colan.org/viewtopic.php?f=5&t=470&start=0): the maker announces the new kind
- [Advice on changing a flowsheet from Matlab](https://forum.colan.org/viewtopic.php?f=5&t=589): what is in the ZIP file
- [TrID list](https://mark0.net/soft-trid-deflist-f.html): first bytes of the old kind

## Samples

[Sample flowsheets](https://www.cocosimulator.org/index_sample.html) at the maker, for example `HDA.fsd` and `Cavett.fsd`.

## Original software

- [Download page of AmsterCHEM](https://www.amsterchem.com/downloads.html), which sends its readers to cocosimulator.org for COCO with COFE

It was not opened for this page.

## Related formats

None known.

## Technical specification

The XML can be read and changed with common tools. A list of its elements was not found.

## Open questions and notes

None recorded yet.

## Sources

- [COCO 3.0](https://forum.colan.org/viewtopic.php?f=5&t=470&start=0)
- [Advice on changing a flowsheet from Matlab](https://forum.colan.org/viewtopic.php?f=5&t=589)
- [TrID list](https://mark0.net/soft-trid-deflist-f.html)

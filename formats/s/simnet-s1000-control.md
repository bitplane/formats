---
id: simnet-s1000-control
name: "SIMNET S1000 control file (S1K)"
also_known_as: ["S1K", "S1000"]
kinds: ["3D model or scene"]
extensions: ["s1k"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Texas Instruments"]
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# SIMNET S1000 control file (S1K)

A text that tells IRIS Performer which part of an S1000 landscape to load. S1000 was the format for the ground, buildings and models of SIMNET, a system in which crews of the United States Army trained with armoured vehicles in joined simulators. The landscape itself lies in other files.

## How to recognise it

By the ending `.s1k`. It is a text file without a signature. It has key words such as `S1KPROJ` and `SEARCH_WINDOW`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the control file and what the loader takes from the landscape

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Each line has a key word and its values. The guide gives these as examples:

| Word | Values |
|---|---|
| `S1KPROJ` | folder of the project |
| `PROJECT` | name of the project; the only thing that has to be given |
| `ASSEMBLY_PREFIX` | first part of the names, if it is not that of the project |
| `SEARCH_WINDOW` | smallest x and y, largest x and y: load only this part |
| `ORIGIN` | x and y of a zero point of one's own |
| `VIEWING_MODE` | `OTW`, `THERMAL` or `BOTH` |

The files of the S1000 landscape are not described there. The loader reads them through a library made by Loral.

## Open questions and notes

- The developer named above wrote the loader and its control file. The S1000 landscape is not theirs.
- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)

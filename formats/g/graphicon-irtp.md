---
id: graphicon-irtp
name: "Graphicon IRTP database"
also_known_as: ["IRTP", "Interactive Real-Time PHIGS"]
kinds: ["3D model or scene"]
extensions: ["irtp"]
mime_types: []
platforms: ["SGI IRIX"]
developers: []
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the loader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "samples", "specification"]
---

# Graphicon IRTP database

3D scenes for the Graphicon-2000, a machine that drew the pictures of simulators, among them those for the helicopter SH-60 of the United States Navy. The modelling system TopGen worked with the same files. The letters stand for Interactive Real-Time PHIGS.

## How to recognise it

By the ending `.irtp`. No signature was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TopGen (closed) | the modelling system for these scenes |
| Graphicon-2000 (closed) | the machine that draws them |
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: what the format is for, and what the loader leaves out
- [Annual report of Star Technologies](https://archive.org/details/micro_IA41159616_0046): on the Graphicon 2000 in Navy simulators

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

None known.

## Technical specification

The guide does not describe the bytes. It names two things in the format that its loader leaves out: planes that split a scene in two, and a common table of matrices.

## Open questions and notes

- The guide calls it a format of "AAI/Graphicon". Which company made it first was not found.
- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [Annual report of Star Technologies](https://archive.org/details/micro_IA41159616_0046)

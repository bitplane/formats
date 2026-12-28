---
id: performer-ptu
name: "IRIS Performer terrain control file (PTU)"
also_known_as: ["PTU"]
kinds: ["3D model or scene"]
extensions: ["ptu"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# IRIS Performer terrain control file (PTU)

A short text that tells IRIS Performer how to build a landscape out of two pictures. In the first the brightness is the height of the ground. The second is laid over the ground, for example a photograph from a satellite. The name comes from the Performer Terrain Utilities.

## How to recognise it

By the ending `.ptu`. It is a text file without a signature. It has no key words, only values in a fixed order.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [IRIS Performer test scene (IM)](../p/performer-im.md): another format made for IRIS Performer

## Technical specification

The values, in this order:

1. a name for the landscape
2. the number of levels of detail
3. the number of tiles in x and in y at the finest level
4. metres for each pixel of the surface picture, in x and in y
5. the height picture: its file name, its size in x and y, and the size wanted in x and y
6. the surface picture, with the same values
7. a second picture for fine detail, which may be missing
8. a table for blending the second picture with the first, which may be missing

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)

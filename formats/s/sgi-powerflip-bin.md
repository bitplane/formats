---
id: sgi-powerflip-bin
name: "Silicon Graphics BIN object"
also_known_as: ["powerflip object"]
kinds: ["3D model or scene"]
extensions: ["bin"]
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

# Silicon Graphics BIN object

Simple 3D objects of Silicon Graphics, made of four-sided faces only. The demonstration program powerflip and the drawing program Showcase used them. The file has no colours; IRIS Performer picks one at random for each file.

## How to recognise it

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `00 00 54 32` | magic number 0x5432 in 4 bytes, on machines that put the high byte first, as those of Silicon Graphics do |

The ending `.bin` is used for very many other things.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| powerflip (IRIX, closed) | a demonstration program that shows the objects |
| IRIS Showcase (IRIX, closed) | used the objects in its pictures |
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

The guide says that IRIS Performer came with several of these objects among its sample data. They were not looked at.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [Showcase 3D object (SGO)](../s/showcase-sgo.md): another simple 3D format of the same company, with colours

## Technical specification

| Size | Meaning |
|---|---|
| 4 | magic number, 0x5432 |
| 4 | number of corners, which is four times the number of faces |
| 4 | zero |
| 24 for each corner | the normal (x, y, z) and then the position (x, y, z), as 32-bit floating-point numbers |

Each four corners make one face.

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)

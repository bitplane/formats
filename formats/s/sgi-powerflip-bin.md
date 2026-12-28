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
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Silicon Graphics BIN object

Simple 3D objects of Silicon Graphics, made of four-sided faces only. The demonstration program powerflip and the drawing program Showcase used them. Most files have no colours; IRIS Performer picks one at random for each file.

## How to recognise it

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `00 00 54 23` | magic number 0x5423 in 4 bytes, on machines that put the high byte first, as those of Silicon Graphics do |

The guide to IRIS Performer prints the number as 0x5432. SGI's own program bounce tests for 0x5423.

The ending `.bin` is used for very many other things.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [bounce](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/bounce.c) (source code in C) | SGI's demonstration of the late 1980s, three objects that jump about in a room. This copy is changed for present systems and [runs in the browser](https://sgi-demos.github.io/sgi-demos/demos/bounce/web/) |
| powerflip (IRIX, closed) | a demonstration program that shows the objects |
| IRIS Showcase (IRIX, closed) | used the objects in its pictures |
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

They came with bounce, a demonstration program of SGI:

- [`x29.bin`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/x29.bin) (55,020 bytes), an aeroplane
- [`doughnut.bin`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/doughnut.bin) (55,308 bytes)
- [`logo.bin`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/logo.bin) (82,956 bytes), the sign of SGI
- [`vw.bin`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/vw.bin) (110,988 bytes), a car

The [same folder](https://github.com/sgi-demos/sgi-demos/tree/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce) has a martini glass and a candlestick. IRIS Performer came with such objects too, says its guide.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

## Related formats

- [Showcase 3D object (SGO)](../s/showcase-sgo.md): another simple 3D format of the same company, with colours

## Technical specification

| Size | Meaning |
|---|---|
| 4 | magic number, 0x5423 |
| 4 | number of corners, which is four times the number of faces |
| 4 | zero; otherwise the corners have a colour in place of the normal |
| 24 for each corner | the normal (x, y, z) and then the position (x, y, z), as 32-bit floating-point numbers |

Each four corners make one face. The colour is three whole numbers of 32 bits for red, green and blue. The guide doesn't mention this kind; it is in the source of bounce.

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [`bounce.c`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/bounce.c) and its [older copy](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/bounce/versions/bitsavers/bounce.c), as it came from SGI's tape

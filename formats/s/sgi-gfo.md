---
id: sgi-gfo
name: "SGI radiosity geometry"
also_known_as: ["GFO"]
kinds: ["3D model or scene"]
extensions: ["gfo"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1990"
date_basis: "sourced limit: SGI's own viewer gview had a manual page of April 1990, says the [project that brought it back](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/README.md)"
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

# SGI radiosity geometry

3D models with light already worked out, from Silicon Graphics. SGI's own list calls it a minor format that holds the output of a radiosity program. The guide to IRIS Performer knew only two files in it. One shows the German Pavilion that Mies van der Rohe built for Barcelona in 1929.

## How to recognise it

By the ending `.gfo`. It is a text file; the example in the guide begins with `scope {`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [gview](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/gview.c) (source code in C) | shows the files on the screen; written anew after SGI's viewer for IRIX 3, and also [runs in the browser](https://sgi-demos.github.io/sgi-demos/demos/gview/web/) |
| IRIS Performer (closed) | came with a loader for it, already in version 1.2 |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (1995), chapter 9: a description with an example
- [IRIS Performer: frequently asked questions](https://www.opennet.ru/docs/FAQ/OS/SGI/performer.html), with the list of loaders
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [SGI GFO Format](https://github.com/sgi-demos/sgi-docs/blob/f91a9b1951ba1a0a4572e8ba17160cef55d9f7dd/irisgl/pdf/SGI%20GFO%20Format.pdf) (PDF) in a collection of SGI's documents; it was not read for this page

## Samples

Both came with SGI's viewer gview in IRIX 3, with a short text about each:

- [`Barcelona.gfo`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/Barcelona.gfo) (635,701 bytes): the German Pavilion, 2,676 faces ([text](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/Barcelona.info))
- [`Sphere.gfo`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/Sphere.gfo) (174,095 bytes): a sphere on a pillar in a room, 1,072 faces ([text](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/Sphere.info))

The guide to IRIS Performer names another one, `barcelona-l.gfo`.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2), for IRIX 6.2, December 1997. It is the 3D toolkit whose list of formats names the files.

## Related formats

- [Open Inventor scene](../o/open-inventor.md): another 3D format from SGI

## Technical specification

The file is plain text. Everything stands inside `scope { … }`.

| Word | Meaning |
|---|---|
| `v3f {x y z}` | a corner |
| `cpack {0x8785a9}` | the colour of a corner, as one number in the form that IRIS GL uses: red is in the lowest 8 bits, then green, then blue |
| `polygon {cpack[0] v3f[0] cpack[1] v3f[1] …}` | a face; it names its colours and corners by number, counted from 0 |
| `instance { polygon[0] polygon[1] … }` | the faces to draw |

The colours already contain the light, so a program that shows the file must not add any.

## Open questions and notes

None recorded yet.

## Sources

- Date: [gview at sgi-demos](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/README.md)
- [`gview.c`](https://github.com/sgi-demos/sgi-demos/blob/aa8f82c17547cabd268aed37f922ab8fef68b534/demos/gview/gview.c)
- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [IRIS Performer: frequently asked questions](https://www.opennet.ru/docs/FAQ/OS/SGI/performer.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

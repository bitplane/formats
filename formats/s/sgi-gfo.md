---
id: sgi-gfo
name: "SGI radiosity geometry"
also_known_as: ["GFO"]
kinds: ["3D model or scene"]
extensions: ["gfo"]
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
opened_by: "closed program only"
status: researched
needs: ["samples", "date"]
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
| IRIS Performer (closed) | came with a loader for it, already in version 1.2 |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (1995), chapter 9: a description with an example
- [IRIS Performer: frequently asked questions](https://www.opennet.ru/docs/FAQ/OS/SGI/performer.html), with the list of loaders
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

The guide names the example `barcelona-l.gfo`, which came with IRIS Performer. It was not looked at.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2), for IRIX 6.2, December 1997. It is the 3D toolkit whose list of formats names the files. It was not opened for this page.

## Related formats

- [Open Inventor scene](../o/open-inventor.md): another 3D format from SGI

## Technical specification

The file is plain text. Everything stands inside `scope { … }`.

| Word | Meaning |
|---|---|
| `v3f {x y z}` | a corner |
| `cpack {0x8785a9}` | the colour of a corner, as one number in the form that IRIS GL uses |
| `polygon {cpack[0] v3f[0] cpack[1] v3f[1] …}` | a face; it names its colours and corners by number, counted from 0 |
| `instance { polygon[0] polygon[1] … }` | the faces to draw |

The colours already contain the light, so a program that shows the file must not add any.

## Open questions and notes

None recorded yet.

## Sources

- Date: [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
- [IRIS Performer: frequently asked questions](https://www.opennet.ru/docs/FAQ/OS/SGI/performer.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

---
id: nuages-contours
name: "NUAGES contours"
also_known_as: ["cnt"]
kinds: ["3D model or scene", "vector"]
extensions: ["cnt"]
mime_types: []
platforms: ["Unix"]
developers: ["Bernhard Geiger", "INRIA"]
first_released: "1993"
date_basis: "sourced: version 4.0 of 8 December 1993 brought in this format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# NUAGES contours

NUAGES builds a solid body from outlines on parallel planes, for example an organ from the slices of a medical scan. Bernhard Geiger wrote it at INRIA in France. This is its input: a text file with the outlines, slice by slice.

## How to recognise it

The first line is `s` or `S` and a number. The next begins with `v` and has a number, the letter `z` and another number, and then `{` opens the first outline.

## Versions and variants

This is the format of version 4.0. Before it the program used two files instead of one; `r2e` turns the old form into the new one.

## What opens it

| Program | What it does |
|---|---|
| NUAGES (Unix) | the program itself |

Its source was made public for non-commercial use in 2001. The [announcement](https://computational-geometry.org/mailing-lists/compgeom-announce/2001-April/000415.html) gives an address on INRIA's FTP server, which did not answer when it was tried.

## Documentation

- [Paul Bourke: NUAGES slice format](https://paulbourke.net/dataformats/nuages/), a short explanation by example. It names B. Geiger, "Three-dimensional modelling of human organs and its application to diagnosis and surgical planning", INRIA report 2105, as the source; the report was not opened for this page.
- [Manual page of `prepros`](https://users.cs.utah.edu/~crj/cs523/code/old_nuages/man/prepros.1): the format as the author describes it. The other manual pages are in the same folder.
- [INRIA report 2105](https://ftp.funet.fi/pub/graphics/packages/nuages/R2105.ps.Z): packed PostScript file; not opened
- [Notes on the contour sets](https://ftp.funet.fi/pub/graphics/packages/nuages/Contours/README): which way the outlines run

## Samples

- The [description](https://paulbourke.net/dataformats/nuages/) links the example of the program, a pelvis.
- [Example of the program](https://users.cs.utah.edu/~crj/cs523/code/old_nuages/examples/): the pelvis as `.cnt`, with the results as OBJ and OFF
- [Slices of a knee](https://ftp.funet.fi/pub/graphics/packages/nuages/boisgard/): 13 archives with `.cnt` files and the results, with a note in French

## Original software

Free for teaching, research and non-commercial work.

- [NUAGES at FUNET](https://ftp.funet.fi/pub/graphics/packages/nuages/): programs for Sun SPARC, Silicon Graphics and DEC workstations, 1994
- [NUAGES 4.0 at the University of Utah](https://users.cs.utah.edu/~crj/cs523/code/old_nuages/): programs, manual pages and an example, unpacked
- [Announcement of the source, April 2001](https://computational-geometry.org/mailing-lists/compgeom-announce/2001-April/000415.html)

None of them was opened for this page.

## Related formats

[3D Systems SLC](../0-9/3d-systems-slc.md) also describes a body by the outlines of its slices.

## Technical specification

| Line | Meaning |
|---|---|
| `s n` | number of slices |
| `v n z h` | a slice: the number of its points in all outlines together, and its height |
| `{` | start of an outline |
| `x y` | one point |
| `}` | end of the outline |

The outlines are closed and do not cross themselves. The inside lies to the right of the line; `prepros` corrects outlines that run the other way. The program writes the result in other formats: OBJ, DXF, Inventor, VRML, STL and OFF.

## Open questions and notes

- The descriptions do not say whether the first point is repeated at the end.
- A code search found no other program that reads these files.

## Sources

- [Paul Bourke: NUAGES slice format](https://paulbourke.net/dataformats/nuages/)
- [NUAGES 4.0, README](https://users.cs.utah.edu/~crj/cs523/code/old_nuages/README), [CHANGES](https://users.cs.utah.edu/~crj/cs523/code/old_nuages/CHANGES) and [manual page of `prepros`](https://users.cs.utah.edu/~crj/cs523/code/old_nuages/man/prepros.1)
- [NUAGES at FUNET](https://ftp.funet.fi/pub/graphics/packages/nuages/)
- [Notes on the contour sets](https://ftp.funet.fi/pub/graphics/packages/nuages/Contours/README)
- [Announcement of the source](https://computational-geometry.org/mailing-lists/compgeom-announce/2001-April/000415.html)

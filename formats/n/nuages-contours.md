---
id: nuages-contours
name: "NUAGES contours"
also_known_as: ["cnt"]
kinds: ["3D model or scene", "vector"]
extensions: ["cnt"]
mime_types: []
platforms: []
developers: ["Bernhard Geiger", "INRIA"]
first_released: "1993"
date_basis: "sourced limit: the report on the method is from December 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["original software", "a full description"]
---

# NUAGES contours

NUAGES builds a solid body from outlines on parallel planes, for example an organ from the slices of a medical scan. Bernhard Geiger wrote it at INRIA in France. This is its input: a text file with the outlines, slice by slice.

## How to recognise it

The first line is `s` and a number. The next begins with `v` and has a number, the letter `z` and another number, and then `{` opens the first outline.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [Paul Bourke: NUAGES slice format](https://paulbourke.net/dataformats/nuages/), a short explanation by example. It names B. Geiger, "Three-dimensional modelling of human organs and its application to diagnosis and surgical planning", INRIA report 2105, as the source; the report was not opened for this page.

## Samples

- The [description](https://paulbourke.net/dataformats/nuages/) links the example of the program, a pelvis.

## Original software

None recorded yet.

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

The outlines are closed and do not cross themselves. The program writes the result in other formats: OBJ, DXF, Inventor, VRML, STL and OFF.

## Open questions and notes

- The description does not say whether the first point is repeated at the end, nor which way outlines and holes run.
- A code search found no other program that reads these files.

## Sources

- [Paul Bourke: NUAGES slice format](https://paulbourke.net/dataformats/nuages/)

---
id: grasp-surface
name: "GRASP molecular surface (SRF)"
also_known_as: []
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["srf"]
mime_types: []
platforms: ["SGI IRIX"]
developers: []
first_released: "<=2011"
date_basis: "sourced limit: version 4.60 of 3D Object Converter, March 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "original software", "date"]
---

# GRASP molecular surface (SRF)

The surface of a molecule, made of triangles, from GRASP, a program that shows proteins and the electric forces around them.

## How to recognise it

The file begins with a line of 80 characters that starts with `format=1`. As a Fortran file it has four bytes with the length, 80, in front of it.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.srf` | loads | shapes | 4.60, March 2011 |

## What opens it

| Program | What it does |
|---|---|
| GRASP (IRIX, closed) | the program itself |
| OpenEye Spicoli toolkit (closed library) | reads and writes it, for old files |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The manual describes the file in appendix A.1:

- [Grasp Manual](https://www.uoxray.uoregon.edu/local/manuals/grasp/grasp_contents.html)
- [Surface Storage](https://docs.eyesopen.com/toolkits/python/spicolitk/storage.html), OpenEye documentation
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "GRASP" together with "protein", "molecular", "IRIX" and "Silicon Graphics". The web archive's index of trantor.bioc.columbia.edu has nothing with the name.

## Related formats

- [SURFMODL data file (SRF)](../s/surfmodl-srf.md), [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md): other formats with this ending
- [GRASP difference file (DFF)](../g/grasp-dff.md): files of another program called GRASP

## Technical specification

The file is written by Fortran without format. It starts with five lines of 80 characters:

| Line | Meaning |
|---|---|
| 1 | `format=1`; there is no other |
| 2 | what follows: `vertices`, `accessibles`, `normals`, `triangles` |
| 3 | which further values follow: `potentials`, `curvature`, `distances`, `gproperty1`, `gproperty2` |
| 4 | number of vertices, number of triangles, size of the grid (always 65), and one divided by the spacing of the grid |
| 5 | middle point of the coordinates |

Then come the values in the order of the words. All are 32-bit floats; only the numbers of the corners of the triangles are 16-bit integers. Several surfaces can stand one after the other in one file.

## Open questions and notes

`accessibles` are the points of the accessible surface, the one that a small ball of water can touch from outside.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Grasp Manual](https://www.uoxray.uoregon.edu/local/manuals/grasp/grasp_contents.html)
- [Surface Storage](https://docs.eyesopen.com/toolkits/python/spicolitk/storage.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)

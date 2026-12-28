---
id: meshwork-model
name: "Meshwork model"
also_known_as: ["Mesh"]
kinds: ["3D model or scene"]
extensions: ["mesh"]
mime_types: []
platforms: ["Classic Mac OS", "macOS"]
developers: ["Codenautics"]
first_released: "<=2003"
date_basis: "sourced limit: date of the manual, 9 May 2003"
registry_ids:
  just_solve: "Meshwork_model"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Meshwork model

The files of Meshwork, a modeller for triangle meshes on the Macintosh by Codenautics. They are plain text; the pictures lie beside it in the resource fork. The maker describes the format in the manual and invites others to write converters.

## How to recognise it

- The word `Mesh` at the start, a tab, the number of the main version, a tab and the number of the minor version: `Mesh`, 1, 1 in the manual.
- Lines end with a carriage return alone.
- On a Macintosh the file has the type `TEXT` and the creator `Mesh`.
- Later lines hold the words `VERTICES`, `EDGES`, `MATERIAL` and, at the end, `END`.

## Versions and variants

Version 1.0 and version 1.1 have each a description by the maker. Only that of 1.1 was read here.

## What opens it

No program other than Meshwork that opens these files was found. Meshwork itself can export to other formats.

## Documentation

- [Meshwork manual, section 3.4](http://codenautics.com/meshwork/doc/sec3.html): the format 1.1, by the maker.

## Samples

None recorded yet.

## Original software

[Meshwork](http://codenautics.com/meshwork/) at Codenautics.
- [Copies for Mac OS X and for older PowerPC Macs](https://archive.org/details/tucows_209509_Meshwork) (2003) at the Internet Archive. They were not opened for this page

## Related formats

None known.

## Technical specification

Fields are separated by tabs. The sections come in the order given here.

### Points

After the line `VERTICES`, one line for each point:

| Field | Meaning |
|---|---|
| 1 | number of the point, from 0 |
| 2 to 4 | x, y, z |
| 5 | bone to which the point belongs, a code of four characters; for a bone its own code |
| 6 | second bone, or `None` |
| 7 | how strongly the point hangs on the first bone |
| 8 | only for bones: the code of the parent |

Points that belong to no bone have only the first four fields. A bone is stored as a point with eight fields. Its fields 6 and 7 should be `None` and 100, but are ignored.

### Edges

After the line `EDGES`, one line for each edge with the numbers of its two points.

### Materials and triangles

There are normally eight blocks, some without triangles. A block begins with a line of these fields:

| Field | Meaning |
|---|---|
| 1 | `MATERIAL`, then perhaps a space and the name |
| 2 to 4 | red, green, blue, 0 to 65535 |
| 5 | 1 = smooth shading, 0 = not |
| 6 | texture: 0 none, 1 planar, 2 cylindrical, 3 spherical, 4 pinned to the points |
| 7 | transparency of the plain colour, 0 opaque to 100 clear |
| 8 | axis of the texture: 0 x, 1 y, 2 z |
| 9 to 11 | x, y, z of the centre of the texture |
| 12 to 14 | its size along x, y and z |
| 15 | transparency of the texture: 0 none, 1 white is clear, 2 alpha channel |

Fields 8 to 15 are missing when field 6 is 0. Then follows one line for each triangle with the numbers of its three points.

Only with field 6 = 4, the line `UVS` follows, then lines with the number of a point, its u and its v.

### Pictures

They are PICT resources in the resource fork: number 128 for the first material, 129 for the second and so on. The alpha channel of the first is number 1128, that of the second 1129.

### End

A line with the word `END`.

## Open questions and notes

- **Strength of a bone.** The manual says that field 7 lies between 0 and 1, but its own examples have 50 and 100. The files therefore seem to hold a percentage.
- A copy that has lost its resource fork has no textures any more.
- The poses of a model are defined in a window of the program. The description of the file has no section for them.
- The order of the corners of a triangle isn't stated.
- A search on GitHub for the name of the program had no result.

## Sources

- Date: <http://codenautics.com/meshwork/doc/sec3.html>
- [Just Solve the File Format Problem: Meshwork model](http://fileformats.archiveteam.org/wiki/Meshwork_model)
- [Meshwork manual, section 3.4](http://codenautics.com/meshwork/doc/sec3.html)
- [Meshwork at the Internet Archive: list of files](https://archive.org/details/tucows_209509_Meshwork)

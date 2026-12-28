---
id: art-of-illusion-aoi
name: "Art of Illusion scene"
also_known_as: ["AOI"]
kinds: ["3D model or scene"]
extensions: ["aoi"]
mime_types: []
platforms: ["Java"]
developers: ["Peter Eastman"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the program's first release"
registry_ids:
  just_solve: "AOI (Art of Illusion)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Art of Illusion scene

Art of Illusion is a free program for modelling, animation and rendering, written in Java. A scene file is the program's data written one after the other with Java's own output methods, and packed with gzip. Materials, textures, objects and movements are stored with the name of the Java class that can read them.

## How to recognise it

Present files start with the letters `AoIScene`. A gzip stream follows (`1F 8B`). Older files lack the letters and start with the gzip stream; the program also still opens files that are not packed at all.

## Versions and variants

The unpacked data starts with a version from 0 to 5; the present program writes 5 and reads all of them. The layout below is that of version 5.

## What opens it

| Program | What it does |
|---|---|
| Art of Illusion | reads and writes the files; free, open source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The scene as a whole, in the program's source: [Scene.java](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/Scene.java).
- Its parts: [the common part of all objects](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/object/Object3D.java), [triangle meshes](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/object/TriangleMesh.java), [positions](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/math/CoordinateSystem.java) and [colours](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/math/RGBColor.java).

## Samples

- [Art of Illusion 3.2.1](https://archive.org/details/art-of-illusion-3.2.1): `Fur.aoi` in `ArtOfIllusion/Scripts/Objects`, and libraries such as `Metal.aoi` and `Wood.aoi` in `ArtOfIllusion/Textures and Materials/Library`, January 2021 (not opened)

## Original software

- [Art of Illusion 3.2.1](https://archive.org/details/art-of-illusion-3.2.1), 2023, with an installer for Windows and a copy that needs no installation
- [Release 3.2.1 on GitHub](https://github.com/ArtOfIllusion/ArtOfIllusion/releases/tag/v3.2.1), from the makers

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are stored high byte first. A truth value takes one byte. A string is a 16-bit length in bytes and the text, in the way Java's `writeUTF` does it. Floats have 32 bits, doubles 64.

### Scene (after unpacking)

| Size | Meaning |
|---|---|
| 2 | version, 5 |
| 12 | ambient colour: red, green, blue (floats) |
| 12 | colour of the fog (floats) |
| 1 | fog switched on |
| 8 | distance of the fog (double) |
| 1 | grid shown |
| 1 | grid used for drawing |
| 8 | spacing of the grid (double) |
| 4 | subdivisions of the grid |
| 4 | frames per second |
| 4 | number of pictures; each has a class name and its data |
| 4 | number of materials; each has a class name, a 32-bit length and its data |
| 4 | number of textures; stored like the materials |
| 4 | number of objects; see below |
| ... | for each object the number of its children, and their numbers |
| 2 | kind of surroundings |
| ... | if the kind is a plain colour: three floats; otherwise the number of a texture, the class of the mapping, its data and its parameters |
| 4 | number of meta data entries; each has a name, a 32-bit length and a value written by Java as XML |

A reader can skip a material, texture or object of an unknown class by its length. Pictures and movements have no length, so a reader has to know them.

### Object

| Part | Meaning |
|---|---|
| position | three doubles for the origin and three doubles for the turning about x, y and z |
| name | string |
| number | 32 bits |
| visible, locked | one byte each |
| shape | 32-bit number of the shape. If this number was not used before, the class name, a 32-bit length and the data of the shape follow; otherwise the object shares the earlier shape |
| movements | 32-bit number of tracks; each has a class name and its data |

### Triangle mesh

The data starts with the part that all objects have (16-bit version 1, then the material and the texture with their mappings, if the object can have them). Then:

| Size | Meaning |
|---|---|
| 2 | version, 1 |
| 4 | number of vertices |
| 40 each | x, y, z (doubles), smoothness (float), joint (32 bits), weight for the joint (double) |
| 4 | number of edges |
| 20 each | two vertices, two faces (32 bits each), smoothness (float) |
| 4 | number of faces |
| 24 each | three vertices, three edges (32 bits each) |
| 1 | mesh is closed |
| 4 | way of smoothing |
| ... | skeleton |

Counting starts at 0.

## Open questions and notes

- No description and no reader by other people was found: a search of the repositories on GitHub in December 2026 gave nothing.
- The layout of the other classes of objects, and of textures, materials and tracks, was not read for this page; each class has its own writing method in the program's source.
- Since plug-ins can add classes of their own, a file may hold data that only a certain plug-in can read.

## Sources

- Date: <https://en.wikipedia.org/wiki/Art_of_Illusion_(software)>
- [Scene.java](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/Scene.java)
- [the common part of all objects](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/object/Object3D.java)
- [triangle meshes](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/object/TriangleMesh.java)
- [positions](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/math/CoordinateSystem.java)
- [colours](https://github.com/ArtOfIllusion/ArtOfIllusion/blob/add8c91c69f4c7e8ba57c99e8f680fda2dfd1c71/ArtOfIllusion/src/artofillusion/math/RGBColor.java)

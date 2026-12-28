---
id: cinema-4d
name: "Cinema 4D scene"
also_known_as: ["C4D", "MC4D"]
kinds: ["3D model or scene", "animation"]
extensions: ["c4d", "mc4d"]
mime_types: []
platforms: ["Amiga", "Windows", "macOS"]
developers: ["Maxon"]
first_released: "<=1990"
date_basis: "sourced limit: the program"
registry_ids:
  just_solve: "C4D"
  pronom: ["fmt/1180"]
  wikidata: ["Q1092448"]
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Cinema 4D scene

The scenes of Cinema 4D, a modelling, animation and rendering program that began on the Amiga. Maxon published the form of the files of version 4 in 1997. It has not published the later forms: other programs read those with Maxon's own library.

## How to recognise it

- Version 4: the letters `FORM`, a 32-bit size, and `MC4D`, then the chunk `PLTF`.

## Versions and variants

| Version | Form |
|---|---|
| 4.x | tagged chunks, described here |
| later | closed form, read with Maxon's library |
| XML | since version 7.3 or earlier the program can also save a scene as XML, says Just Solve |

## What opens it

| Program | What it does |
|---|---|
| Cinema 4D | the original program |
| Assimp | imports later files, but only if it is built with Maxon's library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Maxon, *File Format Description, Version 4.x*, 30 March 1997, on Paul Bourke's pages: [introduction](https://paulbourke.net/dataformats/cinema4d/) and [PDF](https://paulbourke.net/dataformats/cinema4d/cinema4d.pdf)
- Assimp's importer, which needs Maxon's library: [C4DImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/C4D/C4DImporter.cpp)
- Just Solve: [C4D](http://fileformats.archiveteam.org/wiki/C4D)
- Maxon's reply of 2003 that newer files should be read through a plug-in: [forum](https://developers.maxon.net/forum/topic/6359)

## Samples

- XL 5.10, linked below: for example `cinema4d/Mat/Basic.c4d` (187,839 bytes) and `cinema4d/PLUGIN/MODELING/BUNNYSHO.C4D` (802,571 bytes)
- Version 4 for the Amiga, linked below: for example `CINEMA_4D_SE/Szenen/Delphine/Delphine.c4d` and `CINEMA_4D_SE/Tutorial/Beispiel1-1.c4d`

## Original software

- [Cinema 4D 4, Amiga Plus](https://archive.org/details/cinema_202201): 1998, disc of a German magazine
- [Cinema 4D XL 5.10](https://archive.org/details/1997-cinema-4d-xl-v-5.10): files of 1998, disc image
- [Cinema 4D R12, demo](https://archive.org/details/C4D-R12.043-DEMO): March 2011
- [Cinema 4D, today](https://www.maxon.net/en/downloads): the maker's page for downloads

None of them was opened for this page.

## Related formats

None known.

## Technical specification

This is version 4.x, after Maxon's description. Numbers are big-endian on every platform, fractions 32-bit floats and angles radians. A vector is three floats. x points right, y up and z away from the viewer. Rotations are heading, pitch and bank. A text is one length byte and that many characters.

| Chunk | Holds |
|---|---|
| `PLTF` | the platform that wrote the file: 1 Windows, 2 Macintosh, 4 Unix; it matters for the paths of pictures |
| `MAT4` | all materials |
| `OBJ5` | all objects |
| `UMG4` | the views of the editor; may be missing |

Each has a 32-bit size after its tag.

**Materials.** `MAT4` is a list of entries: 16-bit number, 16-bit size, data. Only values that differ from the default are written. Entry 65 begins a new material and entry 0 ends the list. The other numbers set the colours, strengths, pictures and other values of the channels: colour, diffusion, luminance, transparency, reflection, environment, fog, bump, genlock and highlight.

**Objects.** Each entry begins with one 32-bit number: the upper 8 bits are the kind, the lower 24 the size.

| Kind | Holds |
|---|---|
| 0 | end of an object |
| 1 | position, scale and rotation (a vector each), name, one byte of flags |
| 16 | points, a vector each |
| 17, 18 | triangles, quadrangles: 16-bit point numbers from 0 |
| 19 | edges |
| 20 | spline |
| 21 | light |
| 22 | camera: focal length, front, middle and back distance, depth of field |
| 23 | texture placement: axis (position, scale, angle), offset, scale, projection (0 spherical, 1 cylindrical, 2 flat), tiled or not, material number from 0 (−1 for none) |
| 24 | smooth shading; empty, or the greatest angle |
| 25, 26 | ground, sky; empty |
| 27 | sphere: radius |
| 28 | display: 0 Gouraud, 1 flat, 2 wire, 3 box, 4 invisible |
| 29 | environment: ambient colour, fog, pictures in front and behind, sun with latitude and date |
| 30, 31 | tangents of a spline, limits for inverse kinematics |
| 32 | root for inverse kinematics; empty |

Splines are 0 linear, 1 cubic, 2 Akima, 3 B-spline and 4 Hermite. An object with faces must also have its edges.

The tree of objects is in the flags: bit 0 says that a brother follows, bit 1 that a child follows. Children come before brothers. Bit 2 marks the active object, bit 3 that its children are active too, bit 4 the active camera.

## Open questions and notes

- Positions are local, that is, measured in the space of the parent.
- PRONOM has an entry for the format, but the site refuses programs; it was not opened for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cinema_4D>
- [introduction](https://paulbourke.net/dataformats/cinema4d/)
- [PDF](https://paulbourke.net/dataformats/cinema4d/cinema4d.pdf)
- [C4DImporter.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/C4D/C4DImporter.cpp)
- [C4D](http://fileformats.archiveteam.org/wiki/C4D)
- [forum](https://developers.maxon.net/forum/topic/6359)

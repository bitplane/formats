---
id: caligari-truespace
name: "Caligari trueSpace object and scene (COB, SCN)"
also_known_as: ["COB", "SCN", "Caligari object"]
kinds: ["3D model or scene", "animation"]
extensions: ["cob", "scn"]
mime_types: []
platforms: ["Windows"]
developers: ["Caligari Corporation"]
first_released: "<=1994"
date_basis: "sourced limit: the year of trueSpace 1.0"
registry_ids:
  just_solve: ""
  pronom: ["fmt/913", "fmt/914"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Caligari trueSpace object and scene (COB, SCN)

trueSpace was a 3D program for Windows that many hobbyists used in the 1990s; Microsoft later bought the company and gave the program away. `.cob` files hold single objects, `.scn` files whole scenes with lamps, cameras and movement. Both have the same layout, and both come as text or as binary data.

## How to recognise it

The file starts with `Caligari V00.01`. The next letter is `A` for text or `B` for binary data, followed by `LH` for little-endian numbers.

## Versions and variants

| Program | What was added to the format |
|---|---|
| trueSpace 3 | sound, hidden objects, joints and nails for moving figures, metaballs, web addresses |
| trueSpace 3.2 | objects and data of plug-ins |
| trueSpace 4 | bones, skin, NURBS surfaces, shaders |

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads both kinds |
| Blender | version 2.40 came with scripts that read and write binary files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Caligari: trueSpace file format, version 4.0, October 1998 (a Word file in a ZIP, archive copy)](https://web.archive.org/web/20060118005319/http://internet.caligari.com/pub/info/scncob4.zip)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/COB/COBLoader.cpp)
- [Blender 2.40: the script that reads](https://github.com/blender/blender/blob/e8f7ff2ffb03bae3ef64163f55e7b9247916d329/release/scripts/truespace_import.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Header (32 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | `Caligari ` with a space at the end |
| 9 | 6 | `V00.01` |
| 15 | 1 | `A` text, `B` binary |
| 16 | 2 | `LH` little-endian, `HL` big-endian; Caligari's programs only wrote the first |
| 18 | 13 | spaces |
| 31 | 1 | line feed |

After it come chunks, one after the other; a chunk never contains another. A child gives the number of its parent instead: a material belongs to the polygon object whose number it names. The last chunk is `END `.

**Head of a binary chunk (20 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | type |
| 4 | 2 | major version |
| 6 | 2 | minor version |
| 8 | 4 | number of this chunk |
| 12 | 4 | number of the parent, 0 for none |
| 16 | 4 | size of the data after this head, or -1 if not known |

In a text file the same line looks like `PolH V0.02 Id 2490008 Parent 0 Size 00000947`.

A text in a binary file is a 16-bit length and the letters. Many chunks start with the same three parts:

- the name: a 16-bit number that tells equal names apart, and a text
- the axes of the object: its centre and the directions of x, y and z (4 × 3 floats)
- the matrix from the object to the scene: three rows of four floats. The position is in the fourth column. Text files also write the fourth row, which must be 0 0 0 1

| Chunk | Contents |
|---|---|
| `PolH` | an object made of polygons |
| `Mat1` | a material |
| `VCol` | colours at the corners of polygons |
| `Grou` | a group |
| `Lght`, `Came` | lamp and camera |
| `Chan` | movement of one property, as a list of keys |
| `Bone`, `Skin`, `Join` | parts of a figure that can bend |
| `Unit` | unit of length: 0 mm, 1 cm, 2 m, 3 km, 4 inch, 5 foot, 6 yard, 7 mile, 8 point |
| `CImg` | a picture: width, height, then 32 bits per pixel |

**`PolH` after the three common parts:** number of points (32 bits), the points (3 floats each); number of texture points (32 bits), these points (2 floats each); number of faces and holes (32 bits), the faces. Files since trueSpace 4 end with 32 bits of drawing flags and 16 bits for the quality of radiosity.

A face is a byte with flags, the number of corners (16 bits), the material (16 bits), and for each corner the number of a point and the number of a texture point (32 bits each). If flag 8 is set, it isn't a face but a hole in the face before it, and has no material. The normal follows the right-hand rule.

**`Mat1`:** number of the material (16 bits); a letter for the shading (`f` flat, `p` Phong, `m` metal); a letter for the facets (`f` faceted, `a` automatic, `s` smooth); the angle for automatic smoothing (1 byte); red, green, blue, opacity, ambient, specular, size of the highlight, index of refraction (floats). Three optional parts follow. `e:` is a picture for reflections, `t:` a texture and `b:` a bump map. Each has a byte with flags and the file name. The last two also have an offset and a number of repeats in both directions (4 floats), and the bump map its strength (float).

## Open questions and notes

Caligari's text describes `PolH` version 0.06. Assimp expects different sizes for the drawing flags in versions 0.05 to 0.08, so newer files may differ from the description.

trueSpace 7 introduced other formats; they aren't covered here.

## Sources

- Date: <https://en.wikipedia.org/wiki/TrueSpace>
- [Caligari: trueSpace file format, version 4.0, October 1998 (a Word file in a ZIP, archive copy)](https://web.archive.org/web/20060118005319/http://internet.caligari.com/pub/info/scncob4.zip)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/COB/COBLoader.cpp)
- [Blender 2.40: the script that reads](https://github.com/blender/blender/blob/e8f7ff2ffb03bae3ef64163f55e7b9247916d329/release/scripts/truespace_import.py)

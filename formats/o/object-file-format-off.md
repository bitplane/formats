---
id: object-file-format-off
name: "Object File Format (Geomview OFF)"
also_known_as: ["OFF", "COFF", "NOFF", "STOFF"]
kinds: ["3D model or scene"]
extensions: ["off"]
mime_types: []
platforms: ["Unix", "Windows", "macOS"]
developers: ["The Geometry Center"]
first_released: "<=1996"
date_basis: "sourced limit: the date of the Geomview manual"
registry_ids:
  just_solve: "OFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Object File Format (Geomview OFF)

OFF is a simple format for shapes made of polygons. It lists the points, then the polygons with the numbers of their points. Geomview made this form known, and many programs for geometry read it.

## How to recognise it

The file starts with the word `OFF`, or with letters in front of it, such as `COFF`, `NOFF`, `STOFF` or `4OFF`. After it come three whole numbers. The word is optional: a file may start with the three numbers. An older DEC format with the same name looks different: see [DEC Object File Format (OFF)](../d/dec-object-file-format.md).

## Versions and variants

| In front of `OFF` | Meaning |
|---|---|
| `ST` | each point has a texture position |
| `C` | each point has a colour |
| `N` | each point has a normal |
| `4` | points have four numbers: x, y, z, w |
| `n` | the number of dimensions follows the keyword |

They are combined in this order, as in `STCN4OFF`. A binary form has the word `BINARY` after the keyword.

## What opens it

| Program | What it does |
|---|---|
| Geomview | the 3D viewer the format belongs to |
| Assimp | library that reads the text form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OOGL file formats, from the Geomview manual, October 1996](https://paulbourke.net/dataformats/oogl/)
- [Geomview's reader](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/polylist/plload.c)
- [Assimp's reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/OFF/OFFLoader.cpp)
- [Just Solve the File Format Problem: OFF](http://fileformats.archiveteam.org/wiki/OFF)

## Samples

- [Shapes that come with Geomview](https://github.com/geomview/geomview/tree/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/data/geom), such as [`cube.off`](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/data/geom/cube.off) and [`dodec.off`](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/data/geom/dodec.off)

## Original software

- [Geomview 1.8.1](http://geomview.sourceforge.io/download.html) (Unix): the maker's page with the source and Linux packages
- [Geomview](https://github.com/geomview/geomview/tree/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd): source of June 2019

None of them was opened for this page.

## Related formats

- [Geomview OOGL file](../g/geomview-oogl.md): the family that this format is part of
- [DEC Object File Format (OFF)](../d/dec-object-file-format.md): the older format with the same name
- [Edgebreaker OVTable](../e/edgebreaker-ovtable.md): another plain list of corners and triangles

## Technical specification

**Text form:** numbers divided by white space, `#` starts a comment.

| Part | Contents |
|---|---|
| Keyword | optional |
| Counts | points, faces, edges. The number of edges is not used, but must be there. |
| Points | for each: x, y, z (and w), then normal, colour (4 floats) and texture position (2 floats), as far as the keyword announces them |
| Faces | for each: the number of corners, the numbers of the points, counted from 0, and a colour that may be missing |

**Colour of a face.** It is whatever is left on the line:

| Numbers | Meaning |
|---|---|
| none | the default colour |
| 1 whole number | place in a colour table |
| 3 or 4 whole numbers | red, green, blue, alpha from 0 to 255 |
| 3 or 4 fractions | the same from 0 to 1 |

**Binary form.** After `BINARY` and a line end, all counts and point numbers are 32-bit big-endian integers and all other values 32-bit big-endian floats. Each face has the number of its colour values after the point numbers. The colour values are floats.

## Open questions and notes

- Geomview decides between the two kinds of colour by size: if one value is larger than 1, it divides all of them by 255. A missing alpha becomes 170/255.
- Assimp skips faces with more than 9 corners and ignores the colours of faces. It divides x, y and z by w.
- A keyword with `S` directly before `OFF` asks Geomview to compute normals. The manual does not mention it.

## Sources

- Date: [OOGL file formats, from the Geomview manual](https://paulbourke.net/dataformats/oogl/), October 1996
- [OOGL file formats, from the Geomview manual, October 1996](https://paulbourke.net/dataformats/oogl/)
- [Geomview's reader](https://github.com/geomview/geomview/blob/1d6759ec9771fbc6bdc71ec79b7a5a28711cd9fd/src/lib/gprim/polylist/plload.c)
- [Assimp's reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/OFF/OFFLoader.cpp)
- [Just Solve the File Format Problem: OFF](http://fileformats.archiveteam.org/wiki/OFF)

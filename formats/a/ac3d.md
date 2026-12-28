---
id: ac3d
name: "AC3D"
also_known_as: ["AC3D geometry file", "AC3Db"]
kinds: ["3D model or scene"]
extensions: ["ac", "acc", "ac3d"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Inivis"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# AC3D

AC3D is a program for making 3D models, sold since 1994. Its files are simple text, and the maker published the format.

## How to recognise it

The first line is `AC3D` followed at once by a hexadecimal digit, the version: `AC3Db` is version 11.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| AC3D | the program itself |
| Assimp | open library |
| Blender 2.49 | the script `ac3d_import.py` reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Inivis: AC3D file format, March 2003](https://www.inivis.com/ac3d/man/ac3dfileformat.html)
- [The same text on Paul Bourke's site](https://paulbourke.net/dataformats/ac3d/)
- [Assimp: reader, ACLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/AC/ACLoader.cpp)
- [Blender 2.49: import script](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ac3d_import.py)
- [Wikipedia: AC3D](https://en.wikipedia.org/wiki/AC3D)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://www.inivis.com/downloads.html), Inivis: AC3D for Windows, macOS and Linux
- [AC3D, versions of 2005 to 2025](https://archive.org/details/inivis-ac3d), a collection of installers
- [AC3D tools and format text](https://archive.org/details/ac3d-misc), 1998

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Each line begins with a word. Upper and lower case matter. Text with spaces stands in quotes.

**Materials** come first, one line each: `MATERIAL "name" rgb r g b amb r g b emis r g b spec r g b shi n trans t`. The colours are the basic colour, the colour in surrounding light, the glow and the highlight. `shi` is the strength of the highlight, a whole number, and `trans` the transparency. Materials are counted from 0.

**Objects** follow. `OBJECT` names the kind: `world`, `poly` or `group`. These lines may come next:

| Line | Meaning |
|---|---|
| `name "…"` | name |
| `data n` | the next line has n characters of free text |
| `texture "…"` | file with the picture |
| `texrep x y` | how often the picture repeats, normally 1 1 |
| `rot` and 9 numbers | rotation, relative to the parent |
| `loc x y z` | position, relative to the parent |
| `url "…"` | an address |
| `numvert n` | n lines with x, y, z follow |
| `numsurf n` | n surfaces follow |
| `kids n` | ends the object. The next n objects belong to it. |

**Surface:** `SURF` with flags, `mat` with the number of a material, and `refs n`, followed by n lines with the number of a point and its two texture coordinates.

The lower four bits of the flags give the kind: 0 a polygon, 1 a closed line, 2 an open line. Bit 4 means smooth shading, and bit 5 means that both sides are visible.

## Open questions and notes

- Assimp also knows the words `texoff` (moves the picture), `subdiv` and `crease`, and objects of the kind `light`. The text of 2003 lacks them.
- We did not find out who uses the ending `.acc`, which Assimp accepts.

## Sources

- [Inivis: AC3D file format, March 2003](https://www.inivis.com/ac3d/man/ac3dfileformat.html)
- [The same text on Paul Bourke's site](https://paulbourke.net/dataformats/ac3d/)
- [Assimp: reader, ACLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/AC/ACLoader.cpp)
- [Blender 2.49: import script](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/release/scripts/ac3d_import.py)
- [Wikipedia: AC3D](https://en.wikipedia.org/wiki/AC3D)

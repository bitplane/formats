---
id: wavefront-obj
name: "Wavefront OBJ model and MTL material"
also_known_as: ["OBJ", "MTL", "Alias/Wavefront object"]
kinds: ["3D model or scene"]
extensions: ["obj", "mtl", "mod"]
mime_types: ["model/obj"]
platforms: []
developers: ["Wavefront Technologies"]
first_released: "~1990"
date_basis: "sourced: the Library of Congress says \"around 1990\""
registry_ids:
  just_solve: "Wavefront OBJ"
  pronom: ["fmt/1210"]
  wikidata: ["Q2119595"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Wavefront OBJ model and MTL material

A model as text, from Wavefront's Advanced Visualizer. It is one of the most widely used formats for 3D models. Colours and textures are in a second text file, the material library with the ending `.mtl`. There was also a binary form with the ending `.mod`.

## How to recognise it

There is no mark at the start. Lines begin with short words such as `v`, `vt`, `vn`, `f`, `g`, `usemtl` and `mtllib`. In a material file, lines begin with `newmtl`, `Kd` or `map_Kd`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads and writes models and materials |
| Irrlicht | reads models and materials |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wavefront: Advanced Visualizer manual, appendix B1, object files](https://paulbourke.net/dataformats/obj/)
- [Alias|Wavefront: MTL material format, version 4.2, October 1995](https://paulbourke.net/dataformats/mtl/)
- [Library of Congress: Wavefront OBJ](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml)
- [Assimp: the reader of models](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Obj/ObjFileParser.cpp)
- [Assimp: the reader of materials](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Obj/ObjFileMtlImporter.cpp)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/COBJMeshFileLoader.cpp)
- [Wikipedia: Wavefront .obj file](https://en.wikipedia.org/wiki/Wavefront_.obj_file)
- [Just Solve the File Format Problem: Wavefront OBJ](http://fileformats.archiveteam.org/wiki/Wavefront_OBJ)
- [OBJ_SPEC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FWAVEOBJ%2FOBJ_SPEC.TXT): description by the maker, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [Wavefront OBJ File Format 4.0](https://archive.org/details/obj_format), July 1994: the maker's own description, scanned, from the manuals of Explore 4.0

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the Advanced Visualizer and for Explore. It has later programs of the joined company Alias|Wavefront, such as [PowerAnimator 8.0](https://archive.org/details/alias-wavefront-poweranimator-8.0-irix) for IRIX.

## Related formats

- [X3D viewer object](../x/x3d-viewer-obj.md): another format with the ending obj

## Technical specification

Each line is one statement. A line that ends with `\` goes on in the next one. `#` starts a remark.

**Points and faces**

| Statement | Meaning |
|---|---|
| `v x y z [w]` | a point; *w* is a weight for curved surfaces |
| `vt u [v] [w]` | texture coordinates |
| `vn i j k` | a normal |
| `f v/vt/vn …` | a face with three or more corners |
| `l v/vt …` | a line through the points |
| `p v …` | single points |

A corner of a face has up to three numbers: point, texture coordinates, normal. A missing one stays empty, as in `f 1//4 2//4 3//4`. The three lists are counted separately, each from 1. A negative number counts back from the end of the list at that place: -1 is the last one. Corners run counter-clockwise, and the axes are right-handed.

**Groups and looks**

| Statement | Meaning |
|---|---|
| `o` `g` | name of the object; names of the groups that follow |
| `s` | number of a smoothing group, or `off` |
| `mtllib` | file names of material libraries |
| `usemtl` | material for the faces that follow |
| `bevel` `c_interp` `d_interp` `lod` `shadow_obj` `trace_obj` | further settings for rendering |

**Curves and surfaces.** `cstype` sets the kind (Bezier, B-spline, Cardinal, Taylor or a matrix of one's own), `deg` the degree. `curv`, `curv2` and `surf` start a curve, a curve on a surface, or a surface. `parm`, `trim`, `hole`, `scrv` and `sp` add knots and edges, and `end` closes it. `vp` gives points in the space of the parameters. Few other programs read this part.

**Material library**

| Statement | Meaning |
|---|---|
| `newmtl` | name; starts a new material |
| `Ka` `Kd` `Ks` | ambient, diffuse and specular colour, three numbers from 0 to 1 |
| `Tf` | colour of light that goes through |
| `d` | opacity: 1 is solid |
| `Ns` | sharpness of the highlight, up to 1000 |
| `Ni` | optical density |
| `illum` | number of the lighting model, 0 to 10 |
| `map_Ka` `map_Kd` `map_Ks` `map_Ns` `map_d` `bump` `disp` `decal` `refl` | file names of textures |

A texture may have options before its file name, for example `-s` for scale, `-o` for offset, `-clamp` and `-bm` for the strength of a bump map. A colour can also be a spectral file or CIE XYZ values.

## Open questions and notes

- Many files have the colour of a point as three more numbers in the `v` line. This isn't in Wavefront's text.
- Later programs added words to the material file, which Wavefront's text doesn't have: `Ke` for glow, `Tr` for transparency, and `Pr`, `Pm` and others for physically based materials.
- `Tr` is the opposite of `d`: Assimp and Irrlicht both read it as 1 − *d*.
- The layout of the binary `.mod` form wasn't found.
- The Library of Congress couldn't find an exact year for the start of the format.

## Sources

- [Wavefront: Advanced Visualizer manual, appendix B1, object files](https://paulbourke.net/dataformats/obj/)
- [Alias|Wavefront: MTL material format, version 4.2, October 1995](https://paulbourke.net/dataformats/mtl/)
- [Library of Congress: Wavefront OBJ](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml)
- [Assimp: the reader of models](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Obj/ObjFileParser.cpp)
- [Assimp: the reader of materials](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Obj/ObjFileMtlImporter.cpp)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/COBJMeshFileLoader.cpp)
- [Wikipedia: Wavefront .obj file](https://en.wikipedia.org/wiki/Wavefront_.obj_file)
- [Just Solve the File Format Problem: Wavefront OBJ](http://fileformats.archiveteam.org/wiki/Wavefront_OBJ)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996

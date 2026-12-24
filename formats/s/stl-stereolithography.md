---
id: stl-stereolithography
name: "STL (stereolithography)"
also_known_as: ["STLA", "STLB", "Standard Triangle Language", "Standard Tessellation Language"]
kinds: ["3D model or scene"]
extensions: ["stl", "stla", "stlb"]
mime_types: ["model/stl", "application/sla"]
platforms: []
developers: ["3D Systems"]
first_released: "1987"
date_basis: "sourced: the year given by Wikipedia"
registry_ids:
  just_solve: "STL"
  pronom: ["x-fmt/108", "fmt/865"]
  wikidata: ["Q1238229"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# STL (stereolithography)

The oldest format of 3D printing, and still the most common one. 3D Systems made it for its first stereolithography machines. It is a bare list of triangles, without units, names or a list of shared points. There is a text form and a binary form.

## How to recognise it

A text file starts with `solid`. Many binary files do so too, as their first 80 bytes are free. The size of the file is a better test: a binary file has exactly 84 + 50 × *n* bytes, where *n* is the 32-bit number at byte 80.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads both forms, with colours |
| Blender | version 2.49 read both forms |
| Irrlicht | reads both forms, with colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: STL format](https://paulbourke.net/dataformats/stl/)
- [Library of Congress: STL](https://www.loc.gov/preservation/digital/formats/fdd/fdd000504.shtml)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/STL/STLLoader.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/source/blender/blenkernel/intern/exotic.c)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CSTLMeshFileLoader.cpp)
- [Wikipedia: STL](https://en.wikipedia.org/wiki/STL_(file_format))
- [Just Solve the File Format Problem: STL](http://fileformats.archiveteam.org/wiki/STL)

3D Systems published the *StereoLithography Interface Specification* in 1988, and again in 1989. The Library of Congress looked for it and didn't find a copy. It was not opened for this page either.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [3D Systems SLC](../0-9/3d-systems-slc.md): slices for the same machines
- [STL (ZX Spectrum)](../s/stl-zx-spectrum.md): an unrelated format with the same ending
- [ViewSTL scene](../v/viewstl-scene.md): a scene with several STL models

## Technical specification

**Text**

```
solid name
  facet normal nx ny nz
    outer loop
      vertex x y z
      vertex x y z
      vertex x y z
    endloop
  endfacet
endsolid name
```

There is one `facet` for each triangle. The numbers are floats, often with an exponent.

**Binary**, little-endian:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 80 | free text |
| 80 | 4 | number of triangles |

Then 50 bytes for each triangle:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | normal: x, y and z as floats |
| 12 | 36 | three corners, each with x, y and z as floats |
| 48 | 2 | called "attribute byte count", normally 0 |

The corners run counter-clockwise, seen from outside. The normal says the same thing a second time. It may be zero, and then a reader works it out from the corners.

**Colours** are an addition by other companies, in the last two bytes of a triangle. There are two ways that contradict each other:

| Program | Bit 15 | Red | Green | Blue |
|---|---|---|---|---|
| VisCAM, SolidView | 1: has a colour | bits 10–14 | bits 5–9 | bits 0–4 |
| Materialise Magics | 0: has its own colour | bits 0–4 | bits 5–9 | bits 10–14 |

Magics also writes `COLOR=` into the free text, with four bytes for red, green, blue and opacity of the whole object. That is how a reader can tell the two apart.

## Open questions and notes

- Assimp uses the order of Magics if it finds `COLOR=`, but takes bit 15 in both cases as "has a colour". Wikipedia says that Magics uses the bit the other way round.
- Wikipedia says that the first specification wanted all coordinates to be positive. Files often don't follow that.
- The Library of Congress and Wikipedia give different years for the start: published in 1988, or in use since 1987.

## Sources

- Date: <https://en.wikipedia.org/wiki/STL_(file_format)>
- [Paul Bourke: STL format](https://paulbourke.net/dataformats/stl/)
- [Library of Congress: STL](https://www.loc.gov/preservation/digital/formats/fdd/fdd000504.shtml)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/STL/STLLoader.cpp)
- [Blender 2.49: the reader](https://github.com/blender/blender/blob/00f3356d5f4c1705829a959961e4812d7c9a7821/source/blender/blenkernel/intern/exotic.c)
- [Irrlicht: another reader](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/source/Irrlicht/CSTLMeshFileLoader.cpp)
- [Wikipedia: STL](https://en.wikipedia.org/wiki/STL_(file_format))
- [Just Solve the File Format Problem: STL](http://fileformats.archiveteam.org/wiki/STL)

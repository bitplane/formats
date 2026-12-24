---
id: alicesoft-pol
name: "AliceSoft model (POL)"
also_known_as: ["Rance Quest model"]
kinds: ["3D model or scene"]
extensions: ["pol", "mot", "amt"]
mime_types: []
platforms: ["Windows"]
developers: ["AliceSoft"]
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
needs: ["samples", "date"]
---

# AliceSoft model (POL)

Models in the games of the Japanese company AliceSoft with 3D figures, such as Rance Quest. Movements stand in files `.mot`, extra values of the materials in files `.amt`.

## How to recognise it

The file begins with `POL` and a zero byte. It can also be packed with zlib; then it begins with `ZLB` and a zero byte. Movements begin with `MOT` and a zero byte, material values with `AMT` and a zero byte.

## Versions and variants

The versions 1, 2 and 4 are known. xsystem4 also has rules for 3. From version 2 on, numbers of bones have 2 bytes and colours 4; version 4 adds nested materials, a third set of texture coordinates and weights to blend with.

## What opens it

| Program | What it does |
|---|---|
| xsystem4 | open rebuild of the engine of these games; loads POL, MOT and AMT |
| Noesis | shows and converts the model with a plug-in, without bones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- xsystem4: [`parser.c`](https://github.com/nunuhara/xsystem4/blob/5d7336a6eee927b63833bbba4c40316360238f35/src/3d/parser.c), [`3d_internal.h`](https://github.com/nunuhara/xsystem4/blob/5d7336a6eee927b63833bbba4c40316360238f35/src/3d/3d_internal.h)
- Plug-in for Noesis: [`fmt_RanceQuest_pol.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RanceQuest_pol.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes unless something else is said. Texts end with a zero byte.

**Packed file:** `ZLB`, zero; a number; the length unpacked; the length packed; the zlib data.

**POL:** the mark, the version, the number of materials, the materials, the number of meshes, the meshes, the number of bones, the bones.

A material has a name and a number of textures. Each texture has a file name and its use: 1 colour, 4 gloss, 6 opacity, 7 light, 8 normals; from version 3 on also two floating-point numbers for tiling. After that stands the number of materials within this one, which have the same form. In version 4 a number after the name says first whether it is a group. The name can hold flags such as `(sprite)` or `(alpha)`.

A mesh begins with 0; −1 stands for an empty place. Then:

1. name, number of the material;
2. number of points. Each has a position (3 floating-point numbers) and a number of weights. A weight has the bone and a floating-point number. The number of weights and the bone have 4 bytes in version 1, 2 in the later ones;
3. number of texture coordinates, 2 floating-point numbers each;
4. number of coordinates for the light map, the same way;
5. version 4: number of coordinates for blending, the same way;
6. number of colours: 3 floating-point numbers each in version 1; red, green, blue and a filling byte in the others;
7. from version 2: number of opacities, 1 byte each;
8. version 4: number of blending weights, 1 byte each;
9. number of triangles, and the triangles;
10. version 1 only: the numbers 1 and 0.

A triangle has three numbers each for the points, the texture coordinates, the light map (if there is one), blending (if there is one), the colours, the opacities and the blending weights (if there are any). Three normals follow, and the number of the material within the group. Indices for the light map are counted on from the end of the texture coordinates.

A bone has a name, a number, the number of its parent, a position and a rotation as a quaternion, w first. The axes are those of a left-handed system. xsystem4 turns z round and multiplies lengths with the number of metres in an inch.

**MOT:** the mark, version 0, number of frames, number of bones. Each bone has name, number and parent, then for each frame a position, a quaternion (w first) and 16 more bytes.

**AMT:** the mark, the version, the number of materials. Each has a name and 3, 5, 6, 7, 11 or 15 floating-point numbers in the versions 1 to 6.

## Open questions and notes

- The two readers agree in the main. The plug-in for Noesis steps over the material's number in a triangle, and has only a guess for the lists of colours and opacities.

## Sources

- [`parser.c`](https://github.com/nunuhara/xsystem4/blob/5d7336a6eee927b63833bbba4c40316360238f35/src/3d/parser.c)
- [`3d_internal.h`](https://github.com/nunuhara/xsystem4/blob/5d7336a6eee927b63833bbba4c40316360238f35/src/3d/3d_internal.h)
- [`fmt_RanceQuest_pol.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RanceQuest_pol.py)

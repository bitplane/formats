---
id: haemimont-hgm
name: "Haemimont model (HGM)"
also_known_as: ["Jagged Alliance 3 model"]
kinds: ["3D model or scene"]
extensions: ["hgm", "mtlbin"]
mime_types: []
platforms: ["Windows"]
developers: ["Haemimont Games"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader", "specification"]
---

# Haemimont model (HGM)

The 3D models of the games of Haemimont Games: Jagged Alliance 3, and in part Surviving Mars and Stranded: Alien Dawn. A file holds one or more meshes and sometimes a skeleton. The materials lie in small files of their own with the ending `.mtlbin`, the movements in `.hgacl` files.

## How to recognise it

An HGM file begins with `hsmh`. The number after it, 16 bits, is the version.

A material file begins with `SLTM`; `LTMB` follows at byte 8.

## Versions and variants

From version 12 on, each mesh has a box and a ball around it after the triangles, and the skeleton has four more bytes before the names. The author of the viewer has worked mostly with Jagged Alliance 3. Some files of the other two games don't open with it.

## What opens it

| Program | What it does |
|---|---|
| [HGM Viewer](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/README.md) (C#) | shows models and materials, saves them as glTF or FBX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hgm.ksy](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/Ksy/hgm.ksy): the layout as a Kaitai description, found by the author of HGM Viewer
- [mtlbin.ksy](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/Ksy/mtlbin.ksy): the same for materials

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Source engine model (MDL, VVD, VTX)](../v/valve-source-model-mdl.md): models of another engine that also keep the points as small whole numbers.

## Technical specification

Numbers are stored low byte first. A text is a 32-bit length and then the bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `hsmh` |
| 4 | 2 | version |
| 6 | 2 | not known |
| 8 | 24 | two corners of a box around the model, six floats |
| 32 | 4 | number of meshes |
| 36 | ... | the meshes |
| ... | 1 | 1 if a skeleton follows |

**Mesh**

| Size | Meaning |
|---|---|
| 4 | number of the material |
| 8 | not known |
| 4 | number of points |
| 4 | number of indices, three for each triangle |
| 1 | 2 if a text follows with the name of the kind of point, 0 if not |
| ... | list of fields |
| 4 | not known |
| 4 | bytes for each point |
| 1 | not known |
| ... | the points |
| 1 | not known |
| ... | the triangles, three 16-bit point numbers each |

**List of fields.** It says what each point is made of. A 32-bit number of entries comes first. Each entry starts with a byte. With 2, the name of the field follows as a text. With 1, a 32-bit number follows in place of the name; it points at one of the entries with a name that came earlier in the file, in any mesh. With 0 there is nothing more. After the name come a 32-bit number, the name of the kind of value as a text, four unknown bytes, the place of the field in the point (32 bits) and a byte that is 0 for a field and 2 for filling.

| Field | Values |
|---|---|
| `pos` | place, three signed 16-bit numbers |
| `tc1` | place in the picture, two signed 16-bit numbers, divided by 4000 |
| `normal`, `binormal`, `tangent` | directions, three bytes each |
| `normal_sign` | one byte; 255 turns the direction of the face around |
| `bi` | four bone numbers |
| `bw` | four weights, divided by 255 |

The kinds of value have names such as `fmt_sint16_c3` and `fmt_unorm8_c4`: the type and the number of values.

A byte of a direction becomes (value - 127) / 127, and the three are stored in the order z, x, y. A place is value / 32767 × scale. The scale is half of the longest edge of the box of the model, but at least 1.

**Skeleton.** A name, a 32-bit number of bones and six unknown bytes, ten from version 12 on. Then for each bone its name and a 16-bit group number, and after all names a matrix of 16 floats for each bone.

**Material file.** `SLTM`, a 16-bit version (0 or 1), two bytes, `LTMB`, a name, 17 unknown bytes and seven names of pictures in this order: base colour, roughness and metal, surface directions, shading in corners, glow, parts to be recoloured, special. After that come 96 bytes with values such as the opacity, and materials below this one. A byte stands before the name, and in version 1 before each other text too; only the value 2 means that a text follows.

## Open questions and notes

- The skeletons of some files come out wrong in the viewer, as its author says. The matrix seems to be stored in two orders.
- The author calls the box and ball of version 12 a theory. The viewer reads the box of each mesh, but its code then scales with the box of the whole model.
- Files with the ending `.hgacl` were not understood by him.
- No second reader turned up in a search by repository name.
- Still to find: the layout of the movements

## Sources

- Date: no source
- [README](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/README.md)
- [hgm.ksy](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/Ksy/hgm.ksy)
- [mtlbin.ksy](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/Ksy/mtlbin.ksy)
- [HgmExtensions.cs](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/Formats/HgmExtensions.cs)
- [ExportService.cs](https://github.com/mxtsdev/hgm-viewer/blob/bbcd41c6d1416fcfe8e98dd3a75ffa6e90a9904c/Service/ExportService.cs)

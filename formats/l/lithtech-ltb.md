---
id: lithtech-ltb
name: "LithTech binary model (LTB)"
also_known_as: ["LithTech LTB", "Jupiter model"]
kinds: ["3D model or scene"]
extensions: ["ltb"]
mime_types: []
platforms: ["Windows", "PlayStation 2"]
developers: ["Monolith Productions"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the PlayStation 2 version of the game, whose models the Blender add-on reads"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# LithTech binary model (LTB)

The finished models of later versions of the LithTech engine, with meshes prepared for the graphics card, bones and animations. Games such as CrossFire and TRON 2.0 use it on Windows; the PlayStation 2 version of No One Lives Forever has files with the same ending and another layout. It replaced [LithTech model (ABC)](../l/lithtech-abc.md).

## How to recognise it

A Windows file starts with two 16-bit numbers, 1 and 9 (`01 00 09 00`). Four 32-bit numbers follow, and at offset 20 the version of the model: 23, 24 or 25. The PlayStation 2 files have the numbers 2 and 16 in these places.

## Versions and variants

The engine reads the model versions 23 to 25. Boxes with 68 bytes came with version 24.

## What opens it

| Program | What it does |
|---|---|
| Blender add-on io_scene_lithtech | reads rigid and boned models of Windows and PlayStation 2 |
| Noesis with the plug-in fmt_LithTech_ltb | reads meshes; written for the game Zu Online |
| msLTBImporter | plug-in for MilkShape 3D |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The engine's own code in ltjs, a further development of the released engine: [`ltb.h`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/model/src/ltb.h) for the start of the file, [`model_load.cpp`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/model/src/model_load.cpp) for the rest.
- Readers in the Blender add-on: [Windows](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/src/reader_ltb_pc.py), [PlayStation 2](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/src/reader_ltb_ps2.py).
- Template for a hex editor: [pc_ltb.bt](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_ltb.bt).
- Noesis plug-in: [fmt_LithTech_ltb.py](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LithTech_ltb.py).

## Samples

None recorded yet.

## Original software

[lithtech](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md) holds the source code of the Jupiter engine, which by its README was released under the GPL, with the maker's tools, among them the [model editor ModelEdit](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/ModelEdit).

Games with such files at the Internet Archive:

- [No One Lives Forever 2](https://archive.org/details/No_One_Lives_Forever_2_A_Spy_in_H.A.R.M.s_Way_USA) (2002)

None of them was opened for this page.

## Related formats

- [LithTech model (ABC)](../l/lithtech-abc.md): the older models
- [LithTech world (DAT)](../l/lithtech-dat.md): worlds
- [LithTech DTX texture](../l/lithtech-dtx.md): textures

## Technical specification

This is the layout of the Windows files. All numbers are little-endian; a text is a 16-bit length and its characters.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of file, see below |
| 1 | 1 | not used |
| 2 | 2 | version of the container: 9 |
| 4 | 1 | reserved |
| 5 | 3 | not used |
| 8 | 12 | three numbers, reserved |
| 20 | 4 | version of the model: 23, 24 or 25 |
| 24 | 4 | number of key frames |
| 28 | 4 | number of animations |
| 32 | 4 | number of bones |
| 36 | 4 | number of pieces |
| 40 | 4 | number of child models |
| 44 | 4 | number of triangles |
| 48 | 4 | number of corners |
| 52 | 4 | number of weights |
| 56 | 4 | number of levels of detail |
| 60 | 4 | number of sockets |
| 64 | 4 | number of weight sets |
| 68 | 4 | number of texts |

Kinds of file: 1 model for Windows, 2 model for PlayStation 2, 3 model for Xbox, 4 ABC model, 5 and 6 render styles for Windows and PlayStation 2, 7 render object for Windows.

After this table come the length of all texts, the size of the data for animated corners and of the other animation data (32 bits each), the command text, a float with the inner radius, and a 32-bit number of boxes with 64 bytes each (68 bytes from version 24). Then the rest of the file follows without section names: number of pieces and the pieces, the bones, the weight sets, the child models, the animations, the sockets and the animation bindings, each list after its 32-bit count. The bones have no count of their own. The count of the child models is one too high, because the model itself is counted. Weight sets and bindings are built as in [LithTech model (ABC)](../l/lithtech-abc.md); a child model has only a name, and a socket has a scale (three floats) at its end.

### Pieces

Each piece has a name, a 32-bit number of levels of detail, a float distance for each, the lowest and the highest level (32 bits each), and the levels:

| Size | Meaning |
|---|---|
| 4 | number of textures |
| 16 | four texture numbers |
| 4 | way of drawing (render style) |
| 1 | order of drawing |
| 4 | kind of mesh: 4 = rigid, 5 = with bones, 6 = animated corners, 7 = empty |

An empty mesh has 4 bytes more. The others go on with the size of the section, the number of corners, the number of triangles, and the highest number of bones per triangle and per corner, all 32 bits.

- A rigid mesh then has four 32-bit masks and the number of its bone.
- A mesh with bones has one byte (whether bones are numbered anew), the four masks, and another byte (whether a list of matrices is used).

Each mask stands for one block with all corners, one after another. Its bits say what a corner holds, in this order:

| Bit | Content |
|---|---|
| 0x0001 | position, three floats; in a mesh with bones the weights follow, one float less than the number of bones per triangle, and the last weight is what is left to 1 |
| 0x0002 | normal, three floats |
| 0x0004 | colour, 4 bytes |
| 0x0010, 0x0020, 0x0040, 0x0080 | one to four pairs of texture coordinates, two floats each |
| 0x0100 | tangent and binormal, six floats |

After the corners come the triangles, three 16-bit corners each. A mesh with bones ends with a 32-bit number of groups of 12 bytes: first corner and number of corners (16 bits each), four bones of one byte (255 = not used) and a 32-bit position in the index list. Every level ends with a byte n and n bytes, the bones that are used.

### Bones and animations

A bone has a name, a 16-bit number, one byte of flags, a matrix of 16 floats and the 32-bit number of children, as in ABC files.

An animation has a size, a name, the kind of packing, the time between two animations, and the key frames with time and command text. Then follow the positions and rotations of each bone:

| Kind | Positions | Rotations |
|---|---|---|
| 0 | one byte first (0), then three floats for every key frame | four floats x, y, z, w for every key frame |
| 1 | count and floats | count and floats |
| 2 | count and 16-bit numbers, divided by 16 | count and 16-bit numbers, divided by 32767 |
| 3 | count and floats | count and 16-bit numbers, divided by 32767 |

If there are fewer values than key frames, the last value stays.

## Open questions and notes

- The Noesis plug-in names a "mesh type" 1 to 4 with corners of 32, 36, 40 or 44 bytes. These are the sizes that follow from the masks above for a corner with normal, one pair of texture coordinates and up to three weights.
- The PlayStation 2 layout is not described here; the Blender add-on reads it.

## Sources

- [ltjs, `ltb.h`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/model/src/ltb.h), [`model.h`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/model/src/model.h) and [`model_load.cpp`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/model/src/model_load.cpp)
- [lithtech, README](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md)
- Date: <https://en.wikipedia.org/wiki/The_Operative:_No_One_Lives_Forever>
- [io_scene_lithtech, README](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/README.md), which kinds are read
- [msLTBImporter, README](https://github.com/crskycode/msLTBImporter/blob/be8a04c5365746c46a1d7804909e04a741d86b44/README.md)
- [CFRezManager, README](https://github.com/LRolinx/CFRezManager/blob/b159d4c01cd117d5b4df631a5bc3f279c687b733/README.md) (Chinese), LTB models of CrossFire
- [Terms of the TRON 2.0 viewer](https://github.com/rholdorf/tron_explorer/blob/766b5408279ebeb6d6e1191b453f2920af5f140b/GLOSSARY.md), a tool written with an AI assistant
- [Windows](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/src/reader_ltb_pc.py)
- [PlayStation 2](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/src/reader_ltb_ps2.py)
- [pc_ltb.bt](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_ltb.bt)
- [fmt_LithTech_ltb.py](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LithTech_ltb.py)

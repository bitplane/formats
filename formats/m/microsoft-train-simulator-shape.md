---
id: microsoft-train-simulator-shape
name: "Microsoft Train Simulator shape"
also_known_as: ["MSTS shape", "SIMISA shape"]
kinds: ["3D model or scene", "animation"]
extensions: ["s"]
mime_types: []
platforms: ["Windows"]
developers: ["Kuju Entertainment", "Microsoft"]
first_released: "<=2001"
date_basis: "sourced limit: the release of the game"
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

# Microsoft Train Simulator shape

The models of Microsoft Train Simulator: engines, wagons, houses and track. A shape has several levels of detail, moving parts and animations, and names its textures, which are [ACE texture (Microsoft Train Simulator)](../a/ace-texture.md) files. The free simulator Open Rails uses the same files.

## How to recognise it

The first 16 characters are `SIMISA@@` for a plain file or `SIMISA@F` for a packed one, and more characters after it. In a text file they are UTF-16 with the byte order mark FF FE in front. The next 16 characters name the kind of content.

## Versions and variants

Each shape can be a text file or a binary one, and each of these can be packed. The binary form has the same blocks, with numbers in place of names.

## What opens it

| Program | What it does |
|---|---|
| Open Rails | free and open-source simulator; draws these shapes |
| OpenBVE | free and open-source simulator; reads them too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ShapeFile.cs of Open Rails](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Formats.Msts/ShapeFile.cs): the blocks and their fields
- [SBR.cs](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Parsers.Msts/SBR.cs): packing, text and binary form
- [TokenID.cs](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Parsers.Msts/TokenID.cs): the numbers of the blocks
- [ShapeParser.cs of OpenBVE](https://github.com/leezer3/OpenBVE/blob/9455637f2692028d27f6015ac4ed7d453dd80547/source/Plugins/Object.Msts/ShapeParser.cs): a second reader
- [Shapes.cs](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/RunActivity/Viewer3D/Shapes.cs): how they are drawn

## Samples

None recorded yet.

## Original software

- [Microsoft Train Simulator](https://archive.org/details/Nova_MicrosoftTrainSim_JPN) (Windows): the two discs of the Japanese edition
- [Irish Enterprise North](https://archive.org/details/irish-enterprise-north-add-on) (2006): an add-on
- [Irish Enterprise South](https://archive.org/details/irish-enterprise-south-dundalk-to-dublin) (2007): an add-on

None of them was opened for this page.

## Related formats

- [ACE texture (Microsoft Train Simulator)](../a/ace-texture.md): its textures

## Technical specification

Head

If the file begins with FF FE, all characters of both heads have two bytes. The first head has 16 characters: `SIMISA@@` or `SIMISA@F`, then text that Open Rails does not look at. After `SIMISA@F` all the rest is packed: a zlib stream. The second head of 16 characters comes next, in the unpacked data. Its eighth character is `t` for text or `b` for binary; its sixth is `w` for files of the world and something else for shapes.

Binary block, little-endian

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the block |
| 2 | 2 | flags |
| 4 | 4 | size of the rest of the block in bytes |
| 8 | 1 | length of the label, n |
| 9 | 2n | label in UTF-16 |
|  | varies | fields and further blocks |

In the text form a block is its name, a label if there is one, and the content in round brackets. Whole numbers and floats have 4 bytes in the binary form; a string is a 16-bit count and so many UTF-16 characters. The numbers of the blocks are fixed: 71 is `shape`, 70 `shape_header`, 7 `points`, 9 `uv_points`, 5 `normals`, 66 `matrices`, 50 `vertices`, 60 `indexed_trilist`. Most lists begin with their count.

Content of `shape`, in this order

| Block | Content |
|---|---|
| shape_header | one or two sets of flags |
| volumes | spheres: centre and radius |
| shader_names, texture_filter_names | strings |
| points | x, y, z |
| uv_points | u, v |
| normals, sort_vectors | x, y, z |
| colours | alpha, red, green, blue as floats |
| matrices | 12 floats each: three rows of the rotation, then the shift; the label is the name of the part |
| images | file names of the textures |
| textures | image, filter, shift of the smaller pictures, colour of the border |
| light_materials, light_model_cfgs | light and the way texture positions are made |
| vtx_states | flags, matrix, light material, light configuration, flags for light, second matrix if there is one |
| prim_states | flags, shader, list of textures, depth shift, vtx_state, alpha test, light configuration, depth mode |
| lod_controls | the geometry, see below |
| animations | only in some files |

A `lod_control` holds `distance_levels`. Each level has the distance up to which it is shown, a list `hierarchy` with the parent of every matrix or -1, and `sub_objects`. A sub-object has a head, then:

- `vertices`: flags, number of the point, number of the normal, two colours, list of numbers of uv_points
- `vertex_sets`: vtx_state, first corner, number of corners. This is how a corner gets its matrix.
- `primitives`: blocks `prim_state_idx`, which hold for all that follows, and `indexed_trilist` with three corner numbers for each triangle, then the normals and the flags of the triangles

All numbers start at 0.

An animation has the number of frames, the frame rate and one node for each part. Rotations are keys with a frame and a quaternion x, y, z, w, with or without values for tension, continuity and bias; shifts are keys with a frame and x, y, z.

## Open questions and notes

Open Rails turns the sign of z when it loads points, normals and shifts, because its own axes point the other way there: seen from this side, x is right, y up and z forward in the file. Some files on routes begin with an empty line before `SIMISA`; Open Rails accepts them. In the list of normals of the triangles each entry has a second number, always 3 as the source says, of unknown meaning. 

OpenBVE agrees on the head and on the blocks that it reads. It takes the points as they are, in a space of its own with z forward. The two differ on the extra values of a rotation key: Open Rails has five (tension, continuity, bias, in, out), a remark in OpenBVE has four, without bias; OpenBVE does not use them.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Train_Simulator>
- [ShapeFile.cs of Open Rails](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Formats.Msts/ShapeFile.cs)
- [SBR.cs](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Parsers.Msts/SBR.cs)
- [TokenID.cs](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Parsers.Msts/TokenID.cs)
- [ShapeParser.cs of OpenBVE](https://github.com/leezer3/OpenBVE/blob/9455637f2692028d27f6015ac4ed7d453dd80547/source/Plugins/Object.Msts/ShapeParser.cs)
- [Shapes.cs](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/RunActivity/Viewer3D/Shapes.cs)

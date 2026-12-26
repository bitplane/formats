---
id: valve-source-model-mdl
name: "Source engine model (MDL, VVD, VTX)"
also_known_as: ["IDST", "IDSV", "IDAG", "Studio model", "dx90.vtx", "ANI"]
kinds: ["3D model or scene", "animation"]
extensions: ["mdl", "vvd", "vtx", "ani"]
mime_types: []
platforms: ["Windows"]
developers: ["Valve"]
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
needs: ["date", "versions", "samples"]
---

# Source engine model (MDL, VVD, VTX)

The finished models of Valve's Source engine, as in Half-Life 2 and Team Fortress 2. One model is a group of files with the same name. The MDL file has the skeleton, the movements and the names of the materials. The VVD file has the points, and the VTX file has the triangles for the graphics card. Movements may also be in an ANI file.

## How to recognise it

| Ending | First bytes | Then |
|---|---|---|
| `.mdl` | `IDST` | version, 32 bits; 44 to 49 are known here |
| `.vvd` | `IDSV` | version 4 |
| `.vtx` | none | version 7 |
| `.ani` | `IDAG` | |

VTX files have double endings such as `.dx90.vtx`, `.dx80.vtx` and `.sw.vtx`. All files of a model carry the same checksum. The older models of the first Half-Life also begin with `IDST`; their version number is lower and the layout is another one.

## Versions and variants

- **Version 48** is the one of the public Source SDK 2013.
- **Version 49** adds eight bytes to each strip in the VTX file. The VTX file doesn't say so itself.
- `IDCV` marks points that the engine has packed in memory; Valve's header names it, but it is not a file of its own there.

## What opens it

| Program | What it does |
|---|---|
| [Source SDK 2013](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/studio.h) (C++) | Valve's own code for games and tools |
| [source-mdl](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-mdl/README.md) (Rust) | reads MDL 44 to 49 with VVD, VTX and ANI |
| [Crowbar](https://github.com/ZeqMacaw/Crowbar) (Visual Basic) | turns models back into source files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [studio.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/studio.h): the structures of MDL and VVD
- [optimize.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/optimize.h): the structures of VTX
- [bone_setup.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/bone_setup.cpp): how the engine unpacks movements

## Samples

None recorded yet.

## Original software

Valve's `studiomdl` builds the files from [Valve studiomdl data (SMD, VTA)](../v/valve-studiomdl-data-smd.md) and other sources.

## Related formats

- [Valve Texture Format](../v/valve-texture-format.md): the textures.
- [Valve DMX (Data Model Exchange)](../v/valve-dmx-data-model-exchange.md): newer source files of models.
- [Valve Map Format (VMF)](../v/valve-map-format-vmf.md): maps in which the models stand.
- [Quake MDL](../q/quake-mdl.md): an older format with the same ending and no relation in layout.

## Technical specification

All numbers are stored low byte first. Offsets count from the start of the structure that holds them, unless stated otherwise.

**MDL header**, 408 bytes. The most important fields:

| Offset | Meaning |
|---|---|
| 0 | `IDST`, version, checksum |
| 12 | name, 64 bytes |
| 76 | length of the file |
| 80 | places and boxes, three floats each: eye, centre of light, two corners for movement, two corners for sight |
| 152 | flags |
| 156 | bones: number, offset |
| 172 | sets of hit boxes: number, offset |
| 180 | movements: number, offset |
| 188 | sequences: number, offset |
| 204 | materials: number, offset |
| 212 | folders of materials: number, offset of a list of offsets to names |
| 220 | skins: entries for each skin, number of skins, offset |
| 232 | body parts: number, offset |
| 336 | other models whose movements are used: number, offset |
| 348 | offset of the name of the ANI file |
| 352 | blocks in the ANI file: number, offset |

All these numbers and offsets have 32 bits. The table of skins has 16-bit numbers; a mesh names an entry in it, and the entry names the material.

**Bone**, 216 bytes: offset of the name, number of the parent (-1 for none), six controllers, then as floats the place (3), the rotation as a quaternion (4) and as angles (3), a scale for moved places (3) and for moved angles (3), and a matrix of 3 rows and 4 columns that leads from the model to the bone. Flags and other numbers follow.

**Body part**, 16 bytes: offset of the name, number of models, a factor for choosing one, offset of the models. Only one model of a body part is shown at a time.

**Model**, 148 bytes: name (64 bytes), type, radius (float), number of meshes, their offset (at 76), number of points (at 80), and at 84 the place of its first point in the VVD file as a number of bytes. Divided by 48, that gives the number of the point.

**Mesh**, 116 bytes: material, offset back to the model, number of points, first point counted within the model. At offset 52 stand eight numbers: how many points the mesh has at each level of detail.

**VVD file:** after `IDSV`, version and checksum come the number of levels of detail, the number of points for each of eight levels, the number of corrections, and three offsets: corrections, points, tangents. A point has 48 bytes: three floats for the weights of up to three bones, three bytes for the bones, one byte for how many count, then place (3 floats), direction (3) and texture position (2). A tangent has four floats.

**Corrections:** each has three 32-bit numbers: level, first point, number of points. If there are any, the points must be put in order before use: for the wanted level, take all corrections with this level or a higher number, one after the other, and append their points. Without corrections the points are already in order.

**VTX file.** The header has 36 bytes: version, size of the point cache, two 16-bit limits for bones, bones for a point, checksum, number of levels, offset of the replaced materials, number of body parts, offset of the body parts. The structures are packed without gaps and lie inside each other:

| Structure | Bytes | Fields |
|---|---|---|
| body part | 8 | number of models, offset |
| model | 8 | number of levels, offset |
| level | 12 | number of meshes, offset, distance for the change (float) |
| mesh | 9 | number of strip groups, offset, flags (1 teeth, 2 eyes) |
| strip group | 25 | points, their offset, indices, their offset, strips, their offset, flags |
| strip | 27 (35 in version 49) | number of indices, first index, number of points, first point, bones (16 bits), flags, changes of bones, their offset |
| point | 9 | three places in the list of weights, number of bones, number of the point in the mesh (16 bits), three bones |

The order of body parts, models and meshes is that of the MDL file. An index has 16 bits and points into the points of its strip group, not of the strip. That point then gives the number of the point in the mesh. A strip with flag 1 is a list of triangles, one with flag 2 a band of triangles. Corners run clockwise.

**Movements.** The record of a movement has 100 bytes. Among its fields are the name (offset at 4), pictures per second (float at 8), flags (12), number of frames (16), block (52) and offset (56) of the data, and the offset (80) and length in frames (84) of its sections. In block 0 the data are in the MDL file, and the offset counts from the record. Another block is in the ANI file at the place that the table of blocks gives. If the length of a section isn't 0, the table of sections holds a block and an offset for each section.

The data are a chain of pieces, one for each moved bone: number of the bone (8 bits), flags (8 bits), offset of the next piece (16 bits, 0 for the last), then the values:

| Flag | Meaning |
|---|---|
| 1 | fixed place: three 16-bit floats, after the fixed rotation if there is one |
| 2 | fixed rotation in 6 bytes: x and y with 16 bits, z with 15, the sign of w in the top bit |
| 4 | moving place |
| 8 | moving rotation; it comes before the moving place |
| 16 | the values are differences and are not added to the bone's own place or angles |
| 32 | fixed rotation in 8 bytes: x, y, z with 21 bits each, the sign of w in the top bit |

A moving part has three 16-bit offsets, one for each axis, which count from the first of them; 0 means no movement. Each leads to runs of 16-bit numbers. The first number of a run has two bytes: how many values follow, and how many frames they serve. If the frames are more than the values, the last value stays. The value times the bone's scale, plus the bone's own place or angle, is the result.

## Open questions and notes

- The engine gives runs that start with 1 and 1 a special treatment: it then takes the one value for all frames.
- Version 49 also has a second way to store movements, with one record of equal length for each frame. Only source-mdl describes it; Valve's published header doesn't have it.
- Faces, eyes, joints and collision data (`.phy`) are left out here.
- The author of source-mdl writes that choosing a body part other than the first was not tested against the engine.
- Crowbar's source was not opened for this page.
- Still to find: the layout of versions other than 44 to 49

## Sources

- Date: no source
- [studio.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/studio.h)
- [optimize.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/optimize.h)
- [bone_setup.cpp](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/bone_setup.cpp)
- [vvd.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-mdl/src/vvd.rs), [vtx.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-mdl/src/vtx.rs), [geometry.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-mdl/src/studio/geometry.rs) and [decode.rs](https://github.com/LaVashikk/SourceRS/blob/05275d6545f0156814f9a7409d85d1f061d7c420/crates/source-mdl/src/animation/decode.rs) of source-mdl

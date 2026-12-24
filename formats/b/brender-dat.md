---
id: brender-dat
name: "BRender data file"
also_known_as: ["BRender model", "BRender actor file", "BRender material file"]
kinds: ["3D model or scene"]
extensions: ["dat", "act", "mat"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["Argonaut"]
first_released: "<=1995"
date_basis: "sourced limit: release of FX Fighter, a game that uses BRender"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# BRender data file

The model file of BRender, a drawing library for 3D that Argonaut sold to makers of games and other programs in the 1990s. Carmageddon, Croc, FX Fighter and 3D Movie Maker use it. One way of writing things serves for everything the library knows: models, materials, trees of placed objects ("actors"), lights, cameras and pictures. Users gave the files different endings: `.dat` for models, `.act` for actors, `.mat` for materials and `.pix` for pictures, which have [their own page](../b/brender-pix.md).

## How to recognise it

- The file starts with the bytes `00 00 00 12 00 00 00 08`, then the kind of the file as a 32-bit number with the high byte first, then `00 00 00 02`.
- The kind is hex 0000FACE for models, 1 for actors, 6 for materials and 2 for pictures.
- There is also a text form, whose first characters are `*FILE_IN`.

## Versions and variants

| Kind of file | Contents |
|---|---|
| 1 | actors |
| 2 | pictures |
| 3 | lights |
| 4 | cameras |
| 5 | materials, old form |
| 6 | materials |
| hex FACE | models |
| hex A11 | animation |
| hex 5EED | trees for sorting faces |

The library has grown, and old kinds of chunks stayed readable. The table below marks them. Version 1.3.2 of 1998 added more, for vertices with colours among others.

## What opens it

| Program | What it does |
|---|---|
| [BRender](https://github.com/foone/BRender-v1.3.2) | the library itself, free since 2022 |
| [010 Editor template](https://github.com/Toshiba-3/010-Editor-Templates) | shows the parts of a file in the commercial editor 010 Editor; made by a modder of Carmageddon |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [datafile.h](https://github.com/foone/BRender-1997/blob/4e319d61ee474cc5536ef52fe254c2d327d5ea98/fw/datafile.h), [datafile.c](https://github.com/foone/BRender-1997/blob/4e319d61ee474cc5536ef52fe254c2d327d5ea98/fw/datafile.c) and [v1dbfile.c](https://github.com/foone/BRender-1997/blob/4e319d61ee474cc5536ef52fe254c2d327d5ea98/v1db/v1dbfile.c): the library's own reader and writer in the state of August 1997. The owners gave leave to publish it under the MIT licence.
- [datafile.h](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/fw/datafile.h) and [v1dbfile.c](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/v1db/v1dbfile.c) of version 1.3.2.
- [BRender.bt](https://github.com/Toshiba-3/010-Editor-Templates/blob/5de29ceeac593336fc3ffaf648be218cb433a09e/BRender.bt), the template named above, an independent description.
- [BRender](https://en.wikipedia.org/wiki/BRender) on Wikipedia, for the history.

## Samples

The [folder of the template](https://github.com/Toshiba-3/010-Editor-Templates) has some model files as examples. They were not opened.

## Original software

The source code of BRender is free under the MIT licence in the two copies named above.

## Related formats

- [BRender PIX](../b/brender-pix.md): the pictures of the same library.
- [Carmageddon: Max Damage TDX texture](../c/carmageddon-max-damage-tdx.md): textures of a much later Carmageddon with another engine.

## Technical specification

All numbers have the high byte first. A file is a chain of chunks:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind of chunk |
| 4 | 4 | length of the data, without these 8 bytes |
| 8 | length | data |

Numbers with fractions are always 32-bit floats, also when the program that wrote them uses the fixed-point form of the library. Angles have 16 bits. Colours are three bytes: red, green, blue. Names end with a zero byte.

### Model

A file can hold several models. The library writes each in this order: model, vertices, texture positions (only if any differs from 0), faces, names of the materials, material of each face, and chunk 0 as the end.

| Chunk | Contents |
|---|---|
| hex 36 | model: flags (2 bytes), name |
| hex 17 | vertices: number (4 bytes), then x, y, z for each |
| hex 18 | texture positions: number, then u, v for each vertex |
| hex 35 | faces: number, then 9 bytes each: three vertices (2 bytes each), smoothing mask (2), flags (1) |
| hex 16 | materials: number, then the names |
| hex 1A | material of each face: number, size of one entry (4 bytes, always 2), then 2 bytes for each face |
| hex 15 | pivot: x, y, z |
| 0 | end |

Vertices count from 0. In the list of materials the first name has the number 1, and 0 means that the face has no material. Two faces share a smooth edge if their smoothing masks have a bit in common.

### Material

Chunk hex 3C holds these fields, without gaps:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | colour |
| 3 | 1 | opacity |
| 4 | 16 | ambient, diffuse and mirror light, and power of the highlight, four floats |
| 20 | 4 | flags |
| 24 | 24 | matrix for the texture, three rows of two floats |
| 48 | 1 | first colour of the range in the palette |
| 49 | 1 | size of the range |
| 50 | 8 | begin and end of fog, two floats |
| 58 | 3 | colour of fog |
| 61 | 4 | tolerance for splitting faces, a signed integer |
| 65 | until the end | name, with a zero byte |

Chunks with only a name follow for the pictures that belong to the material: hex 1C the texture, 1E a table for blending, 1F a table for shading, 20 a pattern for transparency and 3B a table for fog.

### Actors

| Chunk | Contents |
|---|---|
| hex 23 | actor: type (1 byte), drawing style (1), name |
| hex 24 | name of its model |
| hex 26 | name of its material |
| hex 25 | the transform before this chunk belongs to the actor |
| hex 2A | empty; the actor made last becomes a child of the one before it |
| hex 2B | matrix: four rows of three floats, the last row is the shift |
| hex 2C | the same for a matrix that keeps lengths |
| hex 2D | quaternion x, y, z, w, then the shift |
| hex 2E | order of the angles (1 byte), three angles, then the shift |
| hex 2F | directions of view and up, then the shift |
| hex 30 | shift only |
| hex 31 | no transform; empty |
| hex 32 | box: smallest and largest corner |
| hex 33 | light: type (1), colour (3), three factors for the loss of light with distance, two angles of the cone, name |
| hex 34 | camera: type (1; 0 parallel, 1 perspective), angle of view, near, far, ratio of width to height, name |
| hex 38 | plane: four floats |

Chunks hex 27, 28, 29 and 37 say that the actor uses the light, camera, box or plane before it. The types of actors are 0 none, 1 model, 2 light, 3 camera, 5 and 6 box, 7 cutting plane.

### Older and newer chunks

| Chunk | Contents |
|---|---|
| 9, 10, 11, 12, 13 | names of materials, vertices, vertices with texture positions (20 bytes), faces (12 bytes) and model of the first form; the lists have no number at the start |
| 4 | material without fog and with 16-bit flags |
| hex 19 | faces of 8 bytes: three vertices, smoothing group (1), flags (1) |
| hex 1B | model with only a name |
| hex 39, 3A | faces with four corners and models for the Sega Saturn; only in the template |
| hex 3E, 3F, 40 | material, light and model of version 1.3.2; the model adds pivot, limit angle for smooth edges, radius and box |
| hex 41, 42 | colours and directions of vertices, 1.3.2 |
| hex 43, 44 | colours and planes of faces, 1.3.2 |

In the faces of 8 bytes the smoothing group 0 means that all neighbours are smooth. Any other number n stands for bit n − 1.

## Open questions and notes

- Whether games by Argonaut itself, such as Croc, store their models in this form or in a form of their own was not checked.

## Sources

- Date: <https://en.wikipedia.org/wiki/FX_Fighter>
- [datafile.h](https://github.com/foone/BRender-1997/blob/4e319d61ee474cc5536ef52fe254c2d327d5ea98/fw/datafile.h)
- [datafile.c](https://github.com/foone/BRender-1997/blob/4e319d61ee474cc5536ef52fe254c2d327d5ea98/fw/datafile.c)
- [v1dbfile.c](https://github.com/foone/BRender-1997/blob/4e319d61ee474cc5536ef52fe254c2d327d5ea98/v1db/v1dbfile.c)
- [datafile.h](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/fw/datafile.h)
- [v1dbfile.c](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/v1db/v1dbfile.c)
- [BRender.bt](https://github.com/Toshiba-3/010-Editor-Templates/blob/5de29ceeac593336fc3ffaf648be218cb433a09e/BRender.bt)
- [BRender](https://en.wikipedia.org/wiki/BRender)

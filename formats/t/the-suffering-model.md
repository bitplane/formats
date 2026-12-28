---
id: the-suffering-model
name: "The Suffering model (MDU)"
also_known_as: ["SDU_MDL", "Riot Engine model"]
kinds: ["3D model or scene"]
extensions: ["mdu", "sdu_mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Surreal Software"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# The Suffering model (MDU)

Models of the horror games The Suffering and The Suffering: Ties That Bind by Surreal Software. An MDU file is a container with many models. The ending `sdu_mdl` is not from the game: Game Extractor gives it to one block of a model when it takes a container apart.

## How to recognise it

The container begins with the letters `SRSC` and the version 257 (2 bytes, `01 01`). Other files of the games have the same container and other endings, for example `tdu` for textures and `lvl` for levels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SurrealEd | editor for both games, in Python; shows the models |
| the-suffering-engine | an attempt to rebuild the game for the web browser, written with AI help; reads the models |

Game Extractor takes the container apart. It also has a viewer for the models, but that is switched off, because the author could not match the indices with the points.

This comes from the tools' own source, documentation or format list. No files have been opened to test it.

## Documentation

- SurrealEd: [`RiotModels.py`](https://github.com/DropsMJay/SurrealEd/blob/9695ccaf4e91ef9422e776291e615e9b1981bfe2/Riot/RiotModels.py) for the models, [`RiotContainer.py`](https://github.com/DropsMJay/SurrealEd/blob/9695ccaf4e91ef9422e776291e615e9b1981bfe2/Riot/RiotContainer.py) for the container; both begin with a description
- the-suffering-engine: [`model.ts`](https://github.com/jiyuu-jin/the-suffering-engine/blob/a58ce701d1a8acf9b4c93addf93d3c3d39beb7a6/src/formats/model.ts), [`skeleton.ts`](https://github.com/jiyuu-jin/the-suffering-engine/blob/a58ce701d1a8acf9b4c93addf93d3c3d39beb7a6/src/formats/skeleton.ts), [`model-collision.ts`](https://github.com/jiyuu-jin/the-suffering-engine/blob/a58ce701d1a8acf9b4c93addf93d3c3d39beb7a6/src/formats/model-collision.ts)
- Game Extractor: [Viewer_SDU_SRSC_SDUMDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SDU_SRSC_SDUMDL.java)

## Samples

- [The Suffering, free version of the US Air Force](https://archive.org/details/the-suffering-freeware-full): `.mdu` files such as `LEVELS/0 Prelude Docks/0 Prelude Docks.mdu` (265,274 bytes), `COMMON/System/System.mdu` (780,474) and `COMMON/FX/FX.mdu` (4,985,038). Changed copy: a later patch and DxWrapper were put in; the `.mdu` files are dated 2004

## Original software

- [The Suffering 1.0.1 and The Suffering: Ties That Bind](https://archive.org/details/the-suffering-ties-that-bind_202609), Windows, the installers sold by GOG
- [The Suffering: Ties That Bind](https://archive.org/details/the-sufferingtiesthatbind), Windows, the installer sold by GOG
- [The Suffering, free version of the US Air Force](https://archive.org/details/the-suffering-freeware-full), 2004, Windows. Changed copy: a later patch and DxWrapper were put in

## Related formats

[Riot Engine texture](../r/riot-engine-texture.md): the textures of the same games

## Technical specification

Numbers have the low byte first.

**Container**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `SRSC` |
| 4 | 2 | version, 257 |
| 6 | 4 | position of the directory |
| 10 | 4 | number of blocks |

An entry of the directory has 14 bytes: kind of the block (2 bytes), number of the thing it belongs to, position and size (4 bytes each). A model is made of all blocks with the same number.

| Kind | Contents |
|---|---|
| 512 (`00 02`) | flags and materials |
| 515 (`03 02`) | points |
| 516 (`04 02`) | faces |
| 519 (`07 02`) | shape used in collisions |
| 520 (`08 02`) | skeleton, weights of the points and levels of detail |
| 529 (`11 02`) | the same mesh made ready for the graphics card |
| 532 (`14 02`) | cloth |
| 534 (`16 02`) | seams |

**Materials:** flags and a second number (4 bytes each), one floating-point number if the flags contain 131,072 (hexadecimal 20000), the number of materials (4 bytes), and for each of them its number and the number of its package (2 bytes each).

**Points:** their number (2 bytes), all positions (3 floating-point numbers each), then all normals (4 bytes each: x, y and z as signed bytes divided by 127, and one byte to fill up).

**Faces:** their number (2 bytes). For each face: a 0, the number of corners, the material and the points of the corners, 2 bytes each. One more number of 2 bytes follows, then the texture coordinates: 6 floating-point numbers for each face, two for each of its three corners.

**Skeleton:** a sphere and a box around the model (64 bytes), the number of levels of detail, of points and of bones. A bone has a number, 12 floating-point numbers (the shift first, then the rotation, column by column), the first bone below it, the next one beside it, and the weights of its points.

In the space of the model Y points up, and the corners of a front face run clockwise.

## Open questions and notes

- The two readers were written by different people and agree on the points, the faces and the materials. The direction of the axes and the order of the corners come from the-suffering-engine alone, where the authors also looked into the program of the game.
- Game Extractor reads block 516 in another way: 4 bytes for the number of faces and 4 bytes for the number of corners, and it expects the points straight after the faces. By the other two readers the texture coordinates stand there.

## Sources

- Date: <https://en.wikipedia.org/wiki/"The_Suffering_(video_game)">
- [Viewer_SDU_SRSC_SDUMDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SDU_SRSC_SDUMDL.java)

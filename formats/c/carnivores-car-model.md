---
id: carnivores-car-model
name: "CAR model (Carnivores)"
also_known_as: ["Carnivores character file"]
kinds: ["3D model or scene", "animation", "texture"]
extensions: ["car"]
mime_types: []
platforms: ["Windows"]
developers: ["Action Forms"]
first_released: "<=1998"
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

# CAR model (Carnivores)

The animals and weapons of the hunting game Carnivores (1998) and the ones that followed it. One file holds the mesh, its texture, all animations and the sounds. An animation stores every point again for every frame.

## How to recognise it

There is no signature. Game Extractor takes the file for a name of 24 letters and a version of 8, such as `msc: ` and a number.

## Versions and variants

The same mesh is stored for the objects of a landscape, after 64 bytes about the object. It has its own header: number of points, number of faces, a third number n, size of the texture (4 bytes each). Then come the faces, the points, n records of 48 bytes that the reader skips, and the texture. If the object moves, an animation follows: an unknown number, the number of points, the frames in a second and the number of frames less 1 (4 bytes each), then the places as described below.

## What opens it

| Program | What it does |
|---|---|
| [OpenCarnivores](https://github.com/Rexhunter99/OpenCarnivores) | a new engine for the game, made from its source |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | takes the file apart, shows the mesh and the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenCarnivores, `Resources.cpp`](https://github.com/Rexhunter99/OpenCarnivores/blob/d72cfac764b3512d09c6f1b93c5b7d42f60c3116/Resources.cpp) and [`Hunt.h`](https://github.com/Rexhunter99/OpenCarnivores/blob/d72cfac764b3512d09c6f1b93c5b7d42f60c3116/Hunt.h): how the file is read, and the record of a face
- [Game Extractor, `Plugin_CAR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_CAR.java), [`Viewer_CAR_MSH.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAR_MSH.java) and [`Viewer_CAR_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAR_TEX.java): a second reader

## Samples

- [Carnivores with patches](https://archive.org/details/carnivores_202607): `TIREX.CAR` and `WEAPON1.CAR` of 11 December 1998 in the folder `HUNTDAT` of the patch for Direct3D (not opened)

## Original software

- [Carnivores](https://archive.org/details/Carnivores_1998), Action Forms, 1998, the CD, for Windows
- [Carnivores with patches](https://archive.org/details/carnivores_202607), the game with a patch for Direct3D and a later repair for the sound
- [Carnivores: Ice Age, American edition](https://archive.org/details/carnivores-ice-age-usa-alt), 2001, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | name |
| 32 | 4 | number of animations |
| 36 | 4 | number of sounds |
| 40 | 4 | number of points |
| 44 | 4 | number of faces |
| 48 | 4 | size of the texture in bytes |
| 52 | 64 each | faces |
| | 16 each | points |
| | | texture |
| | | animations |
| | | sounds |
| | 256 | 64 numbers that go with the animations |

**Face:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | three point numbers, from 0 on |
| 12 | 12 | place on the texture for each corner, across |
| 24 | 12 | place on the texture for each corner, down |
| 36 | 2 | flags: 1 seen from both sides, 2 dark back, 4 with holes, 8 see-through, 0x10 a deadly place |
| 38 | 2 | mask |
| 40 | 4 | distance |
| 44 | 4 | next face |
| 48 | 4 | group |
| 52 | 12 | reserved |

The places on the texture are pixels from 0 to 256.

**Point:** x, y and z (floating point, 4 bytes each), then 4 bytes with the number of the bone it hangs on. The engine doubles all three and turns z round.

**Texture:** 256 pixels wide, 2 bytes for a pixel. The height is the size divided by 512. Game Extractor takes 5 bits each for red (highest), green and blue, and ignores the top bit.

**Animation:** a name (32 bytes), the frames in a second and the number of frames (4 bytes each). Then for each frame x, y and z of all points, 2 bytes each with a sign.

**Sound:** a name (32 bytes), the length in bytes (4) and samples with 16 bits. Game Extractor plays them with 22,050 samples a second and one channel.

## Open questions and notes

- How the 2-byte places of an animation relate to the floating point places of the mesh wasn't looked up in the drawing part of the engine.
- The new engine is a changed copy of the old one, so its names for the fields come from the game's source.

## Sources

- Date: <https://en.wikipedia.org/wiki/Carnivores_(video_game)>
- [OpenCarnivores, `Resources.cpp`](https://github.com/Rexhunter99/OpenCarnivores/blob/d72cfac764b3512d09c6f1b93c5b7d42f60c3116/Resources.cpp)
- [`Hunt.h`](https://github.com/Rexhunter99/OpenCarnivores/blob/d72cfac764b3512d09c6f1b93c5b7d42f60c3116/Hunt.h)
- [Game Extractor, `Plugin_CAR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_CAR.java)
- [`Viewer_CAR_MSH.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAR_MSH.java)
- [`Viewer_CAR_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAR_TEX.java)

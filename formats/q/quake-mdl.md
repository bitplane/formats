---
id: quake-mdl
name: "Quake MDL"
also_known_as: ["Quake alias model", "IDPO", "id Tech 2 model"]
kinds: ["3D model or scene", "animation", "texture"]
extensions: ["mdl"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["id Software"]
first_released: "<=1996"
date_basis: "sourced limit: the year of Quake"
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

# Quake MDL

MDL holds the monsters, weapons and items of Quake. One file has the triangles, the pictures painted on them (skins) and the positions of all points for every frame of the animation. There are no bones: a movement is a series of complete poses.

## How to recognise it

The file starts with the letters `IDPO` and the 32-bit number 6. Many other games use the ending `.mdl` for something else, so check the letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads Quake MDL and the later variants of 3D GameStudio |
| Quake | the source code of the game is open and holds both the reader and the program that wrote the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [David Henry: MDL file format (Quake's models), December 2004](http://tfc.duke.free.fr/coding/mdl-specs-en.html)
- [Quake source: structures of the file, modelgen.h](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/modelgen.h)
- [Quake source: the game's reader, model.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/model.c)
- [Kaitai Struct description of Quake MDL](https://github.com/kaitai-io/kaitai_struct_formats/blob/41667e5bf0ba10a454e20f2f059aa1750f4c9a7f/game/quake_mdl.ksy)

## Samples

- [dexvert samples: quakeModel](https://sembiance.com/fileFormatSamples/poly/quakeModel/)

## Original software

- [Quake: Episode 1, shareware 1.01](https://archive.org/details/quake-episode-1-shareware) (CD, 1996)
- [Quake Shareware Disc](https://archive.org/details/quake-sw) (1996)
- [Quake](https://store.steampowered.com/app/2310/) at Steam (1996)

## Related formats

- [MD2 model (Quake II)](../q/quake-2-md2.md): the format of the next game
- [3D GameStudio MDL](../0-9/3d-gamestudio-mdl.md): grew out of this one
- [Quake sprite (SPR / SP2)](../q/quake-sprite.md): the flat pictures of the same game
- [Quake PAK](../q/quake-pak.md): the archive that holds the models

## Technical specification

All numbers are little-endian. Integers are 32 bits unless noted.

**Header (84 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters `IDPO` |
| 4 | 4 | version, 6 |
| 8 | 12 | scale for x, y and z (floats) |
| 20 | 12 | origin for x, y and z (floats) |
| 32 | 4 | radius of a sphere around the model (float) |
| 36 | 12 | position of the eyes (3 floats) |
| 48 | 4 | number of skins |
| 52 | 4 | width of a skin in pixels |
| 56 | 4 | height of a skin |
| 60 | 4 | number of points |
| 64 | 4 | number of triangles |
| 68 | 4 | number of frames |
| 72 | 4 | 0: all copies of the model move together; 1: each starts at a random time |
| 76 | 4 | flags |
| 80 | 4 | average size of the triangles (float) |

**Skins** follow. Each begins with an integer:
- 0: one picture of width × height bytes. A byte is a colour of Quake's own palette, which isn't in the file.
- 1: a group. It has the number of pictures, then a time in seconds (float) for each, then the pictures.

**Texture coordinates:** three integers for each point: a flag "on the seam", then s and t in pixels. The skin has the front of the model on the left half and the back on the right half. A point on the seam belongs to both. If the flag isn't 0 and the triangle is on the back, add half the width of the skin to s.

**Triangles:** four integers: 1 for the front or 0 for the back, then the numbers of the three points, counted from 0.

**Frames.** Each begins with an integer:
- 0: one pose. It has a lower and an upper corner of a box (4 bytes each, packed like a point), a name of 16 characters, and all points.
- 1: a group. It has the number of poses, the two corners of the box for the group, a time for each pose (float), and then the poses, each with its box, name and points.

**A point** has 4 bytes: x, y, z and the number of a normal in a fixed table of 162 directions. The position is the byte × scale + origin.

## Open questions and notes

- The times in a group must be above 0, or the game stops with an error.
- David Henry's example program can't read groups of frames, but his text describes them.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_(video_game)>
- [David Henry: MDL file format (Quake's models), December 2004](http://tfc.duke.free.fr/coding/mdl-specs-en.html)
- [Quake source: structures of the file, modelgen.h](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/modelgen.h)
- [Quake source: the game's reader, model.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/model.c)
- [Kaitai Struct description of Quake MDL](https://github.com/kaitai-io/kaitai_struct_formats/blob/41667e5bf0ba10a454e20f2f059aa1750f4c9a7f/game/quake_mdl.ksy)

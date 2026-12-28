---
id: rage-bmodel
name: "id Tech 5 and id Tech 6 compiled models (BMODEL, BMD6MODEL)"
also_known_as: ["RAGE model", "DOOM (2016) model"]
kinds: ["3D model or scene"]
extensions: ["bmodel", "bmd6model"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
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

# id Tech 5 and id Tech 6 compiled models (BMODEL, BMD6MODEL)

Two related model formats of the shooter RAGE by id Software: BMODEL for things that don't move by themselves, BMD6MODEL for figures with joints. DOOM of 2016 uses a later version of BMODEL, also for the levels. Doom 3 BFG Edition has compiled models of the same family, see [Binary render model (Doom 3 BFG Edition)](../d/doom-3-bfg-binary-model.md).

## How to recognise it

| Format | First four bytes |
|---|---|
| BMODEL of RAGE | 24, then `LMB` |
| BMODEL of DOOM (2016) | 27, then `LMB` |
| BMD6MODEL | 25, then `6MM` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes of both formats of RAGE |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Making sense of DOOM's .bmodel file format](https://chronokun.github.io/posts/2018-06-26--0.html), 2018: description of the version of DOOM, with code in C++ to read it
- Game Extractor: [Viewer_RESOURCES_2_BMODEL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_2_BMODEL.java), [Viewer_RESOURCES_2_BMD6MODEL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_2_BMD6MODEL.java)

## Samples

None recorded yet.

## Original software

- [Rage Anarchy Edition](https://archive.org/details/rage-anarchy-edition-games-for-windows-2011-id-software-zenimax-bethesda-3-dvd-set) (three DVDs, 2011)
- [RAGE](https://store.steampowered.com/app/9200/) at Steam (Windows, 2011)
- [DOOM](https://store.steampowered.com/app/379720/) at Steam (Windows, 2016)

## Related formats

- [Binary render model (Doom 3 BFG Edition)](../d/doom-3-bfg-binary-model.md): compiled models of an earlier game by the same maker
- [Virtual textures of Rage (.pages)](../r/rage-virtual-texture.md): the textures of RAGE

## Technical specification

Whole numbers have the high byte first, with one exception: the length of a name has the low byte first.

**BMODEL of RAGE:** the mark, 4 unknown bytes, the number of meshes. Each mesh has:

1. its name with the length in front (4 bytes), and a number that is 1 or −1;
2. number of corner points, number of indices, and the kind of mesh (4 bytes each);
3. 40 unknown bytes;
4. the corner points: position (3 floating-point numbers) and 20 unknown bytes; in the kind 631 only 8 unknown bytes;
5. the indices, 2 bytes each. In the kind 31 three of them make a triangle. In the kind 543 they form a triangle strip, and the index 65,535 starts a new one.

A closing block and a second part with the same mark can follow; the reader takes the second part for the shape used in collisions.

**BMODEL of DOOM (2016):** the mark, 4 bytes that are 0 in the models of levels, and the number of meshes. Each mesh has:

1. the mark again, except in the first mesh;
2. the name of a texture with its length in front, and three unknown numbers; the second is 0 in models of levels and −1 in others;
3. the number of further textures, and their names;
4. number of corner points and number of indices (4 bytes each);
5. 44 bytes that were the same in all files looked at: `00 01 80 1F` and ten floating-point numbers, 1 or 0;
6. the corner points, 48 bytes each: position (3 floating-point numbers), texture coordinates (2), normal, tangent and "colour" (4 bytes each), second texture coordinates (2 floating-point numbers), 8 bytes not known;
7. the indices, 2 bytes each;
8. a box: lowest and highest corner (3 floating-point numbers each), and 4 unknown bytes.

At the end the mark stands once more, with a number that is 0 for levels. In other models it is the number of meshes, and for each of them the name of a texture, two zeros and the number of corner points minus 1 follow.

**BMD6MODEL:** the mark, a box around the model, and a head with the number of joints. The names of the joints and their data follow. The number of joints is rounded up to a multiple of 8 there. Then the number of meshes; each has:

1. its name and the name of its material, each with the length in front;
2. one byte, the number of corner points, the number of triangles (4 bytes each), 24 bytes with a box;
3. the corner points of 32 bytes as above;
4. the triangles, 3 indices of 2 bytes each;
5. 8 bytes and one flag; if it is 1, there are 4 more bytes for each corner point. Then 4 zero bytes.

## Open questions and notes

- Meshes whose name starts with "textures" are left out by Game Extractor, because they are not meant to be seen.
- The two descriptions of BMODEL come from different people and different games. They agree on the mark, on the order of the bytes, on the odd length of names and on the general order of the parts.
- For BMD6MODEL no second reader was found in a search in December 2026.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Rage_(video_game)">
- [Viewer_RESOURCES_2_BMODEL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_2_BMODEL.java)
- [Viewer_RESOURCES_2_BMD6MODEL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_2_BMD6MODEL.java)

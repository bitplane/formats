---
id: techland-rpack-texture
name: "Techland RPACK texture"
also_known_as: ["RP6L", "RP5L"]
kinds: ["texture"]
extensions: ["rpack"]
mime_types: []
platforms: ["Windows"]
developers: ["Techland"]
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
needs: ["date", "specification"]
---

# Techland RPACK texture

Textures in the `.rpack` archives of games by Techland. A texture has two parts with the same name: a small header and the pixels.

## How to recognise it

The archive starts with `RP5L` or `RP6L`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives of Dead Island, FIM Speedway Grand Prix 15 and Dying Light: Bad Blood and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_RPACK_RP6L_TEXDATA`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RPACK_RP6L_TEXDATA.java) and [`Plugin_RPACK_RP6L`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_RPACK_RP6L.java)
- RP6L-utils: [template for a hex editor](https://github.com/dwunger/RP6L-utils/blob/c608559df414a827dd9544f652cc205157938f03/References/rp6l.bt): the archive

## Samples

- [Dead Island](https://archive.org/details/Dead_Island_CSF): the folder `Dead Island/DI/Data` has `.rpack` files, such as `common_meshes_PC.rpack` (53,248 bytes) and `menu_main_PC.rpack` (120,832)
- [Call of Juarez: The Cartel](https://archive.org/details/Call_of_Juarez_The_Cartel_CSF): the folder `Call of Juarez - The Cartel/MD/Data` has `common_meshes_PC.rpack` (28,672 bytes) and `default_load_PC.rpack` (237,568)

## Original software

- [Dead Island, Game of the Year Edition](https://archive.org/details/Dead_Island_CSF), Techland, first published in 2011, Windows, Linux and macOS, the files as Steam gives them out
- [Call of Juarez: The Cartel](https://archive.org/details/Call_of_Juarez_The_Cartel_CSF), Techland, 2011, Windows, the files as Steam gives them out

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Archive.** A header of 36 bytes with, from offset 12 on, the number of files, the number of blocks, another number, the length of the names and the number of names (4 bytes each). Then come 20 bytes for each block:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of data |
| 1 | 3 | not known |
| 4 | 4 | place of the block |
| 8 | 4 | unpacked length |
| 12 | 4 | packed length, 0 for a plain block |
| 16 | 4 | not known |

and 16 bytes for each file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of the block |
| 1 | 1 | not known |
| 2 | 2 | number of the name |
| 4 | 4 | place in the block |
| 8 | 4 | length |
| 12 | 4 | not known; perhaps the number of a file with the same content |

The kinds for textures are 32 for the header, 33 for the pixels and 34 for a small preview.

**Header of a texture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2, 2 | 1 and 1 |
| 8 | 4 | number of sizes |
| 12 | 4 | kind of pixels: 2 red, green, blue, opacity; 17 DXT1; 18 DXT3; 19 DXT5 |

The pixels start with the largest picture.

## Open questions and notes

- The template from RP6L-utils describes the same archive, but it says that the places have to be multiplied by 16. Game Extractor uses them as they are. The two may be about different versions.
- The part about textures rests on Game Extractor alone.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dead_Island>
- [`Viewer_RPACK_RP6L_TEXDATA`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RPACK_RP6L_TEXDATA.java)
- [`Plugin_RPACK_RP6L`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_RPACK_RP6L.java)
- [template for a hex editor](https://github.com/dwunger/RP6L-utils/blob/c608559df414a827dd9544f652cc205157938f03/References/rp6l.bt)

---
id: duke-nukem-forever-texture
name: "Duke Nukem Forever texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Gearbox Software", "3D Realms"]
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

# Duke Nukem Forever texture

Textures of the game Duke Nukem Forever. A list with the names is in `TextureDirectory.dat`, and the pictures are in other `.dat` files.

## How to recognise it

`TextureDirectory.dat` starts with `RIDT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | reads the list of the game and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_RIDT_DXTMIPMAP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_RIDT_DXTMIPMAP.java) and [`Plugin_DAT_RIDT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_RIDT.java)

## Samples

- [TextureDirectory.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/4288_TextureDirectory.zip), from a [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Duke%20Nukem%20Forever%20.dat_6719.md): the list of the textures. It was not opened for this page.
- The [demo](https://archive.org/details/DukeForeverDemo) has the pictures, by its list, for example `Textures/Compiled/CompTextures000.dat`.

## Original software

- [Duke Nukem Forever Demo](https://archive.org/details/DukeForeverDemo) (Windows, June 2011)
- [Duke Nukem Forever](https://store.steampowered.com/app/57900) at Steam (2011)

None of them was opened for this page.

## Related formats

- [Unreal texture](../u/unreal-texture.md): the game's engine comes from this family, and both use the same short numbers

## Technical specification

Numbers have 4 bytes, the low byte first, except the short numbers. A **short number** has 1 to 5 bytes, as in packages of the Unreal Engine.

**The list:**

| Size | Meaning |
|---|---|
| 4 | `RIDT` |
| 12 | not known |
| short | number of files with pictures |
| | for each: length of the name (short), name with a zero at the end and without `.dat`, 4 unknown bytes |
| short | number of textures |
| | for each: number of name parts (4 bytes), number of each part (short), number of the file (4), place in it (4) |
| 4 | number of name parts |
| | for each: length (short), text with a zero at the end |

The parts of a name are joined like the folders of a path.

**The texture**, at its place in the other file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 1 | kind of pixels: 3 DXT1, 8 DXT5, 0 empty |
| 5 | 9 | not known |
| 14 | 1 | number of sizes |
| 15 | 4 | place of the pixels in the file |
| 19 | 4 | width |
| 23 | 4 | height |

At the place of the pixels comes their length as a short number and then the pixels.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Duke_Nukem_Forever>
- [`Viewer_DAT_RIDT_DXTMIPMAP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_RIDT_DXTMIPMAP.java)
- [`Plugin_DAT_RIDT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_RIDT.java)
- Makers: <https://en.wikipedia.org/wiki/Duke_Nukem_Forever> and [the demo](https://archive.org/details/DukeForeverDemo)

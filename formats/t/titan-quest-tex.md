---
id: titan-quest-tex
name: "Titan Quest TEX texture"
also_known_as: ["TEX"]
kinds: ["texture", "animation"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Iron Lore Entertainment"]
first_released: "<=2006"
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

# Titan Quest TEX texture

A texture from the game Titan Quest. It is a short header with one or more DirectDraw Surface pictures behind it. Textures with several pictures are animated.

## How to recognise it

`TEX`, then a byte with the version, 1 or 2. The pictures inside start with `DDSR` in place of the usual `DDS ` (with a space).

## Versions and variants

| Version | Header |
|---|---|
| 1 | 8 bytes |
| 2 | 9 bytes. The last one is a flag whose meaning isn't known |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC_TEX_TEX.java) | shows the first picture of version 1 |
| [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_TitanQuest_tex.py) | shows the first picture of version 1 in the program Noesis |
| [TQVaultAE](https://github.com/EtienneLamoureux/TQVaultAE/blob/f27688472da80cd15ec9a9383b83686360e9a2bb/src/TQVaultAE.GameFiles/TexConverter.cs) | reads all pictures of both versions and turns them into DDS files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TQVaultAE, `TexConverter.cs`](https://github.com/EtienneLamoureux/TQVaultAE/blob/f27688472da80cd15ec9a9383b83686360e9a2bb/src/TQVaultAE.GameFiles/TexConverter.cs): both versions, several pictures, and what must be mended in the DDS header
- [Game Extractor, `Viewer_ARC_ARC_TEX_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC_TEX_TEX.java): one picture
- [Noesis plugin, `tex_TitanQuest_tex.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_TitanQuest_tex.py): one picture

## Samples

None recorded yet.

## Original software

- [Titan Quest, demo](https://archive.org/details/TitanQuest_201404), 2006, Windows
- [Titan Quest](https://archive.org/details/TitanQuestUSA), Iron Lore Entertainment, 26 June 2006, Windows, version for the USA, disc image

## Related formats

[DirectDraw Surface](../d/directdraw-surface.md) is the format of the pictures inside.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `TEX` |
| 3 | 1 | version |
| 4 | 4 | pictures in a second, for animated textures |
| 8 | 1 | version 2 only: a flag, meaning not known |

Then, for each picture until the end of the file: the length of the picture in bytes (4 bytes), and a [DDS](../d/directdraw-surface.md) file of that length. In version 1 the first length is at offset 8 and the first picture at offset 12. A length of 0 ends the list.

**The DDS files aren't quite normal.** To make one that other programs take, TQVaultAE does this:

- it writes `DDS ` over the first 4 bytes
- when the picture isn't compressed and has 24 or 32 bits for a pixel, it fills in the missing colour masks: red 0x00FF0000, green 0x0000FF00, blue 0x000000FF, and alpha 0xFF000000 for 32 bits. So the bytes are blue, green, red, alpha
- it sets the flags for these masks, and the flag that says the file is a texture.

## Open questions and notes

- The readers don't agree about the number at offset 4. TQVaultAE takes it as the speed. The Noesis plugin takes the 4 bytes from offset 3 as a number of textures. Game Extractor skips it as unknown.

## Sources

- Date: [Wikipedia, Titan Quest](https://en.wikipedia.org/wiki/Titan_Quest): the game came out in 2006. The format is at least as old
- [TQVaultAE, `TexConverter.cs`](https://github.com/EtienneLamoureux/TQVaultAE/blob/f27688472da80cd15ec9a9383b83686360e9a2bb/src/TQVaultAE.GameFiles/TexConverter.cs)
- [Game Extractor, `Viewer_ARC_ARC_TEX_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC_TEX_TEX.java)
- [Noesis plugin, `tex_TitanQuest_tex.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_TitanQuest_tex.py)

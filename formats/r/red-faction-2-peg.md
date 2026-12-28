---
id: red-faction-2-peg
name: "Red Faction 2 PEG textures"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["peg"]
mime_types: []
platforms: ["Windows"]
developers: ["Volition"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Red Faction 2 PEG textures

Texture collections of the game Red Faction 2 by Volition. One file holds many pictures, each with a name that ends in `.tga`. They aren't TGA files: only the pixels are stored, and the size is in the list at the start.

## How to recognise it

The file starts with the letters `GEKV`, followed by the number 6 in 4 bytes. The later form, [Volition PEG textures](../v/volition-peg.md), has 8, 10 or 13 there.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | takes the pictures out and shows them |
| [Gibbed.Volition](https://github.com/gibbed/Gibbed.Volition) | its `Gibbed.RedFaction2.ConvertPEG` writes the pictures of the kinds 3, 4 and 7 as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PEG_GEKV_TGA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PEG_GEKV_TGA.java): the pixels
- [Game Extractor, `Plugin_PEG_GEKV.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PEG_GEKV.java): the list of pictures
- [XeNTaX wiki backup, page "Red Faction 2 PEG"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): the header and the list
- [Gibbed.Volition, `Texture.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.RedFaction2.FileFormats/Peg/Texture.cs): one entry of the list
- [Gibbed.Volition, `Program.cs` of ConvertPEG](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.RedFaction2.ConvertPEG/Program.cs): the pixels, palettes and frame sizes
- [Gibbed.Volition, `PegFile.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.RedFaction2.FileFormats/PegFile.cs): the header of the file

## Samples

None recorded yet.

## Original software

- [Red Faction II](https://archive.org/details/red-faction-ii_202504) (Windows, two CDs, 2003)
- [German edition](https://archive.org/details/redfaciiger) (Windows, 2003)
- [Red Faction II](https://store.steampowered.com/app/20550/) at Steam (2003)

## Related formats

- [Red Faction VBM](../r/red-faction-vbm.md): the pictures of the first Red Faction
- [Volition PEG textures](../v/volition-peg.md): the later versions, with the list and the pixels in two files

## Technical specification

Gibbed's reader takes numbers with the low byte first when the file starts with `GEKV`, and with the high byte first when these letters are turned round.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GEKV` |
| 4 | 4 | version: 6 |
| 8 | 4 | length of the list; the first picture starts 32 bytes further than this number |
| 12 | 4 | number of bytes of all pictures |
| 16 | 4 | number of pictures |
| 20 | 4 | 0 |
| 24 | 4 | number of frames: a still picture counts as 1, an animated one as its frames plus 1 |
| 28 | 4 | 16, meaning not known |

One entry of 64 bytes for each picture follows:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 1 | kind of pixels |
| 5 | 1 | kind of palette: 1 for 16-bit colours, 2 for 32-bit colours |
| 6 | 1 | flags, meaning not known |
| 7 | 1 | number of frames, at least 1 |
| 8 | 1 | delay between frames |
| 9 | 1 | number of sizes (mipmaps) |
| 10 | 2 | meaning not known |
| 12 | 48 | name, filled up with zeros |
| 60 | 4 | place of the picture, counted from the start of the file |

| Kind | Pixels |
|---|---|
| 3 | 16 bits: red in bits 0–4, green in bits 5–9, blue in bits 10–14, opacity in bit 15 |
| 4 | a palette of 256 colours, then one byte for each pixel |
| 7 | 32 bits: red, green, blue, opacity |

Gibbed's tool also has the sizes, but no names or colours, for kind 5 (a palette of 16 colours, then half a byte for each pixel) and kind 12 (2 bytes for each pixel). It refuses kinds 1, 2, 6, 9, 10, 11, 13 and 14.

**Palette:** the colours are stored like the pixels of kind 3 (512 bytes for 256 colours) or like those of kind 7 (1,024 bytes). In a palette of 256 colours, colours 8–15 and 16–23 of every 32 have changed places.

**Frames and sizes:** each frame has its own palette, followed by the picture and its smaller sizes, each half as wide and half as high as the one before. The frames follow each other. Rows go from top to bottom. Nothing is packed.

## Open questions and notes

- The programs treat the opacity differently. Gibbed's tool makes every value other than 0 solid, unless the user asks for the real values, and then it passes them on unchanged. Game Extractor turns 128 into 255 and leaves the values below 128 as they are.
- Game Extractor and the wiki don't know the kinds, the palettes and the frames: Game Extractor reads every picture as kind 7.
- The wiki has the width and the height as unknown numbers, and counts the place of a picture from the first picture on, not from the start of the file. A comment in Game Extractor says the same as the wiki, but its code and Gibbed's count from the start of the file.
- Files of the game The Punisher, with the ending `.ceg`, start with the same four letters but have version 1 and another list.

## Sources

- Date: <https://en.wikipedia.org/wiki/Red_Faction_II>
- [Game Extractor, `Viewer_PEG_GEKV_TGA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PEG_GEKV_TGA.java)
- [Game Extractor, `Plugin_PEG_GEKV.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PEG_GEKV.java)
- [XeNTaX wiki backup, page "Red Faction 2 PEG"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
- [Gibbed.Volition, `Texture.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.RedFaction2.FileFormats/Peg/Texture.cs)
- [Gibbed.Volition, `Program.cs` of ConvertPEG](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.RedFaction2.ConvertPEG/Program.cs)
- [Gibbed.Volition, `PegFile.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.RedFaction2.FileFormats/PegFile.cs)

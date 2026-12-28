---
id: hedgehog-ntsp
name: "NTSP and NTSI textures (Hedgehog Engine 2)"
also_known_as: ["NTSI", "Needle texture streaming"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["ntsp", "dds"]
mime_types: []
platforms: ["Windows"]
developers: ["Sonic Team"]
first_released: "<=2022"
date_basis: "sourced limit: the year of the game Sonic Frontiers"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# NTSP and NTSI textures (Hedgehog Engine 2)

Textures that Sonic Frontiers loads piece by piece. The larger sizes of many textures are together in one NTSP package. In the place of each texture is a small NTSI file that has the ending `.dds` too. It has the smallest size and the name of the package.

## How to recognise it

| File | First bytes |
|---|---|
| NTSP | `PSTN`, then `01 00 00 00` |
| NTSI | `NTSI`, then `01 00 00 00` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NeedleTextureStreamingUtility](https://github.com/Justin113D/NeedleTextureStreamingUtility) | takes DDS files out of a package and packs them |
| [SharpNeedle](https://github.com/hedge-dev/SharpNeedle) | library that reads and writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`Package.cs`](https://github.com/hedge-dev/SharpNeedle/blob/37af2aaed03499249c135d9b41dc793d30a98b50/Source/SharpNeedle/Framework/HedgehogEngine/Needle/TextureStreaming/Package.cs), [`DataBlock.cs`](https://github.com/hedge-dev/SharpNeedle/blob/37af2aaed03499249c135d9b41dc793d30a98b50/Source/SharpNeedle/Framework/HedgehogEngine/Needle/TextureStreaming/DataBlock.cs) and [`Info.cs`](https://github.com/hedge-dev/SharpNeedle/blob/37af2aaed03499249c135d9b41dc793d30a98b50/Source/SharpNeedle/Framework/HedgehogEngine/Needle/TextureStreaming/Info.cs), SharpNeedle
- [Hedgehog Engine 2 textures](https://hedgedocs.com/index.php/Hedgehog_Engine_2_-_Textures), HedgeDocs
- [TrID's list](https://mark0.net/soft-trid-deflist-n.html)

## Samples

None recorded yet.

## Original software

- [Sonic Frontiers on Steam](https://store.steampowered.com/app/1237320/): 2022, the game for Windows, sold there

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the textures are cut up from this format

## Technical specification

From SharpNeedle and the utility. Numbers are little-endian.

**NTSP**

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `PSTN` |
| 4 | 4 | 1 |
| 8 | 4 | number of textures |
| 12 | 4 | number of data blocks |
| 16 | 8 | length of everything before the first block |
| 24 | 24 each | textures |
| | 16 each | blocks: place in the file (8), length (8) |
| | | names, each with a zero byte at the end |
| | | the blocks |

A texture:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | number made from the name |
| 4 | 4 | its first block |
| 8 | 4 | number of its blocks, one for each size |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 8 | place of the name in the file |

The number is made from the name like this: start with 0, and for each letter multiply by 31 and add the letter, in 32 bits. At the end the highest bit is set to 0.

**NTSI**

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `NTSI` |
| 4 | 4 | 1 |
| 8 | 4 | 0 |
| 12 | 4 | length of the package's name, with its zero byte |
| 16 | 4 | length of the size with 4×4 pixels |
| 20 | 4 | number of that size, counted from the largest |
| 24 | | name of the package |
| | | the pixels of the size with 4×4 pixels |
| | | header of the DDS file, up to the end |

This header and then the texture's blocks from the package make the whole DDS file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Sonic_Frontiers)
- [`Package.cs`](https://github.com/hedge-dev/SharpNeedle/blob/37af2aaed03499249c135d9b41dc793d30a98b50/Source/SharpNeedle/Framework/HedgehogEngine/Needle/TextureStreaming/Package.cs)
- [`DataBlock.cs`](https://github.com/hedge-dev/SharpNeedle/blob/37af2aaed03499249c135d9b41dc793d30a98b50/Source/SharpNeedle/Framework/HedgehogEngine/Needle/TextureStreaming/DataBlock.cs)
- [`Info.cs`](https://github.com/hedge-dev/SharpNeedle/blob/37af2aaed03499249c135d9b41dc793d30a98b50/Source/SharpNeedle/Framework/HedgehogEngine/Needle/TextureStreaming/Info.cs)
- [Hedgehog Engine 2 textures](https://hedgedocs.com/index.php/Hedgehog_Engine_2_-_Textures)
- [TrID's list](https://mark0.net/soft-trid-deflist-n.html)
- Platform: [Sonic Frontiers on Steam](https://store.steampowered.com/app/1237320/)

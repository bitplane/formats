---
id: nintendo-wii-brres
name: "Nintendo Wii BRRES and TEX0"
also_known_as: ["BRRES", "TEX0", "PLT0"]
kinds: ["texture", "3D model or scene"]
extensions: ["brres", "tex0", "plt0", "brtex", "brplt", "pat0"]
mime_types: []
platforms: ["Wii"]
developers: ["Nintendo"]
first_released: "2006"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Nintendo Wii BRRES and TEX0

Resource files of games for the Nintendo Wii. A BRRES file works like an archive and holds models, animations and textures. Each texture is a part of its own that begins with `TEX0`, and some programs save it as a separate file.

## How to recognise it

| Beginning | Kind |
|---|---|
| `bres` | the whole file (`.brres`) |
| `TEX0` | one texture (`.tex0`) |
| `PLT0` | one palette (`.plt0`) |

## Versions and variants

The header of a texture has a version number. The page by Mario Kart Wii players describes version 3.

## What opens it

| Program | What it does |
|---|---|
| [BrawlBox](https://github.com/libertyernie/brawltools) (open source, C#) | opens and edits BRRES files and the parts in them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Custom Mario Kart Wiiki: TEX0](https://mkwiiki.org/wiki/TEX0_(File_Format)), [BRRES](https://mkwiiki.org/wiki/BRRES_(File_Format)) and [image formats](https://mkwiiki.org/wiki/Image_Formats)
- [WiiBrew: BRRES files](https://www.wiibrew.org/wiki/BRRES_files)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): stores pixels in the same ways

## Technical specification

The high byte comes first. A `TEX0` part has: the letters, length, version, position of the BRRES file it is in, positions of its sections, and position of its name. In version 3 the texture header follows at offset 24:

| Offset from there | Size | Meaning |
|---|---|---|
| 0 | 4 | 1 if there is a palette |
| 4 | 2 and 2 | width and height |
| 8 | 4 | pixel format |
| 12 | 4 | number of sizes |
| 16 | 4 and 4 | smallest and largest size used |

Pixels are stored in blocks, 8 × 8 in the format I4 for example. The formats are 0 I4, 1 I8, 2 IA4, 3 IA8, 4 RGB565, 5 RGB5A3, 6 RGBA32, 8 to 10 with a palette, and 14 CMPR.

## Open questions and notes

- Some games keep the parts as single files. hacktools reads `.brtex` files with textures and `.brplt` files with their palettes. BrawlCrate opens `.pat0` files as texture patterns.

## Sources

- Date: the Wii came out in 2006 ([Wikipedia](https://en.wikipedia.org/wiki/Wii))
- <https://mkwiiki.org/wiki/TEX0_(File_Format)>
- <https://mkwiiki.org/wiki/BRRES_(File_Format)>
- [BrawlCrate, `SupportedFilesHandler.cs`](https://github.com/soopercool101/BrawlCrate/blob/94677cb603704a10915d36b90d19f2c224745618/BrawlLib/SSBB/SupportedFilesHandler.cs): the endings `.tex0`, `.plt0` and `.pat0`
- [hacktools, `wii.py`](https://github.com/Illidanz/hacktools/blob/47bcb04da01f68f71bb1df2daff7443bcfab1645/hacktools/wii.py): `.brtex` and `.brplt`
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Mario Kart Wii BRRES model data`

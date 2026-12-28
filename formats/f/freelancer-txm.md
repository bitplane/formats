---
id: freelancer-txm
name: "TXM texture library (Freelancer)"
also_known_as: ["UTF"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["txm", "mat"]
mime_types: []
platforms: ["Windows"]
developers: ["Digital Anvil"]
first_released: "<=2003"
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

# TXM texture library (Freelancer)

Collections of textures in the space game Freelancer. The files use UTF, the game's general container, which is a tree of folders and files. `.mat` files have the same textures together with materials.

## How to recognise it

The file starts with `UTF ` and the bytes `01 01 00 00`. The name `Texture library` is in it. Models, sounds and other files of the game start in the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Librelancer](https://github.com/Librelancer/Librelancer) | free version of the game's engine; reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UTF](https://github.com/Librelancer/librelancer-wiki/blob/7647c69ab3de1965a4ec2b95f645b3a999b3200e/wiki/utf.md), Librelancer wiki: the container
- [`TxmFile.cs`](https://github.com/Librelancer/Librelancer/blob/cb80ee68da7da9ef22f2a79aaee957c9ccead6e3/src/LibreLancer/Utf/Mat/TxmFile.cs) and [`TextureData.cs`](https://github.com/Librelancer/Librelancer/blob/cb80ee68da7da9ef22f2a79aaee957c9ccead6e3/src/LibreLancer/Utf/Mat/TextureData.cs), Librelancer: the textures
- [TrID's list](https://mark0.net/soft-trid-deflist-t.html)

## Samples

None recorded yet.

## Original software

- [Freelancer, demo](https://archive.org/details/freelancer_demo): 2003, `freelancer_demo.exe` (154,010,544 bytes)
- [Freelancer 1.0](https://archive.org/details/freelancer-v1-2003-microsoft-game-studios-cd): 2003, disc image

The files are not visible in the file lists.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md) and [TGA](../t/tga.md): the pictures inside

## Technical specification

From Librelancer's wiki and source code. Numbers have 32 bits and are little-endian. The header:

| Offset | Contents |
|---|---|
| 0 | `UTF ` |
| 4 | version, 101 (hex) |
| 8 | start of the tree, usually 56 |
| 12 | length of the tree |
| 16 | place of the first unused entry |
| 20 | length of an entry, 44 |
| 24 | start of the names |
| 28 | room for the names |
| 32 | room in use |
| 36 | start of the data |

Names are ASCII with a zero byte at the end. An entry of the tree:

| Offset | Contents |
|---|---|
| 0 | place of the next entry in the same folder, 0 if none |
| 4 | place of the name |
| 8 | 10 (hex) for a folder, 80 (hex) for a file |
| 12 | 0 |
| 16 | folder: place of its first entry; file: place of its data |
| 20 | room for the data |
| 24 | room in use |
| 28 | length of the data |
| 32 | three times of day and date |

Places are counted from the start of the tree, the names or the data.

The folder `Texture library` has one folder for each texture. In it is one of these:

| File | Contents |
|---|---|
| `MIPS` | a DDS file with all sizes |
| `MIP0`, `MIP1` and so on | a TGA file for each size, `MIP0` is the largest |
| `MIPU` | a picture, read like the TGA files |
| `CUBE` | a DDS file with a cube map |

A folder with a file `FPS` is a moving texture made of parts of other ones.

## Open questions and notes

The text of the wiki has the numbers for folders and files the other way round in one place. The reader's code uses the ones given here.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Freelancer_(video_game))
- [UTF](https://github.com/Librelancer/librelancer-wiki/blob/7647c69ab3de1965a4ec2b95f645b3a999b3200e/wiki/utf.md)
- [`TxmFile.cs`](https://github.com/Librelancer/Librelancer/blob/cb80ee68da7da9ef22f2a79aaee957c9ccead6e3/src/LibreLancer/Utf/Mat/TxmFile.cs)
- [`TextureData.cs`](https://github.com/Librelancer/Librelancer/blob/cb80ee68da7da9ef22f2a79aaee957c9ccead6e3/src/LibreLancer/Utf/Mat/TextureData.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist-t.html)

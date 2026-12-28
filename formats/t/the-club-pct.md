---
id: the-club-pct
name: "The Club texture (ResPack .pct)"
also_known_as: ["ResPack"]
kinds: ["raster", "texture"]
extensions: ["pct"]
mime_types: []
platforms: ["Windows"]
developers: ["Bizarre Creations"]
first_released: "<=2008"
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

# The Club texture (ResPack .pct)

Textures of the shooter The Club (2008) by Bizarre Creations, in the Windows version. Each file is a small resource pack with named blocks, and the pixels are packed as DXT1 or DXT5. It has nothing to do with [Apple's PICT](../p/pict.md) or with [Saber's textures](../s/saber-tcip-texture.md), which use the same ending.

## How to recognise it

The file starts with `ResPack` and a zero byte. At offset 16 follows `Res` and a zero byte, at offset 36 `Texture` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.pak` files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_PAK_2_PCT_RESPACK.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_PAK_2_PCT_RESPACK.java): the blocks and the kinds of pixels

## Samples

None recorded yet.

## Original software

- [The Club](https://archive.org/details/nnxk-the-club), 2008, Windows, Polish edition, disc image. A file that takes the place of Games for Windows Live lies beside it

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Most block headers have an 8-byte name filled up with zeros, followed by four 2-byte or 4-byte numbers whose meaning isn't known.

| Part | Contents |
|---|---|
| `ResPack` | offset 0, 16 bytes; the length of the file is at offset 8 |
| `Res` | offset 16, 20 bytes |
| `Texture` | offset 36, 64 bytes; the last 32 are the name of the texture |
| `Texture` | offset 100, 16 bytes |
| `Common` | offset 116; described below |
| `Image` | 16 bytes |
| `Header` | the kind of pixels |
| `Data` | 20 bytes, then the pixels |

The places of the first five blocks come from adding up the lengths the reader skips.

The `Common` block has its length, 69 or 71, as a 2-byte number after its name. Further in it repeats the name of the texture in 32 bytes. After the name come:

| Size | Meaning |
|---|---|
| 4 | width |
| 4 | height |
| 4 | 4, meaning not known |
| 4 | 0 |
| 1 | probably the number of sizes: 1 or 10 |
| 2 | only if the block is 71 long; meaning not known |

In the `Header` block, 8 bytes follow the name (20 as a 2-byte number, 0 in 4 bytes, 65 in 2 bytes). Then comes the kind of pixels in 4 bytes: 1 = DXT1, 4 = DXT5. The reader knows no other kinds. It shows the first, full-size picture and takes the top row as the first.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [The Club, Polish edition](https://archive.org/details/nnxk-the-club): the files on the disc are dated January 2008
- <https://en.wikipedia.org/wiki/The_Club_%28video_game%29>
- [Game Extractor, `Viewer_PAK_PAK_2_PCT_RESPACK.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_PAK_2_PCT_RESPACK.java)

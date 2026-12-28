---
id: crazy-machines-2-ftexture
name: "Crazy Machines 2 FTEXTURE"
also_known_as: []
kinds: ["texture"]
extensions: ["ftexture"]
mime_types: []
platforms: ["Windows"]
developers: ["Fakt Software"]
first_released: "<=2007"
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

# Crazy Machines 2 FTEXTURE

Textures of the puzzle game Crazy Machines 2: a header of 40 bytes and plain or DXT pixels.

## How to recognise it

There is no signature. The first number is 0, and width and height are at 32 and 36.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.fst` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_FST_FAST_2_FTEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FST_FAST_2_FTEXTURE.java)

## Samples

- [cm2.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/3099_cm2.zip), from a [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Crazy%20Machines%202%20.fst%20file_4546.md): an `.fst` archive of the game. It was not opened for this page.

## Original software

- [Crazy Machines 2](https://archive.org/details/crazy-machines-2) (Windows, Spanish edition). It was not opened for this page.

## Related formats

- [Crazy Machines archive (FST)](../c/crazy-machines-fst.md), from the same series of games

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | 0 |
| 4 | not known; 5, 6 or 24 |
| 8 | not known; 0, 10 or 16. Perhaps the language |
| 12 | 0, 8 bytes |
| 20 | 1 |
| 24 | 1 or 2 |
| 28 | kind of pixels |
| 32 | width |
| 36 | height |
| 40 | the pixels |

| Kind | Pixels |
|---|---|
| 2 | 2 bytes, RGB565, the low byte first |
| 5 | red, green, blue |
| 6 | blue, green, red, opacity |
| 16 | DXT1 |
| 18 | DXT3 |
| 20 | DXT5 |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Crazy_Machines_2>
- [`Viewer_FST_FAST_2_FTEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FST_FAST_2_FTEXTURE.java)

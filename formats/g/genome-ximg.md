---
id: genome-ximg
name: "Gothic 3 and Risen XIMG texture"
also_known_as: ["Genome engine image"]
kinds: ["texture"]
extensions: ["ximg", "_ximg"]
mime_types: []
platforms: ["Windows"]
developers: ["Piranha Bytes"]
first_released: "<=2006"
date_basis: "sourced limit: Gothic 3 came out on 13 October 2006, [Steam](https://store.steampowered.com/app/39500/)"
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

# Gothic 3 and Risen XIMG texture

Textures of the games Gothic 3, Risen and Risen 2 by Piranha Bytes. The file name ending stayed the same, but the structure changed: Gothic 3 has its own header and compressed blocks, while the Risen games put a whole DDS file behind a list of properties.

## How to recognise it

- **Gothic 3:** starts with `GENOMFLE` and has `G3IMG` at offset 38.
- **Risen and Risen 2:** starts with `GR01IM04`. rmtools also accepts 8 more bytes before it.

## Versions and variants

- **Gothic 3** `.ximg`, with DXT1 or DXT5 blocks
- **Risen** `._ximg`, with a DDS file inside. The header can name `.dds`, `.png` or `.tga` as the kind of file.

## What opens it

| Program | What it does |
|---|---|
| [rmtools](https://github.com/Baltram/rmtools) | reads both kinds |
| [gothic3-impexp](https://github.com/UniLinkIF/gothic3-impexp) | reads and writes the textures of Gothic 3 |
| [risen-impexp](https://github.com/UniLinkIF/risen-impexp) | takes out and replaces the DDS file of Risen textures |
| [RisenEditor](https://github.com/hhergeth/RisenEditor) | reads and writes Risen textures |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows Risen textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gothic3-impexp, `g3_write.rs`](https://github.com/UniLinkIF/gothic3-impexp/blob/0b630d3a696749d6f577e7ae54fe0fd6966833e0/core/src/g3_write.rs): a table of the Gothic 3 file in its first lines, and the code that writes it
- [rmtools, `ximghandler.cpp`](https://github.com/Baltram/rmtools/blob/5525421bf4b22636259bdc0d250ee96a5abcae66/QImageIOPlugin/source/ximgplugin/ximghandler.cpp): code that reads both kinds
- [risen-impexp, `ximg.rs`](https://github.com/UniLinkIF/risen-impexp/blob/d296adbffa70588b7ac2b185b9fa1d5dd9cf7a30/core/formats/src/ximg.rs): the Risen header and its properties
- [RisenEditor, `ximg.cs`](https://github.com/hhergeth/RisenEditor/blob/511c4cecf7d9fa83d76ce0db44886af788a6b8ae/Code/Risen%20FileSystem/ximg.cs): the Risen header, with names for all fields
- [Game Extractor, `Viewer_PAK_G3V0_2_XIMG_GR01IM04.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_G3V0_2_XIMG_GR01IM04.java): finds the DDS file

## Samples

None recorded yet.

## Original software

- [Gothic 3, demo](https://archive.org/details/DemosGothic3): 2006, `Demos - Gothic 3.exe` (1,104,498,475 bytes)
- [Gothic 3, Russian](https://archive.org/details/RusGothic3): 2006, disc image
- [Risen, German](https://archive.org/details/risen-germany): 2009, disc image
- [Gothic 3 Classic on Steam](https://store.steampowered.com/app/39500/): sold for Windows
- [Risen on Steam](https://store.steampowered.com/app/40300/): sold for Windows
- [Risen 2 on Steam](https://store.steampowered.com/app/40390/): sold for Windows

The files are not visible in the file lists.

## Related formats

- [Gothic ZTEX texture](../g/gothic-ztex.md): the textures of the first two Gothic games
- [DirectDraw Surface](../d/directdraw-surface.md): the file inside a Risen texture

## Technical specification

Numbers have the low byte first.

**Gothic 3**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `GENOMFLE` |
| 8 | 2 | 1 |
| 10 | 4 | offset of the table of names at the end |
| 14 | 2 | 32 |
| 16 | 4 | bytes of all sizes as DXT5; half of that for DXT1 |
| 20 | 4 | varies, meaning not known |
| 24 | 8 | date, as Windows counts it |
| 32 | 4 | size of the TGA picture it was made from |
| 36 | 2 | 1 |
| 38 | 5 | `G3IMG` |
| 43 | 2 | 2 |
| 45 | 2 | 47 or 212, meaning not known |
| 47 | 4 | width |
| 51 | 4 | height |
| 55 | 8 | varies, meaning not known |
| 63 | 4 | number of sizes |
| 67 | 4 | 0 |
| 71 | 4 | `DXT1` or `DXT5` |
| 75 | 4 | 1 |
| 79 | 4 | the same number as at 16 |
| 83 | 4 | 0 |
| 87 | | compressed blocks |

The smallest size comes first and the full picture last. The row of sizes ends where the shorter side is 1 pixel; a size smaller than 4 × 4 still takes one block. After the blocks stands the table of names: the number DEADBEEF (hexadecimal), a byte 1 and the number of names, 0.

**Risen**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `GR01IM04` |
| 8 | 4 | offset of the properties |
| 12 | 4 | length of the properties |
| 16 | 4 | offset of the DDS file |
| 20 | 4 | length of the DDS file |
| 24 | 8 | date, as Windows counts it |
| 32 | 8 | kind of file as text, such as `.dds` |

The properties have names: `Width`, `Height`, `SkipMips` and `PixelFormat`. Each has its name, its type (a 2-byte length and the text), 2 bytes, the length of its value (4 bytes) and the value.

## Open questions and notes

- gothic3-impexp measured the Gothic 3 header on the files of the game. It writes 0 where it says a field varies.
- Its author turns the green part of normal maps over: they are kept with the vertical direction pointing down.

## Sources

- [gothic3-impexp, `g3_write.rs`](https://github.com/UniLinkIF/gothic3-impexp/blob/0b630d3a696749d6f577e7ae54fe0fd6966833e0/core/src/g3_write.rs)
- [rmtools, `ximghandler.cpp`](https://github.com/Baltram/rmtools/blob/5525421bf4b22636259bdc0d250ee96a5abcae66/QImageIOPlugin/source/ximgplugin/ximghandler.cpp)
- [risen-impexp, `ximg.rs`](https://github.com/UniLinkIF/risen-impexp/blob/d296adbffa70588b7ac2b185b9fa1d5dd9cf7a30/core/formats/src/ximg.rs)
- [RisenEditor, `ximg.cs`](https://github.com/hhergeth/RisenEditor/blob/511c4cecf7d9fa83d76ce0db44886af788a6b8ae/Code/Risen%20FileSystem/ximg.cs)
- [Game Extractor, `Viewer_PAK_G3V0_2_XIMG_GR01IM04.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_G3V0_2_XIMG_GR01IM04.java)
- [Gothic 3 Classic on Steam](https://store.steampowered.com/app/39500/)

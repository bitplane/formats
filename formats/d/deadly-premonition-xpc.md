---
id: deadly-premonition-xpc
name: "Deadly Premonition XPC textures"
also_known_as: ["XPC2"]
kinds: ["raster", "texture", "document, catalogue or container"]
extensions: ["xpc"]
mime_types: []
platforms: ["Windows", "Xbox 360"]
developers: ["Access Games"]
first_released: "<=2010"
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

# Deadly Premonition XPC textures

A container for the textures of the game Deadly Premonition. Each texture is a DDS file, usually packed with zlib.

## How to recognise it

The file starts with `XPC2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the first texture and opens the file as an archive |
| [all_for_one2](https://github.com/TicoDoido/all_for_one2) | takes the files out and puts them back |
| [Deadly_Premonition_XPC_script.bms](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Deadly%20Premonition/Deadly_Premonition_XPC_script.bms) | script for QuickBMS that takes the files out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XeNTaX wiki backup, page "Deadly Premonition XPC"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): header and list
- [Script for QuickBMS by Bartlomiej Duda](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Deadly%20Premonition/Deadly_Premonition_XPC_script.bms): the same layout, by the author of the wiki page
- [all_for_one2, `mes_xpc2_DEADLY-PREMO.py`](https://github.com/TicoDoido/all_for_one2/blob/06c1f18c44d25c916cca5cd8fe63d5e790477352/plugins/mes_xpc2_DEADLY-PREMO.py): reading and writing
- [Game Extractor, `Viewer_001_5_XPC_XPC2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_001_5_XPC_XPC2.java): the first picture

## Samples

None recorded yet.

## Original software

- [Deadly Premonition](https://archive.org/details/deadly-premonition-usa) (Xbox 360, American edition). It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the format of the textures

## Technical specification

Numbers are stored with the low byte first. The header has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `XPC2` |
| 4 | 4 | length of the file |
| 8 | 2 | number of textures |
| 10 | 2 | number of materials |
| 12 | 2 | number of textures in use |
| 14 | 18 | zero |
| 32 | 4 | place of the list, 64 |
| 36 | 4 | place of the data |
| 40 | 24 | zero |

Each entry of the list has 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | name of the DDS file, filled up with zeroes |
| 16 | 4 | place of the data |
| 20 | 4 | packed length; 0 in an unused entry |
| 24 | 4 | kind of file |
| 28 | 4 | unpacked length; 0 if the file isn't packed |

The list ends where the data starts. The script for QuickBMS counts the entries as materials times textures in use.

## Open questions and notes

- Game Extractor divides the unpacked length by 256. The other readers use it as it is.
- Game Extractor turns the picture upside down after reading the DDS file.
- all_for_one2 takes the numbers at 8 and 10 for the number of files, stored twice.

## Sources

- Date: <https://en.wikipedia.org/wiki/Deadly_Premonition>
- [XeNTaX wiki backup, page "Deadly Premonition XPC"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
- [Script for QuickBMS by Bartlomiej Duda](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Deadly%20Premonition/Deadly_Premonition_XPC_script.bms)
- [all_for_one2, `mes_xpc2_DEADLY-PREMO.py`](https://github.com/TicoDoido/all_for_one2/blob/06c1f18c44d25c916cca5cd8fe63d5e790477352/plugins/mes_xpc2_DEADLY-PREMO.py)
- [Game Extractor, `Viewer_001_5_XPC_XPC2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_001_5_XPC_XPC2.java)

---
id: grasshopper-gct0
name: "Grasshopper Manufacture GCT0 texture"
also_known_as: ["GCT0"]
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Nintendo Wii"]
developers: ["Grasshopper Manufacture"]
first_released: ""
date_basis: "no source"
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

# Grasshopper Manufacture GCT0 texture

A picture for 3D models and menus in Wii games by Grasshopper Manufacture: No More Heroes, its second part, and Fatal Frame 4. It is a short header with ordinary Wii texture data.

## How to recognise it

The file begins with the letters `GCT0`. The pictures are often inside other files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DolphinTextureExtraction-tool](https://github.com/Venomalia/DolphinTextureExtraction-tool) (C#, open source) | takes the pictures out of game files |
| [Noesis plugin for Fatal Frame 4](https://github.com/Zheneq/Noesis-Plugins) (Python, open source) | shows them in the program Noesis |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Wii-Kaitai, [`gct0.ksy`](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/games/gct0.ksy)
- GMF2 Tools, [`gct0.py`](https://github.com/TCP-23/GMF2-Tools/blob/ef980aa17bf5b223d45b1fa714b6dfff280fa6c9/addon_source/gmf2_tools/gmf2/gct0/gct0.py)
- DolphinTextureExtraction-tool, [`GCT0.cs`](https://github.com/Venomalia/DolphinTextureExtraction-tool/blob/2b9619ced977277ad0be11dae7a1e13c031df822/lib/AuroraLip/Texture/Formats/GCT0.cs)
- Noesis plugin, [`fmt_fatalframe_rsl.py`](https://github.com/Zheneq/Noesis-Plugins/blob/01ecf7243b95748a0a6950eb588b69152cf69d46/fmt_fatalframe_rsl.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md), [Nintendo BTI (GameCube / Wii)](../n/nintendo-bti.md): other headers for the same kinds of texture data

## Technical specification

All numbers are stored high byte first.

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 4 | `GCT0` |
| 4 | 4 | kind of pixel data |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | unknown |
| 16 | 4 | place of the pixel data, normally 64 |
| 28 | 2 | unknown |
| 32 | 4 | unknown |

The other bytes up to 64 are 0.

**Kinds of pixel data** are the usual ones of the Wii:

| Number | Kind |
|---|---|
| 0, 1 | I4, I8: grey |
| 2, 3 | IA4, IA8: grey with transparency |
| 4 | RGB565 |
| 5 | RGB5A3 |
| 6 | RGBA32 |
| 14 | CMPR: compressed in blocks |

Numbers 8 to 10 are the kinds with a palette. None of the programs reads a palette, and DolphinTextureExtraction-tool refuses such files.

Smaller copies of the picture can follow the first one. The header doesn't clearly give their number, so the programs work it out from the length of the file.

## Open questions and notes

- The meaning of the byte at 12 and the numbers at 28 and 32 is not known. DolphinTextureExtraction-tool has a question mark at 28: perhaps the number of smaller copies.

## Sources

- Date: no source
- [Picoripi: `gx.py`](https://github.com/rashevskyv/Picoripi/blob/876a342b86cb235ded98021d3f2d0cbe97c824d3/plugins/no_more_heroes/gx.py)
- [`gct0.ksy`](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/games/gct0.ksy)
- [`gct0.py`](https://github.com/TCP-23/GMF2-Tools/blob/ef980aa17bf5b223d45b1fa714b6dfff280fa6c9/addon_source/gmf2_tools/gmf2/gct0/gct0.py)
- [`GCT0.cs`](https://github.com/Venomalia/DolphinTextureExtraction-tool/blob/2b9619ced977277ad0be11dae7a1e13c031df822/lib/AuroraLip/Texture/Formats/GCT0.cs)
- [`fmt_fatalframe_rsl.py`](https://github.com/Zheneq/Noesis-Plugins/blob/01ecf7243b95748a0a6950eb588b69152cf69d46/fmt_fatalframe_rsl.py)

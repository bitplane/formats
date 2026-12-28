---
id: team17-xom-image
name: "Team17 XOM picture (XImage)"
also_known_as: ["XImage", "MOIK", "CTNR"]
kinds: ["raster", "texture"]
extensions: ["xom", "tga"]
mime_types: []
platforms: ["Windows"]
developers: ["Team17"]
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
needs: ["date", "samples", "documentation"]
---

# Team17 XOM picture (XImage)

Textures of Team17's three-dimensional Worms games, from Worms 3D (2003) to Worms Revolution. The games store their data in `.xom` files, which are collections of numbered objects called containers. A picture is a container of the type `XImage`, and its palette another one of the type `XPalette`. In Worms Reloaded and Worms Revolution such files can have the ending `.tga`, but they have nothing to do with [Truevision TGA](../t/tga.md).

## How to recognise it

The file starts with `MOIK`. Each container starts with `CTNR`. The types are listed near the start, and `XImage` is one of the names.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Xom2Xml](https://github.com/AlexBond2/Xom2Xml) | converts `.xom` files to XML and back and the pictures to PNG, TGA or DDS; it knows the formats 0, 1 and 7 |
| [XomView](https://github.com/AlexBond2/Worms3DTools) | shows the models and pictures; it knows the DXT formats too |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures of the formats 0, 1, 7, 9 and 11 |
| [melange](https://github.com/JaminB/melange) | a set of tools for Worms games; most commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xom2Xml, `XomLibTwk.pas`](https://github.com/AlexBond2/Xom2Xml/blob/7a99c97aa1c7737e6c25bc04c03c4c5262210c12/Source/XomLibTwk.pas) and [`XomCntrLibTwk.pas`](https://github.com/AlexBond2/Xom2Xml/blob/7a99c97aa1c7737e6c25bc04c03c4c5262210c12/Source/XomCntrLibTwk.pas): the file, the containers and the pictures
- [XomView, `XomCntrLib.pas`](https://github.com/AlexBond2/Worms3DTools/blob/0a38aa9237da28d4092b881f8ed243e64a1e0808/XomView/XomView%203.1/src/XomCntrLib.pas): the pictures, with more formats
- [Xom2Xml, `XEnum.md`](https://github.com/AlexBond2/Xom2Xml/blob/7a99c97aa1c7737e6c25bc04c03c4c5262210c12/XOMSCHM/WUM/XEnum.md): the names of the formats
- [Game Extractor, `Plugin_BDL_MOIK.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BDL_MOIK.java) and [`Viewer_BDL_MOIK_TGA_CTNR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BDL_MOIK_TGA_CTNR.java): the file and the pictures

## Samples

None recorded yet.

## Original software

- [Worms 3D](https://archive.org/details/worms-3d-pl-2003), 2003, Windows, the first Polish edition, 2 CDs
- [Worms 4: Mayhem](https://archive.org/details/Worms4PC), 2005, Windows, DVD

## Related formats

None known.

## Technical specification

Numbers have the low byte first, unless something else is said. A "packed number" has 7 bits in each byte, the lowest first, and the highest bit says that another byte follows.

**Start of the file:**

| Size | Meaning |
|---|---|
| 4 | `MOIK` |
| 4 | 2, with the high byte first in Game Extractor's reading |
| 16 | 0 |
| 4 | number of types |
| 4 | number of containers |
| 4 | number of the main container |
| 28 | 0 |
| 64 for each type | `TYPE`, 12 bytes with numbers, an identifier of 16 bytes and a name of 32 bytes |
| 16 | `GUID` and 0 |
| 16 | `SCHM`, 1 and 0 |
| | `STRS`, the number of texts, their length, a list of their places and the texts |
| | the containers |

**`XImage`**, after `CTNR` and 3 bytes:

| Size | Meaning |
|---|---|
| packed number | name, as a number in the list of texts |
| 2 | width |
| 2 | height |
| 2 | number of sizes |
| 2 | flags |
| packed number, then 4 each | bytes per row for each size |
| packed number, then 4 each | place of each size in the data |
| 4 | format |
| 5 | only in newer games, for the formats 9 to 11: 4 bytes for the wanted packing and 1 that says whether the picture may be changed |
| packed number, then the bytes | the pixels of all sizes, the full size first |
| packed number | number of the `XPalette` container, 0 if there is none |

**`XPalette`**, after `CTNR` and 3 bytes: size of a pixel (1 byte), flags (1), format (4), and the colours as a packed number and 4 bytes for each.

**Formats:**

| Number | Pixels |
|---|---|
| 0 | red, green, blue |
| 1 | red, green, blue, opacity |
| 2 | 32 bits without opacity |
| 3, 4, 5 | 16 bits: 1-5-5-5 without opacity, with opacity, and 5-6-5 |
| 6 | 8 bits opacity |
| 7, 8 | 8 and 4 bits with a palette |
| 9, 10 | DXT1, DXT3 |

From 11 on the lists differ. In Worms 3D the numbers 11 to 22 are formats for the GameCube, 23 and 24 formats with a palette for the PlayStation 2, and 25 "Linear". In Worms Revolution 11 is DXT5, the older ones follow from 12 to 26, and floating-point and depth formats go up to 38.

The bottom row comes first.

## Open questions and notes

- For format 1 Xom2Xml and XomView take red, green, blue, opacity. Game Extractor takes opacity, red, green, blue.
- For format 7 Xom2Xml takes the colours as red, green, blue, opacity and the pixels in blocks 16 wide and 8 high (8 wide if the picture is narrower than 16). XomView takes blue first and the pixels in plain rows. Xom2Xml's reading may be made for the PlayStation 2 files.
- XomView has a switch for one game whose pictures have 4 more bytes before the bytes per row.

## Sources

- <https://en.wikipedia.org/wiki/Worms_3D>
- [Xom2Xml, `XomLibTwk.pas`](https://github.com/AlexBond2/Xom2Xml/blob/7a99c97aa1c7737e6c25bc04c03c4c5262210c12/Source/XomLibTwk.pas)
- [`XomCntrLibTwk.pas`](https://github.com/AlexBond2/Xom2Xml/blob/7a99c97aa1c7737e6c25bc04c03c4c5262210c12/Source/XomCntrLibTwk.pas)
- [XomView, `XomCntrLib.pas`](https://github.com/AlexBond2/Worms3DTools/blob/0a38aa9237da28d4092b881f8ed243e64a1e0808/XomView/XomView%203.1/src/XomCntrLib.pas)
- [Xom2Xml, `XEnum.md`](https://github.com/AlexBond2/Xom2Xml/blob/7a99c97aa1c7737e6c25bc04c03c4c5262210c12/XOMSCHM/WUM/XEnum.md)
- [Game Extractor, `Plugin_BDL_MOIK.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BDL_MOIK.java)
- [`Viewer_BDL_MOIK_TGA_CTNR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BDL_MOIK_TGA_CTNR.java)

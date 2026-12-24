---
id: world-of-warcraft-skin
name: "World of Warcraft model view (SKIN)"
also_known_as: ["M2 skin", "M2SkinProfile"]
kinds: ["3D model or scene"]
extensions: ["skin"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Blizzard Entertainment"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the first game version that has it"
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

# World of Warcraft model view (SKIN)

The triangles of a model in World of Warcraft. The points are in the `.m2` file of the model. Up to four `.skin` files (00 to 03 at the end of the name) join them to triangles, from fine to coarse. It isn't a texture, in spite of the name.

## How to recognise it

`SKIN` at the start in the later versions.

## Versions and variants

- Until the second expansion this data was in the `.m2` file. Since Wrath of the Lich King (2008) it has its own file
- Newer versions of the game have more fields at the end of the head and in the parts

## What opens it

| Program | What it does |
|---|---|
| [WebWowViewerCpp](https://github.com/Deamon87/WebWowViewerCpp/blob/1a8cccbeffc46231c6497e6b3f5bfbf3507d8071/wowViewerLib/src/engine/persistance/header/skinFileHeader.h) (C++) | shows the models of the game |
| [wow.export](https://github.com/Kruithne/wow.export/blob/81cc25e4c500d2153c503b381eba82a906f52ba8/src/js/3D/Skin.js) (JavaScript) | shows models and saves them in other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- wowdev, [M2/.skin](https://wowdev.wiki/M2/.skin)

## Samples

None recorded yet.

## Original software

- World of Warcraft

## Related formats

- [BLP](../b/blp.md), the textures

## Technical specification

Numbers have the low byte first. A list is stored in the head as two numbers of 4 bytes: number of entries and place in the file.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `SKIN` |
| 4 | 8 | list of points |
| 12 | 8 | list of corners |
| 20 | 8 | list of bones |
| 28 | 8 | list of parts |
| 36 | 8 | list of texture settings |
| 44 | 4 | greatest number of bones for a drawing step, for example 256, 64, 53, 21 |
| 48 | 8 | list for shadows, since the expansion Cataclysm. An entry has 12 bytes |

- **Points:** 2 bytes each, the number of a point in the `.m2` file.
- **Corners:** 2 bytes each, a place in the list of points. Three make a triangle, right-handed.
- **Bones:** 4 bytes for each point, four numbers of bones, a byte each.

**A part**, 48 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | identifier. It tells which parts belong to one choice, such as a hair style |
| 2 | 2 | times 65536: added to the first corner |
| 4 | 2 | first point |
| 6 | 2 | number of points |
| 8 | 2 | first corner |
| 10 | 2 | number of corners |
| 12 | 2 | number of bones |
| 14 | 2 | first entry in the bone table of the `.m2` |
| 16 | 2 | most bones for a point, up to 4 |
| 18 | 2 | bone in the middle |
| 20 | 12 | average of all points, three floats |
| 32 | 12 | middle of the box around the part |
| 44 | 4 | distance from there to the farthest point |

**Texture settings**, 24 bytes: how a part is painted. A part can have several, one over the other.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | flags, 16 for still textures |
| 1 | 1 | order, with sign |
| 2 | 2 | number of the shader |
| 4 | 2 | number of the part |
| 6 | 2 | further flags |
| 8 | 2 | colour in the `.m2`, −1 for none |
| 10 | 2 | material in the `.m2` |
| 12 | 2 | layer |
| 14 | 2 | number of textures, 1 to 4 |
| 16 | 2 | first entry in the texture table |
| 18 | 2 | the same for the texture coordinates |
| 20 | 2 | the same for transparency |
| 22 | 2 | the same for moving textures |

## Open questions and notes

- The description isn't sure whether the numbers of the bones count in the list of bones or in the bone table of the part.
- The `.m2` file isn't described here.
- The description was compared with the two readers above. The head, the parts and the texture settings are the same in all three. The first reader has the shadow list as a remark only and doesn't use it.

## Sources

- Date: <https://en.wikipedia.org/wiki/World_of_Warcraft:_Wrath_of_the_Lich_King>
- WebWowViewerCpp, [skinFileHeader.h](https://github.com/Deamon87/WebWowViewerCpp/blob/1a8cccbeffc46231c6497e6b3f5bfbf3507d8071/wowViewerLib/src/engine/persistance/header/skinFileHeader.h)
- wow.export, [Skin.js](https://github.com/Kruithne/wow.export/blob/81cc25e4c500d2153c503b381eba82a906f52ba8/src/js/3D/Skin.js)
- [M2/.skin](https://wowdev.wiki/M2/.skin)

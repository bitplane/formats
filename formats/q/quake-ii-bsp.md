---
id: quake-ii-bsp
name: "Quake II map (BSP 38)"
also_known_as: ["IBSP 38", "Quake 2 BSP"]
kinds: ["3D model or scene"]
extensions: ["bsp"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
first_released: "<=1997"
date_basis: "sourced limit: the release of Quake II"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Quake II map (BSP 38)

The compiled levels of Quake II, also used by games built on its engine such as Kingpin. Like its forerunner, the file holds a tree of convex cells with visibility and light calculated beforehand. The textures are no longer inside; the map names them.

## How to recognise it

The bytes `IBSP`, then the version 38 as a 32-bit number, little-endian. Quake III uses the same four letters with the number 46.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Quake II | the source of the game is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qfiles.h of Quake II](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h): the structures
- [cmodel.c of Quake II](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/cmodel.c) and [gl_model.c](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/ref_gl/gl_model.c): the loaders of the game
- [Quake 2 BSP file format, on flipcode.com](http://www.flipcode.com/archives/Quake_2_BSP_File_Format.shtml): an article with explanations

## Samples

- [dexvert samples: quake2Map](https://sembiance.com/fileFormatSamples/poly/quake2Map/)

## Original software

- [Quake II Demo](https://archive.org/details/QuakeII_1020) (Windows, 1997)
- [Quake II](https://store.steampowered.com/app/2320/) at Steam (1997)

## Related formats

- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md), [Quake III Arena map (BSP 46 and 47)](../q/quake-iii-bsp.md): the layouts before and after
- [Quake 2 Texture](../q/quake-2-texture.md): the textures that the map names
- [MD2 model (Quake II)](../q/quake-2-md2.md): the models
- [Quake MAP](../q/quake-map.md): the text file that a level is compiled from

## Technical specification

All numbers are little-endian. After signature and version come 19 entries of 8 bytes: offset from the start of the file, and length in bytes.

| Entry | Table | Record |
|---|---|---|
| 0 | entities | text, with pairs of key and value in quotes between braces |
| 1 | planes | 20 bytes: normal (three floats), distance (float), type (4) |
| 2 | corners | 12 bytes: three floats |
| 3 | visibility | see below |
| 4 | nodes | 28 bytes: plane (4), two children (4 each, signed), box (six 16-bit numbers), first face (2), number of faces (2) |
| 5 | texture placing | 76 bytes: two rows of four floats, flags (4), value (4), name of the texture (32), next one of an animation or -1 (4) |
| 6 | faces | 20 bytes: plane (2), side (2), first entry in table 12 (4), number of edges (2), entry in table 5 (2), four light styles (1 each), offset into the light (4) |
| 7 | light | three bytes per sample: red, green, blue |
| 8 | leaves | 28 bytes: content (4), cluster (2, signed), area (2), box (six 16-bit numbers), first entry and number in table 9 (2 each), first entry and number in table 10 (2 each) |
| 9 | faces of the leaves | 2 bytes |
| 10 | brushes of the leaves | 2 bytes |
| 11 | edges | 4 bytes: two corner numbers |
| 12 | edges of the faces | 4 bytes, signed |
| 13 | models | 48 bytes: box (six floats), origin (three floats), first node (4), first face (4), number of faces (4) |
| 14 | brushes | 12 bytes: first side (4), number of sides (4), content (4) |
| 15 | sides of the brushes | 4 bytes: plane (2), entry in table 5 (2) |
| 16 | named "pop" | not explained in the header file |
| 17 | areas | 8 bytes: number of passages (4), first one in table 18 (4) |
| 18 | passages between areas | 8 bytes: number of the passage (4), area behind it (4) |

Children, edges and the texture position work as in the earlier version: see [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md). A brush is a convex block; collisions are tested against brushes and no longer against separate trees.

The texture name lacks folder and ending: the game puts `textures/` before it and `.wal` behind it.

Visibility: a count of clusters, then two offsets for each cluster, counted from the start of this table: what can be seen from there, and what can be heard. The bits themselves have one for each cluster, lowest bit first, and are packed as before: a zero byte is followed by the number of zero bytes.

## Open questions and notes

The article and the source of the game agree in the parts that were compared: header, list of entries and visibility.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_II>
- [qfiles.h of Quake II](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h)
- [cmodel.c of Quake II](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/cmodel.c)
- [gl_model.c](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/ref_gl/gl_model.c)
- [Quake 2 BSP file format, on flipcode.com](http://www.flipcode.com/archives/Quake_2_BSP_File_Format.shtml)

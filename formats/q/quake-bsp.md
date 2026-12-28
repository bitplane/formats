---
id: quake-bsp
name: "Quake and Half-Life map (BSP 29 and 30)"
also_known_as: ["BSP", "Quake BSP", "Half-Life BSP", "GoldSrc BSP"]
kinds: ["3D model or scene"]
extensions: ["bsp"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["id Software", "Valve"]
first_released: "<=1996"
date_basis: "sourced limit: the release of Quake"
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

# Quake and Half-Life map (BSP 29 and 30)

The compiled levels of Quake, and in a slightly changed form those of Half-Life. A compiler cuts the level along the planes of its walls into a tree of convex cells, works out which cells can be seen from which, and calculates the light on every surface. The file holds the result, with the textures and the list of the things in the level. Small boxes such as ammunition are BSP files too.

## How to recognise it

There is no text signature. The file begins with a 32-bit version number, little-endian: 29 for Quake, 30 for Half-Life. The word BSP does not occur.

## Versions and variants

| Version | Used by | Difference |
|---|---|---|
| 29 | Quake | light is one byte per sample; textures use the palette of the game |
| 30 | Half-Life | light is three bytes per sample; textures may lie in the file or only be named, to be found in a WAD file |

The structures are the same in both headers. Half-Life adds a value for translucent content, -15. The later games of id Software use other layouts: see [Quake II map (BSP 38)](../q/quake-ii-bsp.md) and [Quake III Arena map (BSP 46 and 47)](../q/quake-iii-bsp.md).

## What opens it

| Program | What it does |
|---|---|
| Quake | the source of the game is public |
| Half-Life SDK | Valve's own compilers for maps, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bspfile.h of Quake](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/bspfile.h) and [model.c, its loader](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/model.c)
- [r_main.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/r_main.c) and [r_surf.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/r_surf.c) of Quake: how the game uses visibility and light
- [bspfile.h of the Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/common/bspfile.h) and [bspfile.c](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/common/bspfile.c)
- [lightmap.c of the Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/qrad/lightmap.c): how the light is written

## Samples

- [dexvert samples: quakeMap](https://sembiance.com/fileFormatSamples/poly/quakeMap/)

## Original software

- [Quake: Episode 1, shareware 1.01](https://archive.org/details/quake-episode-1-shareware) (CD, 1996)
- [Quake Shareware Disc](https://archive.org/details/quake-sw) (1996)
- [Quake](https://store.steampowered.com/app/2310/) at Steam (1996)
- [Half-Life: Uplink](https://archive.org/details/Half-lifeUplink) (Windows, demo, 1998)
- [Half-Life](https://store.steampowered.com/app/70/) at Steam (1998)

## Related formats

- [Quake II map (BSP 38)](../q/quake-ii-bsp.md), [Quake III Arena map (BSP 46 and 47)](../q/quake-iii-bsp.md): later layouts
- [Half-Life / Quake WAD texture (MIP)](../h/half-life-quake-wad-texture.md): the same texture structure in a WAD file
- [Quake MDL](../q/quake-mdl.md): the models of Quake
- [Quake MAP](../q/quake-map.md): the text file that a level is compiled from
- [Quake PAK](../q/quake-pak.md): the archive that holds the levels

## Technical specification

All numbers are little-endian. After the version come 15 entries of 8 bytes: offset from the start of the file, and length in bytes. Each table has records of a fixed size, so the length gives the number of records.

| Entry | Table | Record |
|---|---|---|
| 0 | entities | text, with pairs of key and value in quotes between braces |
| 1 | planes | 20 bytes: normal (three floats), distance (float), type (4) |
| 2 | textures | see below |
| 3 | corners | 12 bytes: x, y, z as floats |
| 4 | visibility | packed bits, see below |
| 5 | nodes | 24 bytes: plane (4), two children (2 each, signed), lowest and highest corner of the box (three 16-bit numbers each), first face (2), number of faces (2) |
| 6 | texture placing | 40 bytes: two rows of four floats, texture number (4), flags (4) |
| 7 | faces | 20 bytes, see below |
| 8 | light | bytes |
| 9 | nodes for collisions | 8 bytes: plane (4), two children (2 each, signed); a negative child is a content |
| 10 | leaves | 28 bytes: content (4, signed), offset into visibility or -1 (4), box (six 16-bit numbers), first entry in table 11 (2), number of entries (2), four bytes for the loudness of water, sky, slime and lava |
| 11 | faces of the leaves | 2 bytes: face number |
| 12 | edges | 4 bytes: two corner numbers |
| 13 | edges of the faces | 4 bytes, signed |
| 14 | models | 64 bytes: box (six floats), origin (three floats), four first nodes (4 each), number of leaves (4), first face (4), number of faces (4) |

A negative child of a node is a leaf: leaf number = -child - 1. Leaf 0 is the solid one that stands for everything outside. Model 0 is the level itself; the others are doors, lifts and the like.

Face

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | plane |
| 2 | 2 | side; not 0 if the face looks against the normal of the plane |
| 4 | 4 | first entry in table 13 |
| 8 | 2 | number of edges |
| 10 | 2 | entry in table 6 |
| 12 | 4 | four light styles, one byte each; 255 is unused |
| 16 | 4 | offset into the light, or -1 |

To walk around a face, take its entries in table 13 one after the other. An entry e that is not negative means the first corner of edge e; a negative one means the second corner of edge -e. Edge 0 is not used for that reason.

Texture position: s = x·v0 + y·v1 + z·v2 + v3 with the first row of table 6, t with the second, in pixels of the texture. The light has one sample for every 16 pixels: divide the lowest s by 16 and round down, the highest and round up; the width in samples is the difference plus 1, and the same with t. Each light style in use has a full picture of that size, one after the other.

Textures: a count, then an offset from the start of this table for each texture, -1 if there is none. A texture has a name of 16 bytes, width, height and four offsets from its own start, for the full picture and three smaller ones, each half as wide and high. Pixels are one byte each. Width and height are multiples of 16.

Visibility: one bit for each leaf, beginning with leaf 1 at the lowest bit of the first byte. A zero byte is followed by the number of zero bytes that it stands for.

Contents are negative numbers: -1 empty, -2 solid, -3 water, -4 slime, -5 lava, -6 sky. Values from -7 on are for the compilers and for currents.

## Open questions and notes

The entry for the texture palette that Half-Life puts behind the smallest picture is described on the page for WAD files; it was not checked for textures inside a map. The description by Bernhard Gruber on hlbsp.sourceforge.net is often named; the address now leads to a project page without it.

## Sources

- Date: <https://en.wikipedia.org/wiki/'Quake_(video_game)'>
- [bspfile.h of Quake](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/bspfile.h)
- [model.c, its loader](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/model.c)
- [r_main.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/r_main.c)
- [r_surf.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/r_surf.c)
- [bspfile.h of the Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/common/bspfile.h)
- [bspfile.c](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/common/bspfile.c)
- [lightmap.c of the Half-Life SDK](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/qrad/lightmap.c)

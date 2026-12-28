---
id: surrender-3d-hx
name: "SurRender 3D model (HX)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["hx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=1999"
date_basis: "sourced limit: Supreme Snowboarding of 1999 uses the files"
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

# SurRender 3D model (HX)

The 3D models of SurRender 3D, an engine for 3D graphics. Supreme Snowboarding of 1999 uses them. There, the weights for bones lie in `.skn` files and the movements in `.skl` files.

## How to recognise it

The file begins with the text `SurRender database file` and the byte 1A.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.hx` | loads | shapes, texture coordinates | 4.60, March 2011 |

## What opens it

| Program | What it does |
|---|---|
| [hxlib.py](https://github.com/hantacore/SupremeSnowboarding/blob/ee6447705e749a533ddae1380fadf38b72ca8e7d/tools/hxlib.py) by hantacore | reads the models, Python with source code, no licence stated; by its author 336 of the 348 files of Supreme Snowboarding, the others being fonts and parts of menus |
| 3D Object Converter (Windows, closed) | reads it, by its list |

Plug-ins for Noesis by Durik256 in the thread are for the `.skn` and `.skl` files.

## Documentation

No description by the makers was found.

- [Analysis of the `.hx` files](https://github.com/hantacore/SupremeSnowboarding/blob/ee6447705e749a533ddae1380fadf38b72ca8e7d/docs/analyse_hx.md), hantacore, December 2026, in French: worked out from the files of Supreme Snowboarding
- [sr_hx_reader.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/662_sr_hx_reader.zip): source code for reading `.hx`, from the engine itself by the forum user who attached it in 2006; not opened for this page
- [Supreme Snowboarding (1999) .hx files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Supreme%20Snowboarding%20%281999%29%20.hx%20files_25068.md), forum thread
- [Supreme Snowboarding .hx files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Supreme%20Snowboarding%20.hx%20files_1801.md), forum thread of 2006; a user attached source code that reads the files
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [HX-file.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/661_HX-file.zip), attached to the thread of 2006
- About 80 `.hx` files in `Boarder Zone.zip` of the first item below, such as `Boarder Zone/Game/Data/Boards/Board_1/rossignol_stylus162.hx`; more in the folders `Characters`, `Levels` and `Objects`

## Original software

The engine itself was not found. Supreme Snowboarding by Housemarque, also sold as Boarder Zone, for Windows:

- [Boarder Zone](https://archive.org/details/boarder-zone_202510), the installed game, 314 MB
- [Boarder Zone, demo](https://archive.org/details/BoarderZoneDemo), 2000, 52 MB
- [Supreme Snowboarding, demo](https://archive.org/details/suomipelit-ssnow10.zip), December 1999
- [Supreme Snowboarding, update 1.035](https://archive.org/details/suomipelit-ssnow1035.zip)
- [Supreme Snowboarding](https://archive.org/details/supreme_202204), French disc
- [Supreme Snowboarding](https://archive.org/details/supreme_202610), European disc
- [Supreme Snowboarding](https://archive.org/details/SUPREME_201808), disc given away with Kellogg's in Denmark, 2002

None of them was opened for this page.

## Related formats

- [Amira Mesh](../a/amira-mesh.md): another format with this ending

## Technical specification

From the [analysis](https://github.com/hantacore/SupremeSnowboarding/blob/ee6447705e749a533ddae1380fadf38b72ca8e7d/docs/analyse_hx.md). After the opening text the file is a copy of the engine's objects in memory. Inside it lies a table of pairs of 4-byte numbers, position and size of a block; the first position is the end of the table. The blocks of one mesh follow in this order:

| Block | Content |
|---|---|
| `mesh` | a text that opens the mesh |
| triangles | three point numbers of 4 bytes, 12 bytes for each triangle |
| points | x, y and z as floating-point numbers, 12 bytes for each point |
| matrix | 4 x 4 floating-point numbers, row by row, the shift in the last column |
| two lists | one number of 4 bytes for each triangle; the first is the number of the material, the second is unknown |
| texture coordinates | a pair of floating-point numbers for each corner, 24 bytes for each triangle |
| one list | one number of 4 bytes for each triangle, always 1 |
| names | texts for the object, its material (`mtl`) and its picture (`tex`) |

There are no normals. A file can hold the same thing several times, from fine to coarse, with names ending in `_lod0`, `_lod1` and so on. The unit is the centimetre and Z points up.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Analysis of the `.hx` files](https://github.com/hantacore/SupremeSnowboarding/blob/ee6447705e749a533ddae1380fadf38b72ca8e7d/docs/analyse_hx.md) and [hxlib.py](https://github.com/hantacore/SupremeSnowboarding/blob/ee6447705e749a533ddae1380fadf38b72ca8e7d/tools/hxlib.py)
- [Supreme Snowboarding (1999) .hx files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Supreme%20Snowboarding%20%281999%29%20.hx%20files_25068.md)
- [Supreme Snowboarding .hx files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Supreme%20Snowboarding%20.hx%20files_1801.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)

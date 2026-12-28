---
id: emotion-fx-lma
name: "EMotion FX model, older form (LMA)"
also_known_as: ["Soldier Front LMA", "Granado Espada LMA", "Special Force LMA"]
kinds: ["3D model or scene"]
extensions: ["lma"]
mime_types: []
platforms: ["Windows"]
developers: ["Mystic Game Development"]
first_released: "<=2008"
date_basis: "sourced limit: a forum thread of 12 December 2008 is about the files of Granado Espada"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# EMotion FX model, older form (LMA)

Figures, weapons and movements in the online games Soldier Front (also called Special Force) and Granado Espada. The programmers of a new version of Soldier Front take them for files of EMotion FX, a library that game makers build in to move characters: materials in them are called "EMFX Default".

## How to recognise it

The file starts with `LMA` and a space.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.lma` | loads | shapes, materials, texture coordinates, bones | 9.0, May 2022 |

The two games use different versions of the same kind of file. A forum user found the structures different. The plug-in for Granado Espada reads the texture coordinates of a point before the number of the original point; in Soldier Front that number comes first. Later files of Soldier Front have the ending `.fxa`.

## What opens it

| Program | What it does |
|---|---|
| [Soldier Front Legacy](https://github.com/TsyVM/OpenSF-Client/blob/9c3c278dea08123c8a09a86f727b7e836c855f57/README.md) (source open to read) | loads the models and movements of Soldier Front |
| [Plug-in for Noesis by Durik256](https://github.com/Durik256/Noesis-Plugins/blob/62f052895bbddba980e215e1a9b20052f6821ce7/fmt_lma.py) | shows models of Granado Espada |
| Script for 3ds Max (forum thread of 2010) | loads models of Granado Espada with bones |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description by the makers was found.

- [Lma.hpp](https://github.com/TsyVM/OpenSF-Client/blob/9c3c278dea08123c8a09a86f727b7e836c855f57/Shared/SF/Lma.hpp): a full account of the layout, checked by its writers against all files of Soldier Front
- [Granado Espada models and animations - .lma files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Granado%20Espada%20models%20and%20animations%20-%20.lma%20files_3251.md), forum thread
- [Granado Espada](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Granado%20Espada_4592.md), forum thread with the script
- [Soldier Front 1 .LMA .FXM Models And Animation.](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Soldier%20Front%201%20.LMA%20.FXM%20Models%20And%20Animation._24620.md), forum thread
- [[REQ] Special Force .lma](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BREQ%5D%20Special%20Force%20.lma_10514.md), forum thread
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Downloader of Soldier Front, US version](https://archive.org/details/soldierfront_us_downloader)

It probably only fetches the game from a server.

## Related formats

- [EMotion FX actor (XAC)](../e/emotion-fx-actor-xac.md): the later form of EMotion FX

## Technical specification

This is the form of Soldier Front, after `Lma.hpp`. After the mark come three bytes: main version, minor version, order of bytes. Then chunks follow to the end of the file. Each has its kind, its length and its version, 4 bytes each, then the data.

| Kind | Content |
|---|---|
| 0 | bone or other node: name and name of the parent (40 bytes each), position, rotation (x, y, z, w), scale, 64 bytes not known |
| 1 | part of a movement: name (40 bytes), position, rotation, scale |
| 2 | track of the part before it: number of keys, an unused number, then the keys |
| 3 | mesh |
| 4 | weights of the mesh before it |
| 6 | material, starts with its name |
| 7 | texture of the material before it: name without ending |

**Mesh:** seven 4-byte numbers: node, original points, points, indices, parts, sets of texture coordinates, one not known. Each part has a mark (its low byte is the material), the number of indices and the number of points. Then come the points: number of the original point, position, normal, texture coordinates. The indices follow, 4 bytes each, and count from the first point of the part.

**Weights:** number of the node, then for each original point a byte with the number of influences and the influences: node (2 bytes), 2 unused bytes, weight (floating-point number).

**Keys:** a time in seconds and the value. A rotation has 20 bytes for a key, a position or scale 16.

## Open questions and notes

For Soldier Front the link to EMotion FX is a conclusion of the programmers from the name of a material. For Granado Espada, Wikipedia names EMotion FX as the part that moves the figures.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Lma.hpp](https://github.com/TsyVM/OpenSF-Client/blob/9c3c278dea08123c8a09a86f727b7e836c855f57/Shared/SF/Lma.hpp)
- [Granado Espada models and animations - .lma files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Granado%20Espada%20models%20and%20animations%20-%20.lma%20files_3251.md)
- [Granado Espada](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Granado%20Espada_4592.md)
- [Soldier Front 1 .LMA .FXM Models And Animation.](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Soldier%20Front%201%20.LMA%20.FXM%20Models%20And%20Animation._24620.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
- [Wikipedia: Granado Espada](https://en.wikipedia.org/wiki/Granado_Espada): it uses EMotion FX
- [Gothic 3 manual](https://archive.org/details/Gothic_3_manual): Mystic Game Development owns EMotion FX

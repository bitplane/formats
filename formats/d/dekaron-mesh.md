---
id: dekaron-mesh
name: "Dekaron model (MESH, TPACK)"
also_known_as: ["2 Moons mesh"]
kinds: ["3D model or scene"]
extensions: ["mesh", "tpack"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: a forum thread of 12 October 2008 is about the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# Dekaron model (MESH, TPACK)

The 3D models of the online game Dekaron, also run as 2 Moons. A `.mesh` holds shapes and the names of the bones. A `.tpack` is a small text file that names the pictures for each material.

## How to recognise it

A `.mesh` begins with a 32-bit number, low byte first, that reads as a date: `0x20030820`, `0x20031117`, `0x20060303` or `0x20191130`. Files are at least 116 bytes long.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.mesh` with `.tpack` | loads | shapes, materials, texture coordinates | 6.40, February 2016 |

The four versions differ in the size of a corner. The one of 2019 holds the same data as the one of 2006, but with the fields in another order and the names hidden.

## What opens it

| Program | What it does |
|---|---|
| [DekaronOnline](https://github.com/MagicIbrar/DekaronOnline/tree/de0f992f4941b9e0d8f619b71c0eff2b089bef0c) (source to be seen, no licence given) | reads all four versions; a new client by fans, with readers in C# and JavaScript |
| Importer for Blender 2.49 by Peter S. Stevens | shapes; users report that weapons fail |
| Importer for Blender 2.49 by Szkaradek123 (2014) | shapes, skin, bones, animation and textures |
| 3D Object Converter (Windows, closed) | reads it, by its list |

Both scripts for Blender are attached to the thread "Dekaron online". Nothing was run for this page.

## Documentation

No description by the makers was found. The code of the fans says most:

- [MeshFile.cs](https://github.com/MagicIbrar/DekaronOnline/blob/de0f992f4941b9e0d8f619b71c0eff2b089bef0c/client-unity/Assets/Dekaron/Formats/MeshFile.cs) and [TpackFile.cs](https://github.com/MagicIbrar/DekaronOnline/blob/de0f992f4941b9e0d8f619b71c0eff2b089bef0c/client-unity/Assets/Dekaron/Formats/TpackFile.cs), DekaronOnline
- [2 Moons .mesh](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/2%20Moons%20.mesh_3183.md), forum thread: the first notes on the layout, 2008
- [Dekaron online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dekaron%20online_7216.md), forum thread with both importers
- [Dekaron/2moons model exporter/importer](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BREQUEST%5D%20Dekaron2moons%20model%20exporterimporter_11199.md), forum thread
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

The game is still offered by [Papaya Play](https://www.papayaplay.com/dekaron.do). The page for its download could not be reached, and the items of the Internet Archive, searched by title, have no copy.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | version, see above |
| 0x04 | 12 | not written down here |
| 0x10 | 32 | offset and size of the four parts; wrong in the files of 2006 and 2019, so read the parts in order |
| 0x30 | 64 | path of the source file, ended by a zero byte |
| 0x70 | | the four parts one after the other |

The parts are helper shapes, lines (such as the trail of a weapon), records of 12 bytes whose use is unknown, and the visible meshes. Each part starts with a count.

A mesh has a box around it, groups of triangles, corners, the names of its bones and the number of its material. Triangles are numbers of corners with 16 bits, as a list or as a strip. Everything is stored low byte first.

| Version | Bytes for a corner | Bones for a corner |
|---|---|---|
| 0x20030820 | 64 | 3 |
| 0x20031117 | 56 | 2 |
| 0x20060303, 0x20191130 | 72 | 2 |

A corner starts with position and normal, three 32-bit floats each. Then come two pairs of texture coordinates, the bones and their weights; the later versions add a tangent.

In a `.tpack`, `texpath` names the folder, and a line such as `0 "name.dds"` the picture of material 0. Lines with `s0`, `b0` and `g0` name the pictures for shine, bumps and glow.

## Open questions and notes

The same ending `.mesh` serves many other games.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [MeshFile.cs](https://github.com/MagicIbrar/DekaronOnline/blob/de0f992f4941b9e0d8f619b71c0eff2b089bef0c/client-unity/Assets/Dekaron/Formats/MeshFile.cs)
- [TpackFile.cs](https://github.com/MagicIbrar/DekaronOnline/blob/de0f992f4941b9e0d8f619b71c0eff2b089bef0c/client-unity/Assets/Dekaron/Formats/TpackFile.cs)
- [2 Moons .mesh](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/2%20Moons%20.mesh_3183.md)
- [Dekaron online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dekaron%20online_7216.md)
- [Dekaron/2moons model exporter/importer](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BREQUEST%5D%20Dekaron2moons%20model%20exporterimporter_11199.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)

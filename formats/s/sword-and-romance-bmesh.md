---
id: sword-and-romance-bmesh
name: "Sword and Romance model (BMESH)"
also_known_as: ["天剑奇缘"]
kinds: ["3D model or scene"]
extensions: ["bmesh"]
mime_types: []
platforms: ["Android", "iOS"]
developers: []
first_released: "<=2023"
date_basis: "sourced limit: version 10.40 of 3D Object Converter, June 2023"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "date"]
---

# Sword and Romance model (BMESH)

The 3D models of 天剑奇缘 (Sword and Romance), a Chinese game for telephones.

## How to recognise it

The file is a row of parts, each with a mark of two bytes. By the plug-in a file usually starts with `01 20 00 00`, but the plug-in does not insist on it.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.bmesh` | loads | shapes, texture coordinates, bones, bone weights | 10.40, June 2023 |

## What opens it

| Program | What it does |
|---|---|
| [Plug-in for Noesis by Durik256](https://github.com/Durik256/Noesis-Plugins/blob/62f052895bbddba980e215e1a9b20052f6821ce7/fmt_bmesh.py) | shows the models with their bones |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description by the makers was found.

- [fmt_bmesh.py](https://github.com/Durik256/Noesis-Plugins/blob/62f052895bbddba980e215e1a9b20052f6821ce7/fmt_bmesh.py)
- [天剑奇缘 .bmesh samples](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%E5%A4%A9%E5%89%91%E5%A5%87%E7%BC%98%20.bmesh%20samples_26650.md), forum thread
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

Not found. The game was looked for by its Chinese and its English name in the titles of archive.org. The game's own address, `tjqy.wandong.com`, could not be reached on 28 December 2026. The samples of the forum thread are at a file host and were not opened.

## Related formats

None known.

## Technical specification

After a mark most parts have their length, 4 bytes.

| Mark | Content |
|---|---|
| `01 20` | the coordinates are floating-point numbers of 2 bytes instead of 4 |
| `01 02` | bones: their number (2 bytes), the parent of each (1 byte), their names, a matrix of 16 floating-point numbers for each |
| `01 00` | mesh |

A point has its position, texture coordinates, three weights and three numbers of bones.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [fmt_bmesh.py](https://github.com/Durik256/Noesis-Plugins/blob/62f052895bbddba980e215e1a9b20052f6821ce7/fmt_bmesh.py)
- [天剑奇缘 .bmesh samples](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%E5%A4%A9%E5%89%91%E5%A5%87%E7%BC%98%20.bmesh%20samples_26650.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)

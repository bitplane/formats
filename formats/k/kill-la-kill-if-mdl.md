---
id: kill-la-kill-if-mdl
name: "Kill la Kill IF model (MDL)"
also_known_as: ["MDLD"]
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Nintendo Switch", "Windows"]
developers: ["Arc System Works", "APLUS"]
first_released: "<=2019"
date_basis: "sourced limit: a forum thread of 25 July 2019 is about the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Kill la Kill IF model (MDL)

The 3D models of the fighting game Kill la Kill IF. They can also hold colours and bones.

## How to recognise it

The file starts with the letters `LDMF` and the version number 160. Inside the archives of the game the model has the type `MDLD`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.mdl` | loads | shapes, materials, vertex colours, texture coordinates, bones | 8.0, April 2021 |

## What opens it

| Program | What it does |
|---|---|
| [Blender DGKP](https://github.com/Al-Hydra/Blender_DGKP/tree/7d4beb9c78486762a2a8a104e3481f3f45a944e2) (GPL 3.0) | add-on for Blender: reads and writes the models inside `.pac` and `.lev` archives |
| [KilllaKillIF_PAC](https://github.com/LordDude/KilllaKillIF_PAC/tree/5bd16a191f759e69050d5e3c6d9a934e4e0f6899) | takes `.pac` archives apart; has the Noesis scripts for models and movements with it |
| Scripts for Noesis by Simguy (2019), corrected by andy97 | models and animations: [first scripts](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/16526_KilllaKill.zip) for the Switch demo, [model script](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/16534_fmt_KilllaKill_mdl.zip) brought up to date for Windows |
| 3D Object Converter (Windows, closed) | reads it, by its list |

None of them was run for this page.

## Documentation

No description by the makers was found. The code of the add-on shows the layout:

- [dgkp.py](https://github.com/Al-Hydra/Blender_DGKP/blob/7d4beb9c78486762a2a8a104e3481f3f45a944e2/lib/dgkp.py), Blender DGKP
- [Kill la Kill IF (Switch Demo)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Kill%20la%20Kill%20IF%20%28Switch%20Demo%29_20858.md), forum thread
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [KILL la KILL -IF](https://store.steampowered.com/app/922500), Windows, at Steam, 25 July 2019
- [KILL la KILL -IF](https://archive.org/details/kill-la-kill-if-0100-a-3-f-00-c-536000-jpv-0-romslab), Nintendo Switch

Neither was opened for this page.

## Related formats

None known.

## Technical specification

All numbers are stored low byte first. Texts have a fixed length.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LDMF` |
| 4 | 4 | version, 160 |
| 8 | 8 | place and number of the parts |
| 16 | 8 | place and number of the bones |
| 24 | 12 | place, size in bytes and number of the corners |
| 36 | 2 | flags; with 32 set the corners have tangents |
| 38 | 2 | type; with 2 set the corners have bones |
| 40 | 64 | name of the skeleton |
| 104 | 128 | text on the shader |
| 232 | 64 | box around the model |

A part takes 176 bytes: the name of its material (64), the place, size and number of its indices, the bytes for one index (2 or 4), and a box (96). Three indices make a triangle.

A bone takes 76 bytes: name (32), rotation as four floats, place and scale as three floats each, and the number of its parent.

A corner has x, y, z as 32-bit floats, a colour of four bytes, the normal as four 16-bit floats and two texture coordinates as 16-bit floats. Then come, if the flags say so, the tangent as four 16-bit floats, and four 16-bit numbers of bones with four 32-bit weights.

## Open questions and notes

The archives `.pac`, `.lev` and `.txb` are all of one kind and start with `DGKP`. The movements are `.mot` files. The textures are `.cvt` files; 3D Object Converter can turn them into DDS pictures.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- Maker: [KILL la KILL -IF at Steam](https://store.steampowered.com/app/922500)
- [dgkp.py](https://github.com/Al-Hydra/Blender_DGKP/blob/7d4beb9c78486762a2a8a104e3481f3f45a944e2/lib/dgkp.py)
- [Kill la Kill IF (Switch Demo)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Kill%20la%20Kill%20IF%20%28Switch%20Demo%29_20858.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)

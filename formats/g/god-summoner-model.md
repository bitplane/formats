---
id: god-summoner-model
name: "God Summoner model (SM, SKIN, VSM, VSKIN)"
also_known_as: ["Goddess of Genesis"]
kinds: ["3D model or scene"]
extensions: ["sm", "vsm", "skin", "vskin"]
mime_types: []
platforms: ["Android", "Windows"]
developers: []
first_released: "<=2019"
date_basis: "sourced limit: a forum thread of November 2019 is about the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "documentation", "date"]
---

# God Summoner model (SM, SKIN, VSM, VSKIN)

The 3D models of the Chinese phone game God Summoner (封神召唤师). `.sm` holds things without bones, `.skin` figures; `.vsm` holds settings in XML. The game Goddess of Genesis has files of the same kind.

## How to recognise it

After unpacking, a `.sm` file starts with `32 4D 53 00` and a `.skin` file with `32 49 4B 53` (`2IKS`). As numbers these read "SM2" and "SKI2". A version number follows.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.sm` with `.vsm` | loads | shapes, materials, texture coordinates | 8.0, April 2021 |
| `.skin` with `.vskin` | loads | shapes, materials, texture coordinates | 8.0, April 2021 |

## What opens it

| Program | What it does |
|---|---|
| [Import script for Blender](https://github.com/coreynguyen/bpy_god_summoner_mobile/tree/3e3dffbe452f628d4b46dd1120a5686820eb1530) by mariokart64n (2022, no licence given) | `.sm` and `.skin` with bones, weights and textures; also as a script for 3ds Max |
| Script for Blender 2.49 by Szkaradek123 | shapes of the figures; by a user it needs one change for Goddess of Genesis |
| hex2obj and Make_obj by shakotay2 | general tools that take the shapes out by hand-made settings |
| 3D Object Converter (Windows, closed) | reads it, by its list |

None of them was run for this page. The import script cannot read files that are still packed.

## Documentation

No description by the makers was found. The import script shows most of the layout:

- [mxs_god_summoner.ms](https://github.com/coreynguyen/bpy_god_summoner_mobile/blob/3e3dffbe452f628d4b46dd1120a5686820eb1530/mxs_god_summoner.ms), the script for 3ds Max
- [God Summoner (.sm, .skel, .anim)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%E5%B0%81%E7%A5%9E%E5%8F%AC%E5%94%A4%E5%B8%88%20-%20God%20Summoner%20%28.sm%2C%20.skel%2C%20.anim%29_21385.md), forum thread
- [Goddess of Genesis file](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/android%20-%20Goddess%20of%20Genesis%20%27%E5%90%AF%E6%BA%90%E5%A5%B3%E7%A5%9E%27%20file%20%28.pvr%20.skin%20.vskin%29_22942.md), forum thread
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [samples.zip](https://github.com/coreynguyen/bpy_god_summoner_mobile/blob/3e3dffbe452f628d4b46dd1120a5686820eb1530/assets/samples.zip), from the author of the script; not opened here

## Original software

Not found. archive.org was searched on 28 December 2026 for "God Summoner" and 封神召唤师.

## Related formats

None known.

## Technical specification

In the game the files are packed with LZO1X. Unpacked, all numbers are stored low byte first. A file starts with:

| Part | Contents |
|---|---|
| signature | 32 bits, see above |
| version | 32 bits |
| corners | `.sm`: their number as 32 bits; `.skin`: their number and their place in the file, 16 bits each |
| box | lowest and highest x, y, z as 32-bit floats |
| distance | one float, how far away the model is drawn |
| places | `.sm`: 8 unknown bytes, the place of the corners; then both: the places of the parts and of the bones |

A corner takes 20 bytes in `.sm` and 32 in `.skin`. It starts with x, y, z, a fourth number and the two texture coordinates as 16-bit floats. In `.skin` four weights and four numbers of bones are among the rest. The directions are not understood. The faces are triples of 16-bit numbers.

## Open questions and notes

The bones lie in `.skel` and the movements in `.anim` files.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [mxs_god_summoner.ms](https://github.com/coreynguyen/bpy_god_summoner_mobile/blob/3e3dffbe452f628d4b46dd1120a5686820eb1530/mxs_god_summoner.ms)
- [God Summoner (.sm, .skel, .anim)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%E5%B0%81%E7%A5%9E%E5%8F%AC%E5%94%A4%E5%B8%88%20-%20God%20Summoner%20%28.sm%2C%20.skel%2C%20.anim%29_21385.md)
- [Goddess of Genesis file](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/android%20-%20Goddess%20of%20Genesis%20%27%E5%90%AF%E6%BA%90%E5%A5%B3%E7%A5%9E%27%20file%20%28.pvr%20.skin%20.vskin%29_22942.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)

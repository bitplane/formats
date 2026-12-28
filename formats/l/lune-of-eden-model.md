---
id: lune-of-eden-model
name: "Lune of Eden model (MES, SKM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mes", "skm"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2012"
date_basis: "sourced limit: [forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lune%20of%20eden_9664.md), September 2012, about the game's new client"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "samples", "specification", "original software"]
---

# Lune of Eden model (MES, SKM)

Models of the online game Lune of Eden. The game keeps its files open in folders, without an archive around them.

## How to recognise it

No mark is known.

## Versions and variants

- `.mes`: buildings and other fixed objects
- `.skm`: characters with a skeleton

## What opens it

| Program | What it does |
|---|---|
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | reads `.mes` |
| i3DConverter (closed, macOS) | reads `.mes`, by its author's word on the [forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lune%20Of%20Eden_12781.md) |
| FatImporter, a script for 3ds Max by fatduck | made for the game's older files; a user says that it didn't load all models |

## Documentation

- [Forum thread of 2012](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lune%20of%20eden_9664.md): what lies in which file
- [Forum thread of 2015](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lune%20Of%20Eden_12781.md): programs

## Samples

None found yet. A link to samples in the thread of 2015 no longer works.

## Original software

No copy was found. The [site of the game in 2012](http://web.archive.org/web/20120930054155/http://www.luneofeden.com/) is in the web archive, but the client, `LOE_Setup.exe`, was saved only as a page of errors. The titles on archive.org were searched as well, on 28 December 2026.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the format of the `.edv` textures

## Technical specification

A `.mes` file doesn't name its pictures. They are matched through number lists in the game's folders (`sDataList.lit`, `sTextureList.lit`); `Parts.Dat` says which meshes and materials make a character, and `Bone.Dat` belongs to the skeleton.

## Open questions and notes

- The textures have the ending `.edv`. They are plain DDS pictures under another name.
- 3D Object Converter's list gives the ending `.col` too. Nothing was found about it.
- The game's service had stopped by 2015. No copy of the game was found.

## Sources

- [Forum thread of 2012](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lune%20of%20eden_9664.md)
- [Forum thread of 2015](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lune%20Of%20Eden_12781.md)

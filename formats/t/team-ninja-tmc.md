---
id: team-ninja-tmc
name: "Team Ninja model (TMC, TMCL)"
also_known_as: ["Dead or Alive 5 model", "TMC", "TMCL"]
kinds: ["3D model or scene", "texture"]
extensions: ["tmc", "tmcl", "tmcm"]
mime_types: []
platforms: ["Xbox 360", "Windows"]
developers: ["Team Ninja"]
first_released: "<=2012"
date_basis: "sourced limit: a forum post of 10 April 2012 describes the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "specification", "second reader"]
---

# Team Ninja model (TMC, TMCL)

The characters of the fighting game Dead or Alive 5 and its relatives. The `.tmc` file has the parts, materials and plans. The `.tmcl` file next to it has the bulk of the data: textures, points and faces.

## How to recognise it

Each object in the file begins with a name of up to 8 letters, then the number `0xFF000100`.

## Versions and variants

| Game | What differs |
|---|---|
| Dead or Alive 5 (Xbox 360), and Ninja Gaiden 3 by the name of a plug-in | textures, points and faces in the `.tmcl` |
| Dead or Alive Xtreme 3, PlayStation 4 | the `.tmcl` holds textures as GNF |
| Dead or Alive Xtreme 3 Scarlet, Switch | the `.tmcl` holds textures as [G1T](../k/koei-tecmo-g1t.md) |
| Dead or Alive Xtreme 3 Venus | the shapes are in a third file, `.tmcm` |

This is what the forum threads say.

## What opens it

| Program | What it does |
|---|---|
| io_import_TMC, an add-on for Blender by b0ny | imports the shapes of Dead or Alive 5 |
| [Noesis plug-in fmt_DOA5_NG3_tmc](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/5483_fmt_DOA5_NG3_tmc1.4.1.rar) | shapes and textures in the viewer Noesis; no bones, by a post of 2015 |
| [tmcl.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/16218_tmcl.zip) | a QuickBMS script for the textures of Dead or Alive Xtreme 3 Scarlet |

This comes from the forum threads. Nothing was opened to test it.

## Documentation

- [Dead or Alive series formats and tools](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dead%20or%20Alive%20series%20formats%20and%20tools_6392.md), forum thread, post 278 of April 2012: the layout of the objects
- [DOA5-LR tmc, tmcl and bones in noesis](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/DOA5-LR%20tmc%2C%20tmcl%20and%20bones%20in%20noesis._12870.md), forum thread, May 2015
- [.tmcl (Dead or Alive Xtreme 3 Scarlet) QuickBMS Script](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.tmcl%20%28Dead%20or%20Alive%20Xtreme%203%20Scarlet%29%20QuickBMS%20Script_20396.md), forum thread, May 2019
- [Dead or Alive Xtreme 3 Venus (.tmc)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dead%20or%20Alive%20Xtreme%203%20Venus%20%28.tmc%29_20724.md), forum thread, June 2019

## Samples

None recorded yet.

## Original software

[Dead or Alive 5 Last Round](https://archive.org/details/redump_disc_96268), the Japanese disc; the item does not name the console. It was not opened for this page.

## Related formats

- [G1T texture (Koei Tecmo)](../k/koei-tecmo-g1t.md): textures inside the later `.tmcl`

## Technical specification

Every object, and the file itself, has the same head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | name |
| 8 | 4 | `0xFF000100` |
| 12 | 4 | kind: `0x30` for the file, `0x50` for the head of the `.tmcl` |
| 16 | 4 | size of the object |
| 20 | 4 | number of entries in the first list |
| 24 | 4 | number of entries in the second list |
| 28 | 4 | place of the first list, mostly offsets of objects inside this one |
| 32 | 4 | place of the second list, mostly their sizes |

Three objects lead to the shapes. `LHeader` has the places and sizes of the textures, points and faces in the `.tmcl`. `VtxLay` and `IdxLay` have those of each list of points and faces.

## Open questions and notes

- The offsets in the table were counted here from the order of the fields in the post
- The byte order is not named in the posts

## Sources

- [Dead or Alive series formats and tools](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dead%20or%20Alive%20series%20formats%20and%20tools_6392.md)
- [DOA5-LR tmc, tmcl and bones in noesis](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/DOA5-LR%20tmc%2C%20tmcl%20and%20bones%20in%20noesis._12870.md)
- [.tmcl (Dead or Alive Xtreme 3 Scarlet) QuickBMS Script](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.tmcl%20%28Dead%20or%20Alive%20Xtreme%203%20Scarlet%29%20QuickBMS%20Script_20396.md)
- [Dead or Alive Xtreme 3 Venus (.tmc)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dead%20or%20Alive%20Xtreme%203%20Venus%20%28.tmc%29_20724.md)

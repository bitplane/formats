---
id: kyles-quest-level
name: "Kyle's Quest level"
also_known_as: ["KQL", "KQ2"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["kql", "kq2"]
mime_types: []
platforms: ["Windows", "Palm OS"]
developers: ["Kyle Poole", "Crimson Fire Entertainment"]
first_released: "<=1998"
date_basis: "sourced limit: the year given for the level editor"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions"]
---

# Kyle's Quest level

Worlds for Kyle's Quest, a role-playing game for Palm OS. The level editor runs on Windows and saves the maps, the figures and the events in a file of its own, and from that makes the file for the handheld.

## How to recognise it

A `.kq2` file starts with the text `02012400`. This comes from one file, the tutorial of the second editor.

The file for the handheld is a Palm database (`.pdb`). For Kyle's Quest 2 its type is `q214` and its creator `KQii`.

## Versions and variants

- **`.kql`:** Kyle's Quest 1. The ending comes from a list of endings, and no such file was found
- **`.kq2`:** Kyle's Quest 2, described below

## What opens it

| Program | What it does |
|---|---|
| Kyle's Quest Level Editor (Windows, closed) | the first editor |
| KQ2ED (Windows, closed) | the editor for Kyle's Quest 2 |

## Documentation

No description of the files was found.

- `KQ2ED.chm`, the help of the second editor, in [this item](https://archive.org/details/kq2palmos): the pictures, the layers of a map, and the settings of each window

## Samples

- `Tutorial.kq2` and the finished `tutorial.pdb`, in the archive of the editor in [this item](https://archive.org/details/kq2palmos)
- `KQ_Levelpacks.zip` in [this item](https://archive.org/details/kq1palmos): finished levels for the first game, as `.pdb`
- [Kyle's Quest](https://archive.org/details/tucows_34559_Kyle_s_Quest) with `Bones.pdb` (October 1998)
- [Arkham for Kyle's Quest](https://archive.org/details/tucows_34580_Arkham_for_Kyle_s_Quest) with `Arkham.pdb` (October 1999)
- [Kyle's Quest: Odyssey](https://archive.org/details/tucows_210448_Kyles_Quest_Odyssey) with `odyssey.pdb` and `Odyssey.qce` (July 2001)

These three were not opened for this page.

## Original software

- [Kyle's Quest Level Editor](https://archive.org/details/tucows_34558_Kyle_s_Quest_Level_Editor) (1998) at the Internet Archive
- [Kyle's Quest 1 for Palm OS](https://archive.org/details/kq1palmos) with its editor, at the Internet Archive
- [Kyle's Quest 2 for Palm OS](https://archive.org/details/kq2palmos) with its editor, at the Internet Archive

The programs were not run for this page.

## Related formats

- [BMP](../b/bmp.md): the pictures, which the level only names

## Technical specification

No description was found. This was worked out from one `.kq2` file, the tutorial. The file is a copy of the editor's memory: things point to each other by their old memory address, and each thing gives its own address. Every address in the squares of the five maps leads to a tile this way.

Numbers have the low byte first.

| Part | Content |
|---|---|
| 8 bytes | `02012400`, probably the version |
| u16, then 120,064 bytes for each | maps |
| u16, then 164 bytes for each | tiles, 327 in the sample |
| u16, then 176 bytes for each | things and people, 10 in the sample |
| the rest | warps, talks and other events, monsters and the names of the flags. Not worked out |

**Map**

| Offset | Type | Meaning |
|---|---|---|
| 0 | 32 bytes | name, filled up with zeros |
| 32 | u32 | length of a side in squares, 100 at most |
| 36 | 100 × 100 × 3 × u32 | squares, column by column. Each has the addresses of three tiles: bottom, middle and top layer. 0 means none |
| 120,036 | 4 × u32 | addresses of four tiles that are drawn outside the map, at its edges |
| 120,052 | 3 × u32 | address of the next map, of the one before and of this one |

The table is always 100 squares wide. A smaller map fills only a corner of it.

**Tile**

| Offset | Type | Meaning |
|---|---|---|
| 0 | 32 bytes | name |
| 32 | 40 bytes | mostly 0, not worked out |
| 72 | 3 × u32 | address of the next tile, of the one before and of this one |
| 84 | 80 bytes | path of the picture, such as `tiles\animated\lake.bmp` |

**Thing or person:** a name of 32 bytes, the address of its map (u32), its column and row on the map as two bytes, further numbers, its own address at 92 and the path of its picture at 96, in 80 bytes.

After the zero byte that ends a name or a path, leftovers of older text can stand.

**Pictures.** The level has only the paths. By the editor's help, a tile has 16 × 16 pixels, and a monster 64 × 64 with 256 colours.

## Open questions and notes

- The events
- How the picture data in the `.pdb` file is stored
- What `Odyssey.qce` in the Odyssey archive is. It may be the file of the level editor

## Sources

- [Kyle's Quest 1 at the Internet Archive](https://archive.org/details/kq1palmos)
- [Kyle's Quest 2 at the Internet Archive](https://archive.org/details/kq2palmos)
- [Kyle's Quest Level Editor at the Internet Archive](https://archive.org/details/tucows_34558_Kyle_s_Quest_Level_Editor)
